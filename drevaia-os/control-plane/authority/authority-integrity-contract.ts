/**
 * DREVAIA OS
 * Control Plane — Authority Integrity Contract v0.6.2
 *
 * Defines protected governance resources whose authority
 * boundaries must not be altered autonomously.
 *
 * Authority Integrity is a security boundary.
 * Autonomous actors cannot modify the authority model
 * that governs their own privileges.
 */

import type { GovernanceActor } from "../types/governance.ts";

export type ProtectedResourceType =
  | "authority.policy"
  | "authority.rules"
  | "authority.integrity"
  | "governance.policy"
  | "permission.core"
  | "security.policy";

export type IntegrityDecision =
  | "allow"
  | "approve"
  | "deny";

export interface AuthorityIntegrityEvaluationInput {
  readonly actorId: string;
  readonly actor: GovernanceActor;
  readonly resourceType: ProtectedResourceType;
  readonly action: string;
  readonly targetId?: string;
  readonly reason?: string;
}

export interface AuthorityIntegrityEvaluationResult {
  readonly decision: IntegrityDecision;
  readonly actorId: string;
  readonly actor: GovernanceActor;
  readonly resourceType: ProtectedResourceType;
  readonly action: string;
  readonly reason: string;
  readonly requiresHumanApproval: boolean;
}
