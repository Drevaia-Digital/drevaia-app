import type {
  MutationAuthorization,
  MutationAuthorizationStatus,
} from "./mutation-authorization-contract";

import type {
  MutationProposal,
  MutationTargetType,
  MutationResourceType,
} from "./mutation-contract";

/**
 * DREVAIA OS — Mutation Executor Contract
 *
 * Version: v0.8.15
 *
 * Purpose:
 * Define the security boundary responsible for executing a mutation
 * only after a previously issued mutation authorization has been
 * validated and consumed.
 *
 * Architectural invariant:
 * The Mutation Executor does NOT decide authority.
 *
 * Authority is established before execution through:
 *
 * Proposal
 *   → Authority
 *   → Risk
 *   → Governance
 *   → Authorization
 *   → Executor
 *
 * The Executor is therefore an enforcement boundary, not an
 * authority-decision engine.
 */

/**
 * Execution lifecycle.
 *
 * The lifecycle is intentionally separate from the authorization
 * lifecycle. A consumed authorization cannot become issued again.
 */
export type MutationExecutionStatus =
  | "validated"
  | "consuming"
  | "consumed"
  | "executing"
  | "executed"
  | "failed";

/**
 * Security outcome of an execution attempt.
 */
export type MutationExecutionDecision =
  | "allow"
  | "deny";

/**
 * Immutable execution identity.
 */
export interface MutationExecutionIdentity {
  readonly executionId: string;
  readonly authorizationId: MutationAuthorization["authorizationId"];
  readonly proposalId: MutationProposal["proposalId"];
}

/**
 * Execution request.
 *
 * The request must carry the original proposal and the exact
 * authorization that was issued for that proposal.
 */
export interface MutationExecutionRequest {
  readonly executionId: string;
  readonly authorization: MutationAuthorization;
  readonly proposal: MutationProposal;
}

/**
 * Execution target.
 *
 * The executor must execute only the target bound by the
 * authorization/proposal pair.
 */
export interface MutationExecutionTarget {
  readonly targetType: MutationTargetType;
  readonly targetId: string;
  readonly resourceType: MutationResourceType;
}

/**
 * Execution context supplied to the mutation implementation.
 *
 * This intentionally contains no authority-decision capability.
 */
export interface MutationExecutionContext {
  readonly executionId: string;
  readonly authorizationId: string;
  readonly proposalId: string;
  readonly target: MutationExecutionTarget;
  readonly requestedChange: unknown;
}

/**
 * Result returned by the mutation implementation.
 *
 * The executor owns the lifecycle; the implementation only reports
 * whether the requested mutation operation completed.
 */
export interface MutationOperationResult {
  readonly success: boolean;
  readonly output?: unknown;
  readonly reason?: string;
}

/**
 * Security verification result.
 */
export interface MutationExecutionVerificationResult {
  readonly valid: boolean;
  readonly decision: MutationExecutionDecision;
  readonly reason: string;
}

/**
 * Final execution result.
 */
export interface MutationExecutionResult {
  readonly executionId: string;
  readonly authorizationId: string;
  readonly proposalId: string;
  readonly status: MutationExecutionStatus;
  readonly decision: MutationExecutionDecision;
  readonly success: boolean;
  readonly reason: string;
  readonly authorizationStatus: MutationAuthorizationStatus;
  readonly operation?: MutationOperationResult;
  readonly executedAt?: string;
}

/**
 * Mutation operation handler.
 *
 * Implementations are deliberately supplied by the execution layer.
 * They do not receive authority engines or authorization engines.
 */
export interface MutationOperationHandler {
  readonly targetType: MutationTargetType;
  readonly resourceType: MutationResourceType;

  execute(
    context: MutationExecutionContext,
  ): Promise<MutationOperationResult>;
}

/**
 * Mutation Executor contract.
 */
export interface MutationExecutorContract {
  verify(
    request: MutationExecutionRequest,
  ): Promise<MutationExecutionVerificationResult>;

  execute(
    request: MutationExecutionRequest,
    handler: MutationOperationHandler,
  ): Promise<MutationExecutionResult>;
}

/**
 * v0.8.15 security invariants.
 *
 * 1. Missing authorization MUST deny.
 * 2. DENY authorization MUST deny.
 * 3. REVIEW authorization MUST deny.
 * 4. Only APPROVE authorization may proceed to consumption.
 * 5. Authorization identity MUST match the proposal identity.
 * 6. Authorization action MUST match the proposal action.
 * 7. Authorization target MUST match the proposal target.
 * 8. Authorization resource MUST match the proposal resource.
 * 9. Authorization integrity MUST validate against the exact proposal.
 * 10. Authorization expiration MUST be enforced.
 * 11. Revoked authorization MUST deny.
 * 12. Consumed authorization MUST deny.
 * 13. Authorization consumption MUST occur before mutation execution.
 * 14. A consumed authorization MUST NEVER be restored to issued.
 * 15. A failed operation MUST NOT make its authorization reusable.
 * 16. The handler MUST receive only the bound execution context.
 * 17. The handler MUST NOT receive authority-decision capabilities.
 * 18. The executor MUST NOT create, elevate, or modify authority.
 * 19. Target substitution MUST deny.
 * 20. Actor substitution MUST deny.
 * 21. Action substitution MUST deny.
 * 22. Resource substitution MUST deny.
 * 23. Requested-change substitution MUST deny through integrity verification.
 * 24. Replay of the same authorization MUST deny.
 * 25. Execution identity MUST remain stable throughout the lifecycle.
 * 26. A successful execution MUST have a consumed authorization.
 * 27. Storage/authorization uncertainty MUST fail closed.
 * 28. Execution failures MUST be auditable.
 * 29. Recovery after a failed consumed execution requires a new authorization
 *     unless a future transactional/idempotent execution contract explicitly
 *     guarantees otherwise.
 * 30. The executor MUST remain provider-agnostic and framework-independent.
 */
export const MUTATION_EXECUTOR_SECURITY_INVARIANTS = [
  "missing-authorization-deny",
  "deny-authorization-deny",
  "review-authorization-deny",
  "approve-required",
  "authorization-proposal-identity-match",
  "authorization-action-match",
  "authorization-target-match",
  "authorization-resource-match",
  "authorization-integrity-match",
  "authorization-expiration-enforced",
  "revoked-authorization-deny",
  "consumed-authorization-deny",
  "consume-before-execute",
  "no-authorization-reissue",
  "failed-operation-not-reusable",
  "bound-execution-context-only",
  "no-authority-capability-in-handler",
  "executor-no-authority-mutation",
  "target-substitution-deny",
  "actor-substitution-deny",
  "action-substitution-deny",
  "resource-substitution-deny",
  "requested-change-integrity-protection",
  "authorization-replay-deny",
  "stable-execution-identity",
  "successful-execution-requires-consumption",
  "fail-closed-on-uncertainty",
  "execution-failure-auditable",
  "failed-consumed-execution-requires-new-authorization",
  "provider-agnostic",
] as const;