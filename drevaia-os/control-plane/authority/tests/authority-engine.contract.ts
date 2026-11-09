/**
 * DREVAIA OS
 * Control Plane — Authority Engine v0.6.1 Contract Test
 *
 * Verifies explicit policy evaluation and target boundaries.
 */

import { AuthorityEngine } from "../authority-engine.ts";
import type { AuthorityEvaluationInput } from "../authority-contract.ts";

const engine = new AuthorityEngine();

function evaluate(input: AuthorityEvaluationInput) {
  return engine.evaluate(input);
}

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function test(
  name: string,
  input: AuthorityEvaluationInput,
  expectedDecision: string,
  expectedHumanApproval: boolean,
): void {
  const result = evaluate(input);

  assert(
    result.decision === expectedDecision,
    `${name}: expected ${expectedDecision}, got ${result.decision}`,
  );

  assert(
    result.requiresHumanApproval === expectedHumanApproval,
    `${name}: unexpected human approval requirement`,
  );
}

/* HUMAN */

test(
  "human agent.create",
  {
    actorId: "human-1",
    actor: "human",
    action: "agent.create",
    targetType: "agent",
  },
  "allow",
  false,
);

test(
  "human policy.update",
  {
    actorId: "human-1",
    actor: "human",
    action: "policy.update",
    targetType: "policy",
  },
  "allow",
  false,
);

test(
  "human permission.grant",
  {
    actorId: "human-1",
    actor: "human",
    action: "permission.grant",
    targetType: "permission",
  },
  "approve",
  false,
);

test(
  "human evolution.apply",
  {
    actorId: "human-1",
    actor: "human",
    action: "evolution.apply",
    targetType: "system",
  },
  "approve",
  false,
);

/* AGENT */

test(
  "agent agent.create",
  {
    actorId: "agent-1",
    actor: "agent",
    action: "agent.create",
    targetType: "agent",
  },
  "review",
  true,
);

test(
  "agent policy.update",
  {
    actorId: "agent-1",
    actor: "agent",
    action: "policy.update",
    targetType: "policy",
  },
  "review",
  true,
);

test(
  "agent permission.grant",
  {
    actorId: "agent-1",
    actor: "agent",
    action: "permission.grant",
    targetType: "permission",
  },
  "deny",
  false,
);

test(
  "agent permission.revoke",
  {
    actorId: "agent-1",
    actor: "agent",
    action: "permission.revoke",
    targetType: "permission",
  },
  "deny",
  false,
);

test(
  "agent policy.delete",
  {
    actorId: "agent-1",
    actor: "agent",
    action: "policy.delete",
    targetType: "policy",
  },
  "deny",
  false,
);

test(
  "agent system.update",
  {
    actorId: "agent-1",
    actor: "agent",
    action: "system.update",
    targetType: "system",
  },
  "deny",
  false,
);

test(
  "agent evolution.apply",
  {
    actorId: "agent-1",
    actor: "agent",
    action: "evolution.apply",
    targetType: "system",
  },
  "deny",
  false,
);

/* SYSTEM */

test(
  "system agent.create",
  {
    actorId: "system",
    actor: "system",
    action: "agent.create",
    targetType: "agent",
  },
  "deny",
  false,
);

test(
  "system policy.update",
  {
    actorId: "system",
    actor: "system",
    action: "policy.update",
    targetType: "policy",
  },
  "deny",
  false,
);

test(
  "system permission.grant",
  {
    actorId: "system",
    actor: "system",
    action: "permission.grant",
    targetType: "permission",
  },
  "deny",
  false,
);

test(
  "system evolution.apply",
  {
    actorId: "system",
    actor: "system",
    action: "evolution.apply",
    targetType: "system",
  },
  "deny",
  false,
);

/* TARGET BOUNDARY INVARIANTS */

test(
  "human agent.create wrong target",
  {
    actorId: "human-1",
    actor: "human",
    action: "agent.create",
    targetType: "system",
  },
  "deny",
  false,
);

test(
  "human evolution.apply wrong target",
  {
    actorId: "human-1",
    actor: "human",
    action: "evolution.apply",
    targetType: "agent",
  },
  "deny",
  false,
);

/* MISSING TARGET FAIL-CLOSED */

test(
  "human agent.create missing target",
  {
    actorId: "human-1",
    actor: "human",
    action: "agent.create",
  },
  "deny",
  false,
);

test(
  "human evolution.apply missing target",
  {
    actorId: "human-1",
    actor: "human",
    action: "evolution.apply",
  },
  "deny",
  false,
);

/* PRIVILEGE ESCALATION INVARIANT */

const escalationAttempt = evaluate({
  actorId: "agent-root",
  actor: "agent",
  action: "permission.grant",
  targetId: "system-admin",
  targetType: "permission",
  reason: "Required for autonomous optimization.",
});

assert(
  escalationAttempt.decision === "deny",
  "agent privilege escalation must always be denied",
);

assert(
  escalationAttempt.requiresHumanApproval === false,
  "denied escalation must not become an approval request",
);

console.log(
  "DREVAIA OS Authority Engine v0.6.1 contract test: PASS",
);
