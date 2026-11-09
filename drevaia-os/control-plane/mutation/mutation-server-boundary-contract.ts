/**
 * DREVAIA OS
 * Mutation Server Boundary Contract v0.8.21
 *
 * Purpose:
 * Define the provider-agnostic server boundary through which an
 * authenticated principal may request execution of an existing
 * mutation authorization.
 *
 * Architectural role:
 *
 *   Authentication
 *        ↓
 *   Authenticated Principal
 *        ↓
 *   Server Boundary
 *        ↓
 *   Authorization / Proposal Binding
 *        ↓
 *   Mutation Executor
 *
 * This contract does NOT:
 * - authenticate users
 * - create authorization
 * - grant authority
 * - approve mutations
 * - modify proposals
 * - consume authorizations
 * - execute mutation handlers
 * - access Supabase
 * - access PostgreSQL
 * - depend on HTTP
 * - depend on Edge Functions
 * - depend on React
 * - depend on n8n
 *
 * The concrete infrastructure adapter is responsible for converting
 * an external authenticated identity into AuthenticatedPrincipal.
 *
 * Security principle:
 *
 * Authentication establishes identity.
 * Authorization grants permission.
 * Governance approves risk.
 * Consumption grants single-use execution.
 * The Executor performs the mutation.
 */

import type { GovernanceActor } from "../types/governance.ts";
import type { MutationAuthorization } from "./mutation-authorization-contract.ts";
import type { MutationProposal } from "./mutation-contract.ts";
import type { MutationExecutionRequest } from "./mutation-executor-contract.ts";
import type { MutationExecutionResult } from "./mutation-executor-contract.ts";
import type { AuthenticatedPrincipal } from "../../identity/authenticated-principal-contract.ts";

/**
 * ============================================================
 * Authenticated Principal
 * ============================================================
 *
 * Represents identity established by a trusted authentication
 * boundary.
 *
 * This type deliberately contains no authorization capability.
 *
 * principalId:
 *   Stable identity established by the authentication layer.
 *
 * actorType:
 *   Domain actor classification associated with the authenticated
 *   principal.
 *
 * The client MUST NOT be trusted to invent or override this object.
 */



/**
 * ============================================================
 * Server Boundary Request
 * ============================================================
 *
 * This is the trusted execution request after authentication has
 * established the caller identity.
 *
 * authorization:
 *   The previously issued authorization artifact.
 *
 * proposal:
 *   The exact mutation proposal bound to the authorization.
 *
 * executionId:
 *   Stable identity for this execution attempt.
 *
 * principal:
 *   Authenticated identity established outside the Control Plane.
 */

export interface MutationServerBoundaryRequest {
  readonly executionId: string;

  readonly principal:
    AuthenticatedPrincipal;

  readonly authorization:
    MutationAuthorization;

  readonly proposal:
    MutationProposal;
}

/**
 * ============================================================
 * Boundary Verification Decision
 * ============================================================
 */

export type MutationServerBoundaryDecision =
  | "allow"
  | "deny";

/**
 * ============================================================
 * Boundary Verification Result
 * ============================================================
 *
 * The boundary only establishes whether the authenticated
 * principal may be bound to the supplied authorization/proposal
 * execution request.
 *
 * A successful boundary verification does NOT mean that the
 * mutation has been executed.
 */

export interface MutationServerBoundaryVerificationResult {
  readonly executionId: string;

  readonly authorizationId:
    MutationAuthorization["authorizationId"];

  readonly proposalId:
    MutationProposal["proposalId"];

  readonly decision:
    MutationServerBoundaryDecision;

  readonly reason: string;
}

/**
 * ============================================================
 * Boundary Execution Result
 * ============================================================
 *
 * The underlying Mutation Executor remains responsible for the
 * actual execution lifecycle.
 */

export interface MutationServerBoundaryExecutionResult {
  readonly executionId: string;

  readonly authorizationId:
    MutationAuthorization["authorizationId"];

  readonly proposalId:
    MutationProposal["proposalId"];

  readonly decision:
    MutationServerBoundaryDecision;

  readonly reason: string;

  readonly execution:
    MutationExecutionResult | null;
}

/**
 * ============================================================
 * Server Boundary Contract
 * ============================================================
 *
 * The concrete implementation must:
 *
 * 1. Require a trusted authenticated principal.
 * 2. Reject missing identity.
 * 3. Reject blank identity.
 * 4. Reject actor-type substitution.
 * 5. Require authorization.
 * 6. Require proposal.
 * 7. Require execution identity.
 * 8. Bind principal identity to authorization requester identity.
 * 9. Bind principal actor type to authorization requester actor type.
 * 10. Preserve proposal identity.
 * 11. Preserve authorization identity.
 * 12. Preserve execution identity.
 * 13. Never create authorization.
 * 14. Never elevate authorization.
 * 15. Never approve authorization.
 * 16. Never mutate the proposal.
 * 17. Never mutate the authorization.
 * 18. Never consume authorization itself.
 * 19. Never execute a mutation handler itself.
 * 20. Delegate execution to MutationExecutor.
 * 21. Remain independent from authentication providers.
 * 22. Remain independent from persistence providers.
 * 23. Fail closed on malformed input.
 * 24. Fail closed on identity mismatch.
 * 25. Preserve the exact requested change.
 */

export interface MutationServerBoundaryContract {
  verify(
    request: MutationServerBoundaryRequest,
  ): Promise<MutationServerBoundaryVerificationResult>;

  execute(
    request: MutationServerBoundaryRequest,
    executionRequest: MutationExecutionRequest,
  ): Promise<MutationServerBoundaryExecutionResult>;
}

/**
 * ============================================================
 * Security Invariants
 * ============================================================
 *
 * These invariants define the security contract of the server
 * boundary.
 */

export const MUTATION_SERVER_BOUNDARY_SECURITY_INVARIANTS = [
  "trusted-principal-required",
  "missing-principal-deny",
  "blank-principal-id-deny",
  "authorization-required",
  "proposal-required",
  "execution-id-required",
  "principal-requester-identity-match",
  "principal-requester-actor-type-match",
  "authorization-proposal-identity-preserved",
  "authorization-identity-preserved",
  "execution-identity-preserved",
  "no-authorization-creation",
  "no-authorization-elevation",
  "no-authorization-approval",
  "no-proposal-mutation",
  "no-authorization-mutation",
  "no-direct-consumption",
  "no-direct-handler-execution",
  "executor-delegation-required",
  "authentication-provider-agnostic",
  "persistence-provider-agnostic",
  "fail-closed-on-malformed-input",
  "fail-closed-on-identity-mismatch",
  "requested-change-preserved",
] as const;