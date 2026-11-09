/**
 * DREVAIA OS
 * Control Plane — Risk Contract
 */

export type RiskLevel =
  | "low"
  | "medium"
  | "high"
  | "critical";

export type RiskDecision =
  | "allow"
  | "review"
  | "approve"
  | "deny";

export interface RiskAssessment {
  readonly level: RiskLevel;
  readonly score: number;
  readonly reasons: readonly string[];
  readonly reversible: boolean;
  readonly blastRadius: "none" | "limited" | "broad" | "system";
}
