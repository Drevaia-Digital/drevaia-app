/**
 * DREVAIA OS
 * Mutation Contract v0.7.1
 *
 * Defines the immutable intent of a proposed system mutation.
 *
 * This contract does not authorize or execute mutations.
 *
 * targetType:
 *   The entity being targeted.
 *
 * resourceType:
 *   The governed resource being affected.
 *
 * Keeping these concepts separate prevents protected
 * governance resources from being confused with ordinary
 * system entities.
 */

import type { GovernanceActor } from "../types/governance";
import type { RiskAssessment, RiskLevel } from "../types/risk";
import type { AuthorityAction } from "../authority/authority-contract";

export type MutationTargetType =
  | "agent"
  | "capability"
  | "tool"
  | "policy"
  | "permission"
  | "system";

export type MutationResourceType =
  | "agent"
  | "capability"
  | "tool"
  | "policy"
  | "permission"
  | "authority.policy"
  | "authority.rules"
  | "authority.integrity"
  | "governance.policy"
  | "permission.core"
  | "security.policy"
  | "system";

export type MutationStatus =
  | "proposed"
  | "review"
  | "approved"
  | "denied"
  | "executed"
  | "failed";

export interface MutationProposal {
  readonly proposalId: string;

  readonly actorId: string;
  readonly actorType: GovernanceActor;

  readonly action: AuthorityAction;

  readonly targetType: MutationTargetType;
  readonly targetId: string;

  readonly resourceType: MutationResourceType;

  readonly reason: string;

  readonly requestedChange: Readonly<Record<string, unknown>>;

  readonly riskLevel: RiskLevel;
  readonly reversible: boolean;
  readonly blastRadius: RiskAssessment["blastRadius"];

  readonly status: MutationStatus;

  readonly createdAt: string;

  readonly metadata?: Readonly<Record<string, unknown>>;
}

export interface MutationEvaluationResult {
  readonly proposalId: string;

  readonly decision:
    | "allow"
    | "review"
    | "approve"
    | "deny";

  readonly requiresHumanApproval: boolean;

  readonly reason: string;

  readonly risk?: RiskAssessment;

  readonly evaluatedAt: string;
}
