/**
 * DREVAIA OS
 * Mutation Authorization Contract v0.8.6
 *
 * Purpose:
 * Define the immutable authorization artifact used to permit
 * exactly one authorized mutation execution.
 *
 * Security properties:
 * - Authorization is bound to a proposal.
 * - Authorization is bound to requester identity.
 * - Authorization is bound to mutation integrity.
 * - Authorization carries explicit approval provenance.
 * - Authorization has lifecycle state.
 * - Consumed authorizations cannot be reused.
 * - Expired authorizations cannot be reused.
 * - Revoked authorizations cannot be reused.
 */

import type {
  MutationProposal,
  MutationEvaluationResult,
} from "./mutation-contract";

import type {
  MutationIntegrityBinding,
} from "./mutation-integrity-contract";

/**
 * ============================================================
 * Authorization lifecycle
 * ============================================================
 */

export type MutationAuthorizationStatus =
  | "issued"
  | "active"
  | "consumed"
  | "expired"
  | "revoked";

/**
 * ============================================================
 * Approval provenance
 * ============================================================
 */

export interface MutationApproval {
  readonly approvalId: string;
  readonly approvedBy: string;
  readonly approvedActorType: "human" | "agent" | "system";
  readonly approvedAt: string;
  readonly reason?: string;
}

/**
 * ============================================================
 * Authorization
 * ============================================================
 */

export interface MutationAuthorization {
  readonly authorizationId: string;

  readonly proposalId: string;

  readonly requesterId: string;
  readonly requesterActorType:
    MutationProposal["actorType"];

  readonly authorizedBy: string;
  readonly authorizedActorType:
    "human" | "agent" | "system";

  readonly approval: MutationApproval;

  readonly action:
    MutationProposal["action"];

  readonly targetType:
    MutationProposal["targetType"];

  readonly targetId: string;

  readonly resourceType:
    MutationProposal["resourceType"];

  /**
   * Cryptographic binding between this authorization
   * and the exact mutation proposal.
   */
  readonly integrity: MutationIntegrityBinding;

  readonly issuedAt: string;

  readonly expiresAt?: string;

  /**
   * Constraints that the executor must enforce.
   */
  readonly constraints: readonly string[];

  /**
   * Authorization lifecycle state.
   */
  readonly status:
    MutationAuthorizationStatus;
}

/**
 * ============================================================
 * Authorization issue input
 * ============================================================
 */

export interface IssueAuthorizationInput {
  readonly proposal: MutationProposal;

  readonly evaluation:
    MutationEvaluationResult;

  readonly authorizedBy: string;

  readonly authorizedActorType:
    "human" | "agent" | "system";

  readonly approval?: MutationApproval;

  readonly integrity:
    MutationIntegrityBinding;

  readonly constraints: readonly string[];

  readonly issuedAt: string;

  readonly expiresAt?: string;
}

/**
 * ============================================================
 * Authorization validation
 * ============================================================
 */

export interface MutationAuthorizationValidationResult {
  readonly valid: boolean;
  readonly reason: string;
}

/**
 * ============================================================
 * Authorization consumption
 * ============================================================
 *
 * Consumption is intentionally separate from validation.
 *
 * validate()
 *   -> verifies that an authorization MAY be used.
 *
 * consume()
 *   -> atomically claims the authorization for execution.
 *
 * Once consumed, it cannot be consumed again.
 */

export interface MutationAuthorizationConsumeResult {
  readonly consumed: boolean;
  readonly authorization: MutationAuthorization;
  readonly reason: string;
}

/**
 * ============================================================
 * Engine contract
 * ============================================================
 */

export interface MutationAuthorizationEngineContract {
  issue(
    input: IssueAuthorizationInput,
  ): Promise<MutationAuthorization>;

  validate(
    authorization: MutationAuthorization,
    proposal: MutationProposal,
  ): Promise<MutationAuthorizationValidationResult>;

  consume(
    authorization: MutationAuthorization,
    proposal: MutationProposal,
  ): Promise<MutationAuthorizationConsumeResult>;
}