/**
 * DREVAIA OS
 * Mutation Authorization Consumption Boundary
 * Implementation v0.8.19
 *
 * Purpose:
 * Consume an already-verified mutation authorization through
 * the persistent adapter boundary.
 *
 * This implementation does NOT:
 *
 * - decide authority
 * - perform governance
 * - create authorization
 * - elevate authorization
 * - execute mutations
 * - select mutation handlers
 * - select AI providers
 * - select AI models
 * - perform external side effects
 *
 * The persistent adapter remains responsible for the atomic
 * issued -> consumed transition.
 */

import type {
  MutationAuthorization,
} from "./mutation-authorization-contract";

import type {
  MutationExecutorAuthorizationBridgeResult,
} from "./mutation-executor-authorization-bridge-contract";

import type {
  MutationAuthorizationConsumptionContract,
  MutationAuthorizationConsumptionRequest,
  MutationAuthorizationConsumptionResult,
} from "./mutation-authorization-consumption-contract";

import type {
  MutationAuthorizationPersistentAdapterContract,
} from "./mutation-authorization-persistent-adapter-contract";


export class MutationAuthorizationConsumption
  implements MutationAuthorizationConsumptionContract
{
  private readonly persistentAdapter:
    MutationAuthorizationPersistentAdapterContract;


  constructor(
    persistentAdapter:
      MutationAuthorizationPersistentAdapterContract,
  ) {
    this.persistentAdapter =
      persistentAdapter;
  }


  async consume(
    request:
      MutationAuthorizationConsumptionRequest,
  ): Promise<MutationAuthorizationConsumptionResult> {

    /**
     * ========================================================
     * 1. Input validation
     * ========================================================
     */

    if (!request) {
      return this.reject(
        "",
        "",
        "",
        "Consumption request is missing.",
        "unknown",
      );
    }


    const {
      executionId,
      authorization,
      bridgeResult,
    } = request;


    if (
      !this.isNonBlankString(
        executionId,
      )
    ) {
      return this.reject(
        "",
        authorization?.authorizationId ?? "",
        bridgeResult?.proposalId ?? "",
        "Execution identity is missing or invalid.",
        authorization?.status ?? "unknown",
      );
    }


    if (!authorization) {
      return this.reject(
        executionId,
        "",
        bridgeResult?.proposalId ?? "",
        "Authorization is missing.",
        "unknown",
      );
    }


    if (!bridgeResult) {
      return this.reject(
        executionId,
        authorization.authorizationId ?? "",
        authorization.proposalId ?? "",
        "Authorization bridge result is missing.",
        authorization.status,
      );
    }


    /**
     * ========================================================
     * 2. Bridge decision
     * ========================================================
     *
     * Only a successful Bridge verification may reach
     * persistent consumption.
     */

    if (
      bridgeResult.decision !==
      "allow"
    ) {
      return this.reject(
        executionId,
        authorization.authorizationId,
        authorization.proposalId,
        "Authorization bridge did not allow consumption.",
        authorization.status,
      );
    }


    /**
     * ========================================================
     * 3. Identity binding
     * ========================================================
     */

    if (
      bridgeResult.executionId !==
      executionId
    ) {
      return this.reject(
        executionId,
        authorization.authorizationId,
        authorization.proposalId,
        "Execution identity does not match bridge result.",
        authorization.status,
      );
    }


    if (
      bridgeResult.authorizationId !==
      authorization.authorizationId
    ) {
      return this.reject(
        executionId,
        authorization.authorizationId,
        authorization.proposalId,
        "Authorization identity does not match bridge result.",
        authorization.status,
      );
    }


    if (
      bridgeResult.proposalId !==
      authorization.proposalId
    ) {
      return this.reject(
        executionId,
        authorization.authorizationId,
        authorization.proposalId,
        "Proposal identity does not match bridge result.",
        authorization.status,
      );
    }


    /**
     * ========================================================
     * 4. Lifecycle gate
     * ========================================================
     *
     * Only "issued" may enter atomic consumption.
     */

    if (
      authorization.status !==
      "issued"
    ) {
      return this.reject(
        executionId,
        authorization.authorizationId,
        authorization.proposalId,
        `Authorization cannot be consumed in status "${String(
          authorization.status,
        )}".`,
        authorization.status,
      );
    }


    if (
      bridgeResult.authorizationStatus !==
      "issued"
    ) {
      return this.reject(
        executionId,
        authorization.authorizationId,
        authorization.proposalId,
        "Bridge authorization status is not issued.",
        authorization.status,
      );
    }


    /**
     * ========================================================
     * 5. Atomic persistence boundary
     * ========================================================
     *
     * No SELECT-then-UPDATE logic exists here.
     *
     * The persistent adapter MUST implement the atomic
     * issued -> consumed transition.
     */

    let persistenceResult;

    try {
      persistenceResult =
        await this.persistentAdapter.consumeIfIssued(
          authorization.authorizationId,
        );
    } catch {
      return this.reject(
        executionId,
        authorization.authorizationId,
        authorization.proposalId,
        "Persistent authorization consumption failed.",
        authorization.status,
      );
    }


    /**
     * ========================================================
     * 6. Persistence result
     * ========================================================
     *
     * consumed === true is the ONLY successful outcome.
     */

    if (
      persistenceResult.consumed !==
      true
    ) {
      return {
        executionId,

        authorizationId:
          authorization.authorizationId,

        proposalId:
          authorization.proposalId,

        decision:
          "rejected",

        consumed:
          false,

        authorization:
          persistenceResult.authorization,

        reason:
          persistenceResult.reason,

        authorizationStatus:
          persistenceResult.authorization
            ?.status ?? "unknown",
      };
    }


    /**
     * ========================================================
     * 7. Successful consumption
     * ========================================================
     */

    return {
      executionId,

      authorizationId:
        authorization.authorizationId,

      proposalId:
        authorization.proposalId,

      decision:
        "consumed",

      consumed:
        true,

      authorization:
        persistenceResult.authorization,

      reason:
        persistenceResult.reason,

      authorizationStatus:
        persistenceResult.authorization
          ?.status ?? "consumed",
    };
  }


  private isNonBlankString(
    value: unknown,
  ): value is string {
    return (
      typeof value === "string" &&
      value.trim().length > 0
    );
  }


  private reject(
    executionId: string,
    authorizationId: string,
    proposalId: string,
    reason: string,
    authorizationStatus:
      | MutationAuthorization["status"]
      | "unknown",
  ): MutationAuthorizationConsumptionResult {

    return {
      executionId,

      authorizationId,

      proposalId,

      decision:
        "rejected",

      consumed:
        false,

      authorization:
        null,

      reason,

      authorizationStatus,
    };
  }
}