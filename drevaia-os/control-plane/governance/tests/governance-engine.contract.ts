import { GovernanceEngine } from "../governance-engine.ts";
import type { RiskAssessment } from "../../types/risk.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function risk(
  level: RiskAssessment["level"],
  blastRadius: RiskAssessment["blastRadius"] = "none",
  reversible = true,
): RiskAssessment {
  return {
    level,
    score:
      level === "low"
        ? 10
        : level === "medium"
          ? 40
          : level === "high"
            ? 70
            : 100,
    reasons: [`Test risk: ${level}`],
    reversible,
    blastRadius,
  };
}

const engine = new GovernanceEngine();

const low = engine.evaluate({
  risk: risk("low"),
  actor: "system",
});

assert(low.decision === "allow", "low risk should allow execution");
assert(low.riskLevel === "low", "low risk level should be preserved");
assert(low.actor === "system", "actor should be preserved");
assert(
  low.requiresHumanApproval === false,
  "low risk should not require human approval",
);
assert(
  low.canaryRequired === false,
  "low risk with no blast radius should not require canary",
);
assert(
  low.rollbackRequired === false,
  "reversible low risk should not require rollback",
);

const medium = engine.evaluate({
  risk: risk("medium"),
  actor: "agent",
});

assert(
  medium.decision === "review",
  "medium risk should require review",
);
assert(
  medium.requiresHumanApproval === true,
  "medium risk should require human approval",
);

const high = engine.evaluate({
  risk: risk("high", "limited"),
  actor: "agent",
});

assert(
  high.decision === "approve",
  "high risk should require approval",
);
assert(
  high.requiresHumanApproval === true,
  "high risk should require human approval",
);
assert(
  high.canaryRequired === true,
  "approved non-zero blast radius should require canary",
);

const highIrreversible = engine.evaluate({
  risk: risk("high", "limited", false),
  actor: "system",
});

assert(
  highIrreversible.rollbackRequired === true,
  "approved irreversible operation should require rollback",
);

const critical = engine.evaluate({
  risk: risk("critical", "system"),
  actor: "system",
});

assert(
  critical.decision === "deny",
  "critical risk should be denied",
);
assert(
  critical.requiresHumanApproval === true,
  "critical system action should require human intervention",
);
assert(
  critical.canaryRequired === false,
  "denied critical action should not enter canary",
);

const human = engine.evaluate({
  risk: risk("high"),
  actor: "human",
});

assert(
  human.decision === "approve",
  "human actor should preserve the risk decision",
);
assert(
  human.requiresHumanApproval === false,
  "human actor should not require additional human approval",
);

console.log("DREVAIA OS Governance Engine v0.1 contract test: PASS");
