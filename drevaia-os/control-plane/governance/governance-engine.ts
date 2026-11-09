import type {
  GovernanceActor,
  GovernanceDecision,
} from "../types/governance.ts";
import type { RiskAssessment, RiskDecision } from "../types/risk.ts";

export interface GovernanceEvaluationInput {
  risk: RiskAssessment;
  actor: GovernanceActor;
}

function decisionForRisk(level: RiskAssessment["level"]): RiskDecision {
  switch (level) {
    case "low":
      return "allow";
    case "medium":
      return "review";
    case "high":
      return "approve";
    case "critical":
      return "deny";
  }
}

function requiresHumanApproval(
  decision: RiskDecision,
  actor: GovernanceActor,
): boolean {
  if (actor === "human") {
    return false;
  }

  return decision === "review" || decision === "approve" || decision === "deny";
}

function canaryRequired(
  decision: RiskDecision,
  risk: RiskAssessment,
): boolean {
  return (
    decision === "approve" &&
    risk.blastRadius !== "none"
  );
}

function rollbackRequired(
  decision: RiskDecision,
  risk: RiskAssessment,
): boolean {
  return (
    decision === "approve" &&
    !risk.reversible
  );
}

export class GovernanceEngine {
  evaluate(input: GovernanceEvaluationInput): GovernanceDecision {
    const decision = decisionForRisk(input.risk.level);

    const reason =
      decision === "allow"
        ? "Risk level permits autonomous execution."
        : decision === "review"
          ? "Risk level requires human review before execution."
          : decision === "approve"
            ? "Risk level requires explicit human approval before execution."
            : "Critical risk does not permit autonomous execution.";

    return {
      decision,
      riskLevel: input.risk.level,
      actor: input.actor,
      reason,
      requiresHumanApproval: requiresHumanApproval(
        decision,
        input.actor,
      ),
      canaryRequired: canaryRequired(
        decision,
        input.risk,
      ),
      rollbackRequired: rollbackRequired(
        decision,
        input.risk,
      ),
    };
  }
}
