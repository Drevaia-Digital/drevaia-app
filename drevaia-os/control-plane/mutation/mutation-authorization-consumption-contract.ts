/**
 * DREVAIA OS
 * Mutation Authorization Consumption Boundary Contract v0.8.18
 *
 * Purpose:
 * Define the security boundary used by the Mutation Executor
 * to consume an already-authorized mutation authorization.
 *
 * This contract is infrastructure agnostic.
 *
 * The boundary MUST NOT:
 *
 * - create authorization
 * - evaluate authority
 * - evaluate governance
 * - elevate authorization
 * - execute mutations
 * - select mutation handlers
 * - select AI providers
 * - select AI models
 *
 * The boundary exists only to bridge an already-verified
 * authorization artifact to the persistent atomic
 * issued -> consumed transition.
 */

import type {
  MutationAuthorization,
  MutationAuthorizationStatus,
} from "./mutation-authorization-contract";

import type {
  MutationExecutorAuthorizationBridgeResult,
} from "./mutation-executor-authorization-bridge-contract";

import type {
  MutationAuthorizationPersistenceConsumeResult,
} from "./mutation-authorization-persistence-contract";


/**
 * ============================================================
 * Consumption Decision
 * ============================================================
 */

export type MutationAuthorizationConsumptionDecision =
  | "consumed"
  | "rejected";


/**
 * ============================================================
 * Consumption Request
 * ============================================================
 *
 * The request contains the authorization artifact and the
 * successful result produced by the Authorization Bridge.
 *
 * The consumption boundary does not recreate or reinterpret
 * authority.
 */

export interface MutationAuthorizationConsumptionRequest {

  /**
   * Stable execution identity.
   */
  readonly executionId: string;

  /**
   * Authorization artifact that the executor intends
   * to consume.
   */
  readonly authorization:
    MutationAuthorization;

  /**
   * Result returned by the Authorization Bridge.
   *
   * Only decision === "allow" may proceed.
   */
  readonly bridgeResult:
    MutationExecutorAuthorizationBridgeResult;
}


/**
 * ============================================================
 * Consumption Result
 * ============================================================
 */

export interface MutationAuthorizationConsumptionResult {

  /**
   * Stable execution identity.
   */
  readonly executionId: string;

  /**
   * Authorization identity.
   */
  readonly authorizationId: string;

  /**
   * Proposal identity.
   */
  readonly proposalId: string;

  /**
   * Final consumption decision.
   */
  readonly decision:
    MutationAuthorizationConsumptionDecision;

  /**
   * Whether this invocation performed the unique
   * issued -> consumed transition.
   */
  readonly consumed: boolean;

  /**
   * Persisted authorization state when available.
   */
  readonly authorization:
    MutationAuthorizationPersistenceConsumeResult["authorization"];

  /**
   * Human-readable reason.
   */
  readonly reason: string;

  /**
   * Resulting authorization lifecycle state when known.
   */
  readonly authorizationStatus:
    | MutationAuthorizationStatus
    | "unknown";
}


/**
 * ============================================================
 * Consumption Boundary Contract
 * ============================================================
 */

export interface MutationAuthorizationConsumptionContract {

  /**
   * Consume an already-verified authorization.
   *
   * The implementation MUST perform the operation through
   * the persistent adapter's atomic consumeIfIssued()
   * boundary.
   */
  consume(
    request:
      MutationAuthorizationConsumptionRequest,
  ): Promise<MutationAuthorizationConsumptionResult>;
}


/**
 * ============================================================
 * Security Invariants
 * ============================================================
 *
 * 1.  Missing authorization MUST be rejected.
 *
 * 2.  Missing bridge result MUST be rejected.
 *
 * 3.  Missing execution identity MUST be rejected.
 *
 * 4.  Bridge decision MUST be "allow".
 *
 * 5.  Bridge "deny" MUST NEVER reach consumption.
 *
 * 6.  Bridge "allow" MUST NOT be interpreted as mutation
 *     execution success.
 *
 * 7.  Authorization status MUST be "issued" before
 *     consumption is requested.
 *
 * 8.  "active" MUST NOT be consumed by this boundary.
 *
 * 9.  "consumed" MUST NOT be consumed again.
 *
 * 10. "expired" MUST NOT be consumed.
 *
 * 11. "revoked" MUST NOT be consumed.
 *
 * 12. Authorization identity MUST match the bridge result.
 *
 * 13. Proposal identity MUST match the bridge result.
 *
 * 14. Execution identity MUST match the bridge result.
 *
 * 15. Consumption MUST NOT create authorization.
 *
 * 16. Consumption MUST NOT elevate authorization.
 *
 * 17. Consumption MUST NOT modify Authority.
 *
 * 18. Consumption MUST NOT modify Governance.
 *
 * 19. Consumption MUST NOT modify the proposal.
 *
 * 20. Consumption MUST NOT modify the authorization artifact
 *     before persistence confirms the atomic transition.
 *
 * 21. The persistent adapter MUST perform the actual
 *     issued -> consumed transition atomically.
 *
 * 22. A successful consumption MUST correspond to
 *     consumed === true.
 *
 * 23. consumed === false MUST NEVER be reported as successful
 *     consumption.
 *
 * 24. Concurrent callers MUST rely on the persistent
 *     adapter's single-winner guarantee.
 *
 * 25. Replay attempts MUST be rejected by the persistent
 *     consumption boundary.
 *
 * 26. Expiration MUST be enforced by the persistent
 *     consumption operation itself.
 *
 * 27. The boundary MUST NOT perform SELECT-then-UPDATE
 *     consumption logic.
 *
 * 28. The boundary MUST NOT emulate atomicity in memory.
 *
 * 29. A persistence failure MUST fail closed.
 *
 * 30. A storage error MUST NOT be converted into
 *     consumed === true.
 *
 * 31. The boundary MUST NOT execute the mutation.
 *
 * 32. The boundary MUST NOT select a mutation handler.
 *
 * 33. The boundary MUST NOT select or invoke an AI provider.
 *
 * 34. The boundary MUST NOT select or invoke an AI model.
 *
 * 35. The boundary MUST NOT publish or perform external
 *     side effects.
 *
 * 36. The boundary MUST remain independent of Supabase.
 *
 * 37. The boundary MUST remain independent of PostgreSQL.
 *
 * 38. The boundary MUST remain independent of OpenAI.
 *
 * 39. The boundary MUST remain independent of n8n.
 *
 * 40. The boundary MUST remain independent of React.
 *
 * 41. The persistent adapter remains a storage boundary,
 *     not an authorization authority.
 *
 * 42. The consumption boundary remains an execution-security
 *     boundary, not an authorization authority.
 *
 * 43. Successful authorization consumption MUST NOT imply
 *     successful mutation execution.
 *
 * 44. If mutation execution fails after successful consumption,
 *     the consumed authorization MUST NOT automatically become
 *     reusable.
 *
 * 45. Recovery from a failed post-consumption mutation MUST
 *     require a new authorization unless a future explicit
 *     transactional/idempotent contract defines otherwise.
 *
 * 46. Uncertainty MUST fail closed.
 *
 * 47. The boundary MUST preserve authorization identity.
 *
 * 48. The boundary MUST preserve proposal identity.
 *
 * 49. The boundary MUST preserve cryptographic integrity data.
 *
 * 50. The boundary MUST preserve approval provenance.
 */