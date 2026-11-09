/**
 * DREVAIA OS
 * Control Plane — Authority Contract v0.6
 *
 * Authority governs mutations of the system itself.
 *
 * It is distinct from operational permissions:
 * - Permission answers whether an actor may perform an operation.
 * - Authority answers whether an actor may mutate a governed system resource.
 */

import type { GovernanceActor } from "../types/governance.ts";

export type AuthorityAction =
  | "agent.create"
  | "agent.update"
  | "agent.disable"
  | "capability.create"
  | "capability.update"
  | "tool.register"
  | "tool.disable"
  | "policy.create"
  | "policy.update"
  | "policy.delete"
  | "permission.grant"
  | "permission.revoke"
  | "system.update"
  | "evolution.apply";

export type AuthorityDecision =
  | "allow"
  | "review"
  | "approve"
  | "deny";

export interface AuthorityEvaluationInput {
  readonly actorId: string;
  readonly actor: GovernanceActor;
  readonly action: AuthorityAction;
  readonly targetId?: string;
  readonly targetType?: string;
  readonly reason?: string;
}

export interface AuthorityEvaluationResult {
  readonly decision: AuthorityDecision;
  readonly actorId: string;
  readonly actor: GovernanceActor;
  readonly action: AuthorityAction;
  readonly reason: string;
  readonly requiresHumanApproval: boolean;
}
