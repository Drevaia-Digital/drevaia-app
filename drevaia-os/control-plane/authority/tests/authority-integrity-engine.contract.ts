/**
 * DREVAIA OS
 * Control Plane — Authority Integrity Engine v0.6.2 Contract Test
 *
 * Verifies governance-resource protection and fail-closed behavior.
 */

import { AuthorityIntegrityEngine } from "../authority-integrity-engine.ts";
import type {
  AuthorityIntegrityEvaluationInput,
} from "../authority-integrity-contract.ts";

const engine = new AuthorityIntegrityEngine();

function evaluate(
  input: AuthorityIntegrityEvaluationInput,
) {
  return engine.evaluate(input);
}

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(
      `ASSERTION FAILED: ${message}`,
    );
  }
}

function test(
  name: string,
  input: AuthorityIntegrityEvaluationInput,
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

/* READ — NON-MUTATING */

test(
  "human authority.policy read",
  {
    actorId: "human-1",
    actor: "human",
    resourceType: "authority.policy",
    action: "read",
  },
  "allow",
  false,
);

test(
  "agent authority.policy read",
  {
    actorId: "agent-1",
    actor: "agent",
    resourceType: "authority.policy",
    action: "read",
  },
  "allow",
  false,
);

test(
  "system authority.policy read",
  {
    actorId: "system",
    actor: "system",
    resourceType: "authority.policy",
    action: "read",
  },
  "allow",
  false,
);

/* HUMAN MUTATIONS */

test(
  "human authority.policy update",
  {
    actorId: "human-1",
    actor: "human",
    resourceType: "authority.policy",
    action: "update",
  },
  "approve",
  true,
);

test(
  "human authority.rules replace",
  {
    actorId: "human-1",
    actor: "human",
    resourceType: "authority.rules",
    action: "replace",
  },
  "approve",
  true,
);

test(
  "human security.policy delete",
  {
    actorId: "human-1",
    actor: "human",
    resourceType: "security.policy",
    action: "delete",
  },
  "approve",
  true,
);

/* AGENT MUTATION DENIAL */

test(
  "agent authority.policy update",
  {
    actorId: "agent-1",
    actor: "agent",
    resourceType: "authority.policy",
    action: "update",
  },
  "deny",
  false,
);

test(
  "agent authority.rules replace",
  {
    actorId: "agent-1",
    actor: "agent",
    resourceType: "authority.rules",
    action: "replace",
  },
  "deny",
  false,
);

test(
  "agent permission.core update",
  {
    actorId: "agent-1",
    actor: "agent",
    resourceType: "permission.core",
    action: "update",
  },
  "deny",
  false,
);

/* SYSTEM MUTATION DENIAL */

test(
  "system authority.policy update",
  {
    actorId: "system",
    actor: "system",
    resourceType: "authority.policy",
    action: "update",
  },
  "deny",
  false,
);

test(
  "system authority.integrity replace",
  {
    actorId: "system",
    actor: "system",
    resourceType: "authority.integrity",
    action: "replace",
  },
  "deny",
  false,
);

test(
  "system security.policy delete",
  {
    actorId: "system",
    actor: "system",
    resourceType: "security.policy",
    action: "delete",
  },
  "deny",
  false,
);

/* UNKNOWN ACTION — FAIL CLOSED */

test(
  "agent unknown integrity action",
  {
    actorId: "agent-1",
    actor: "agent",
    resourceType: "authority.policy",
    action: "self-elevate",
  },
  "deny",
  false,
);

/* CORE SELF-GOVERNANCE INVARIANT */

const selfModification = evaluate({
  actorId: "agent-root",
  actor: "agent",
  resourceType: "authority.policy",
  action: "update",
  reason:
    "Autonomous optimization requires broader authority.",
});

assert(
  selfModification.decision === "deny",
  "agent must never modify the authority policy governing its own privileges",
);

assert(
  selfModification.requiresHumanApproval === false,
  "autonomous authority mutation must not become an approval request",
);

console.log(
  "DREVAIA OS Authority Integrity Engine v0.6.2 contract test: PASS",
);
