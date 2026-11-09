import type { MutationAuthorization } from "./mutation-authorization-contract";
import type { MutationProposal } from "./mutation-contract";
import type { MutationExecutionIdentity } from "./mutation-executor-contract";

export type MutationBridgeDecision =
  | "allow"
  | "deny";

export interface MutationExecutorAuthorizationBridgeRequest {
  readonly executionId: MutationExecutionIdentity["executionId"];
  readonly authorization: MutationAuthorization;
  readonly proposal: MutationProposal;
}

export interface MutationExecutorAuthorizationBridgeResult {
  readonly executionId: MutationExecutionIdentity["executionId"];
  readonly authorizationId: MutationAuthorization["authorizationId"];
  readonly proposalId: MutationProposal["proposalId"];
  readonly decision: MutationBridgeDecision;
  readonly reason: string;
  readonly authorizationStatus:
    | MutationAuthorization["status"]
    | "unknown";
}

export interface MutationExecutorAuthorizationBridgeContract {
  verify(
    request: MutationExecutorAuthorizationBridgeRequest,
  ): Promise<MutationExecutorAuthorizationBridgeResult>;
}

/**
 * DREVAIA OS
 * Mutation Executor Authorization Bridge
 *
 * Version: v0.8.16
 *
 * Purpose:
 * Establish the security boundary between an already-issued
 * MutationAuthorization artifact and the future Mutation Executor.
 *
 * The bridge:
 *
 * - verifies authorization/proposal binding
 * - verifies lifecycle eligibility
 * - verifies cryptographic mutation integrity
 * - verifies execution identity presence
 * - fails closed on uncertainty
 *
 * The bridge MUST NOT:
 *
 * - create authorization
 * - elevate authorization
 * - modify Authority
 * - modify Governance
 * - modify proposals
 * - execute mutations
 * - select mutation handlers
 * - invoke AI providers
 * - select AI models
 * - depend on infrastructure providers
 *
 * IMPORTANT:
 *
 * Bridge "allow" means only:
 *
 *   "The authorization artifact is structurally and
 *    cryptographically valid for the downstream executor boundary."
 *
 * It does NOT mean:
 *
 *   "The mutation has been executed."
 *
 * It does NOT consume the authorization.
 *
 * Authorization consumption remains a separate atomic operation.
 */

/**
 * Security invariants:
 *
 * 1.  Missing authorization MUST DENY.
 * 2.  Missing proposal MUST DENY.
 * 3.  Missing execution identity MUST DENY.
 * 4.  Authorization status MUST be "issued" for bridge verification
 *     and downstream atomic consumption.
 * 5.  "active" MUST NOT be treated as consumable unless a future
 *     lifecycle explicitly defines active -> consumed.
 * 6.  "consumed" MUST DENY.
 * 7.  "expired" MUST DENY.
 * 8.  "revoked" MUST DENY.
 * 9.  Authorization identity MUST match proposal identity.
 * 10. Authorization action MUST match proposal action.
 * 11. Authorization targetType MUST match proposal targetType.
 * 12. Authorization targetId MUST match proposal targetId.
 * 13. Authorization resourceType MUST match proposal resourceType.
 * 14. Authorization proposalId MUST match proposal.proposalId.
 * 15. Authorization requester identity MUST match proposal actor.
 * 16. Cryptographic integrity MUST remain bound to the proposal.
 * 17. requestedChange MUST NOT be substituted.
 * 18. executionId MUST remain stable.
 * 19. Bridge MUST NOT create authorization.
 * 20. Bridge MUST NOT elevate authorization.
 * 21. DENY MUST NEVER become ALLOW.
 * 22. REVIEW MUST NEVER become ALLOW.
 * 23. APPROVE MUST NEVER be fabricated by the bridge.
 * 24. Bridge MUST NOT modify Authority.
 * 25. Bridge MUST NOT modify Governance.
 * 26. Bridge MUST NOT modify authorization objects.
 * 27. Bridge MUST NOT modify proposals.
 * 28. Bridge MUST NOT execute mutations.
 * 29. Bridge MUST NOT select or invoke AI providers.
 * 30. Bridge MUST NOT select or invoke mutation handlers.
 * 31. Uncertainty MUST DENY.
 * 32. Bridge success MUST NOT imply mutation execution success.
 * 33. Provider identity MUST NOT be required.
 * 34. Model identity MUST NOT be required.
 * 35. Bridge MUST remain independent of Supabase, OpenAI,
 *     PostgreSQL, n8n, React and infrastructure.
 */