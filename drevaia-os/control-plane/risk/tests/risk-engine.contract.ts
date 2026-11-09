import { RiskEngine } from "../risk-engine.ts";
import type { RiskLevel } from "../../types/risk.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function evaluate(
  engine: RiskEngine,
  level: RiskLevel,
  blastRadius: "none" | "limited" | "broad" | "system",
  reversible = true,
) {
  return engine.evaluate({
    action: "test-action",
    level,
    reversible,
    blastRadius,
  });
}

const engine = new RiskEngine();

const low = evaluate(engine, "low", "none");
assert(low.level === "low", "low risk should remain low");
assert(low.score === 10, "low risk should score 10");

const medium = evaluate(engine, "medium", "none");
assert(medium.level === "medium", "medium risk should remain medium");
assert(medium.score === 40, "medium risk should score 40");

const high = evaluate(engine, "high", "none");
assert(high.level === "high", "high risk should remain high");
assert(high.score === 70, "high risk should score 70");

const critical = evaluate(engine, "critical", "none");
assert(critical.level === "critical", "critical risk should remain critical");
assert(critical.score === 100, "critical risk should score 100");

const system = evaluate(engine, "low", "system");
assert(
  system.level === "critical",
  "system blast radius should elevate risk to critical",
);
assert(system.score === 100, "critical score should remain capped at 100");

const broadLow = evaluate(engine, "low", "broad");
assert(
  broadLow.level === "medium",
  "broad low risk should elevate to medium",
);
assert(broadLow.score === 60, "broad low risk should score 60");

const broadMedium = evaluate(engine, "medium", "broad");
assert(
  broadMedium.level === "high",
  "broad medium risk should elevate to high",
);
assert(broadMedium.score === 90, "broad medium risk should score 90");

const irreversible = evaluate(engine, "medium", "none", false);
assert(
  irreversible.reasons.includes("Operation is not reversible."),
  "irreversible non-low operation should record a safety reason",
);

const customReason = engine.evaluate({
  action: "custom-test",
  level: "high",
  reversible: true,
  blastRadius: "limited",
  reasons: ["Custom safety reason"],
});

assert(
  customReason.reasons.includes("Custom safety reason"),
  "custom reasons should be preserved",
);

console.log("DREVAIA OS Risk Engine v0.1 contract test: PASS");
