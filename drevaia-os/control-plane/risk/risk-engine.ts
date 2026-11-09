import type { RiskAssessment, RiskDecision, RiskLevel } from "../types/risk.ts";

export interface RiskEvaluationInput {
  action: string;
  level: RiskLevel;
  reversible: boolean;
  blastRadius: RiskAssessment["blastRadius"];
  reasons?: string[];
}

const LEVEL_SCORE: Record<RiskLevel, number> = {
  low: 10,
  medium: 40,
  high: 70,
  critical: 100,
};

const BLAST_RADIUS_SCORE: Record<RiskAssessment["blastRadius"], number> = {
  none: 0,
  limited: 10,
  broad: 20,
  system: 30,
};

function decisionFor(level: RiskLevel): RiskDecision {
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

function normalizeLevel(
  level: RiskLevel,
  blastRadius: RiskAssessment["blastRadius"],
): RiskLevel {
  if (level === "critical") {
    return "critical";
  }

  if (blastRadius === "system") {
    return "critical";
  }

  if (blastRadius === "broad" && level === "low") {
    return "medium";
  }

  if (blastRadius === "broad" && level === "medium") {
    return "high";
  }

  if (blastRadius === "limited" && level === "low") {
    return "low";
  }

  return level;
}

export class RiskEngine {
  evaluate(input: RiskEvaluationInput): RiskAssessment {
    const level = normalizeLevel(input.level, input.blastRadius);

    const score = Math.min(
      100,
      LEVEL_SCORE[level] + BLAST_RADIUS_SCORE[input.blastRadius],
    );

    const reasons = [
      `Action: ${input.action}`,
      `Declared risk level: ${input.level}`,
      `Effective risk level: ${level}`,
      `Blast radius: ${input.blastRadius}`,
      `Reversible: ${input.reversible ? "yes" : "no"}`,
      ...(input.reasons ?? []),
    ];

    if (!input.reversible && level !== "low") {
      reasons.push("Operation is not reversible.");
    }

    const decision = decisionFor(level);

    return {
      level,
      score,
      reasons,
      reversible: input.reversible,
      blastRadius: input.blastRadius,
    };
  }
}
