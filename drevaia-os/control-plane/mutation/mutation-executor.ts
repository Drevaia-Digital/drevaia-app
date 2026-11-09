/**
 * DREVAIA OS
 * Mutation Executor v0.8.x
 *
 * Purpose:
 * Enforce an already-authorized mutation.
 *
 * Architectural responsibilities:
 * - Verify the authorization through the Executor Authorization Bridge.
 * - Validate handler binding before consuming authorization.
 * - Consume authorization through the dedicated consumption boundary.
 * - Build the execution context exclusively from the verified proposal.
 * - Execute the already-bound operation handler.
 *
 * Explicit non-responsibilities:
 * - No authority decisions.
 * - No governance decisions.
 * - No risk decisions.
 * - No permission mutation.
 * - No authorization creation.
 * - No authorization elevation.
 * - No authorization re-issuance.
 * - No direct persistence access.
 * - No provider/model selection.
 * - No Supabase/PostgreSQL/OpenAI/n8n coupling.
 */

import type {
  MutationExecutorContract,
  MutationExecutionRequest,
  MutationExecutionResult,
  MutationExecutionVerificationResult,
  MutationOperationHandler,
} from "./mutation-executor-contract";

import type {
  MutationExecutorAuthorizationBridgeContract,
  MutationExecutorAuthorizationBridgeRequest,
  MutationExecutorAuthorizationBridgeResult,
} from "./mutation-executor-authorization-bridge-contract";

import type {
  MutationAuthorizationConsumptionContract,
} from "./mutation-authorization-consumption-contract";

export class MutationExecutor implements MutationExecutorContract {
  public constructor(
    private readonly authorizationBridge: MutationExecutorAuthorizationBridgeContract,
    private readonly authorizationConsumption: MutationAuthorizationConsumptionContract,
  ) {}

  /**
   * Execute the authorization bridge verification and preserve
   * the complete bridge result for downstream consumption.
   *
   * This helper is fail-closed:
   * any bridge uncertainty becomes a deny result.
   */
  private async verifyWithBridge(
    request: MutationExecutionRequest,
  ): Promise<MutationExecutorAuthorizationBridgeResult> {
    const bridgeRequest: MutationExecutorAuthorizationBridgeRequest = {
      executionId: request.executionId,
      authorization: request.authorization,
      proposal: request.proposal,
    };

    try {
      return await this.authorizationBridge.verify(bridgeRequest);
    } catch (error) {
      return {
        executionId: request.executionId,
        authorizationId: request.authorization.authorizationId,
        proposalId: request.proposal.proposalId,
        decision: "deny",
        reason:
          error instanceof Error
            ? `Authorization verification failed: ${error.message}`
            : "Authorization verification failed with an unknown error.",
        authorizationStatus: request.authorization.status,
      };
    }
  }

  /**
   * Verify an execution request without consuming authorization
   * and without executing any operation.
   */
  public async verify(
    request: MutationExecutionRequest,
  ): Promise<MutationExecutionVerificationResult> {
    const result = await this.verifyWithBridge(request);

    return {
      valid: result.decision === "allow",
      decision: result.decision,
      reason: result.reason,
    };
  }

  /**
   * Execute an already-authorized mutation.
   *
   * Order is security-critical:
   *
   * 1. Verify authorization.
   * 2. Verify handler binding.
   * 3. Atomically consume authorization.
   * 4. Build execution context from the verified proposal.
   * 5. Execute the handler.
   */
  public async execute(
    request: MutationExecutionRequest,
    handler: MutationOperationHandler,
  ): Promise<MutationExecutionResult> {
    const baseIdentity = {
      executionId: request.executionId,
      authorizationId: request.authorization.authorizationId,
      proposalId: request.proposal.proposalId,
    };

    const bridgeResult = await this.verifyWithBridge(request);

    if (bridgeResult.decision !== "allow") {
      return {
        ...baseIdentity,
        status: "failed",
        decision: "deny",
        success: false,
        reason:
          bridgeResult.reason ||
          "Mutation execution denied by authorization verification.",
        authorizationStatus: request.authorization.status,
      };
    }

    /**
     * The handler must be bound to the exact target type/resource type
     * authorized by the proposal.
     *
     * This check intentionally happens BEFORE authorization consumption.
     */
    if (
      handler.targetType !== request.proposal.targetType ||
      handler.resourceType !== request.proposal.resourceType
    ) {
      return {
        ...baseIdentity,
        status: "failed",
        decision: "deny",
        success: false,
        reason:
          "Mutation handler does not match the authorized target or resource type.",
        authorizationStatus: request.authorization.status,
      };
    }

    let consumptionResult;

    try {
      consumptionResult =
        await this.authorizationConsumption.consume({
          executionId: request.executionId,
          authorization: request.authorization,
          bridgeResult,
        });
    } catch (error) {
      return {
        ...baseIdentity,
        status: "failed",
        decision: "deny",
        success: false,
        reason:
          error instanceof Error
            ? `Mutation authorization consumption failed: ${error.message}`
            : "Mutation authorization consumption failed with an unknown error.",
        authorizationStatus: request.authorization.status,
      };
    }

    if (
      consumptionResult.decision !== "consumed" ||
      consumptionResult.consumed !== true
    ) {
      return {
        ...baseIdentity,
        status: "failed",
        decision: "deny",
        success: false,
        reason:
          consumptionResult.reason ??
          "Mutation authorization could not be consumed.",
        authorizationStatus: request.authorization.status,
      };
    }

    const executionContext = {
      executionId: request.executionId,
      authorizationId: request.authorization.authorizationId,
      proposalId: request.proposal.proposalId,

      target: {
        targetType: request.proposal.targetType,
        targetId: request.proposal.targetId,
        resourceType: request.proposal.resourceType,
      },

      requestedChange: request.proposal.requestedChange,
    };

    try {
      const operation = await handler.execute(executionContext);

      if (!operation.success) {
        return {
          ...baseIdentity,
          status: "failed",
          decision: "allow",
          success: false,
          reason:
            operation.reason ??
            "Mutation operation failed after authorization consumption.",
          authorizationStatus: "consumed",
          operation,
        };
      }

      return {
        ...baseIdentity,
        status: "executed",
        decision: "allow",
        success: true,
        reason:
          operation.reason ??
          "Mutation operation completed successfully.",
        authorizationStatus: "consumed",
        operation,
        executedAt: new Date().toISOString(),
      };
    } catch (error) {
      return {
        ...baseIdentity,
        status: "failed",
        decision: "allow",
        success: false,
        reason:
          error instanceof Error
            ? error.message
            : "Mutation operation failed with an unknown error.",
        authorizationStatus: "consumed",
      };
    }
  }
}