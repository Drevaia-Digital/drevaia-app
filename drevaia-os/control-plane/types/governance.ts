/**
 * DREVAIA OS
 * Control Plane — Governance Contract
 */

import type { RiskDecision, RiskLevel } from "./risk";

export type GovernanceActor =
  | "system"
  | "agent"
  | "human";

export interface GovernanceDecision {
  readonly decision: RiskDecision;
  readonly riskLevel: RiskLevel;

  readonly actor: GovernanceActor;

  readonly reason: string;

  readonly requiresHumanApproval: boolean;
  readonly canaryRequired: boolean;
  readonly rollbackRequired: boolean;
}
