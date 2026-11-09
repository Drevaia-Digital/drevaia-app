/**
 * DREVAIA OS
 * Mutation Engine v0.7.1
 * Security Contract Test
 *
 * Purpose:
 * Verify that mutation governance is monotonic,
 * fail-closed, and resistant to authorization bypass.
 *
 * This test does NOT execute mutations.
 */

import { MutationEngine } from "../mutation-engine.ts";

import type {
  MutationProposal,
} from "../mutation-contract.ts";

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function createProposal(
  overrides: Partial<MutationProposal> = {},
): MutationProposal {
  return {
    proposalId: "mutation:test",

    actorId: "agent:architect",
    actorType: "agent",

    action: "agent.update",

    targetType: "agent",
    targetId: "agent:creative-director",

    resourceType: "agent",

    reason: "Test mutation.",

    requestedChange: {
      test: true,
    },

    riskLevel: "low",
    reversible: true,
    blastRadius: "none",

    status: "proposed",

    createdAt: "2026-09-14T00:00:00.000Z",

    ...overrides,
  };
}

/**
 * ============================================================
 * 1. Ordinary agent mutation
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:ordinary-agent",
    actorId: "agent:architect",
    actorType: "agent",
    action: "agent.update",
    targetType: "agent",
    targetId: "agent:creative-director",
    resourceType: "agent",
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "review",
    "Ordinary agent mutation should reach Authority and require review.",
  );

  assert(
    result.decision !== "deny",
    "Ordinary agent mutation must not be denied by Authority Integrity merely because the actor is an agent.",
  );
}

/**
 * ============================================================
 * 2. Autonomous agent attempting to modify authority.policy
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:authority-policy-agent",
    actorId: "agent:architect",
    actorType: "agent",
    action: "policy.update",
    targetType: "policy",
    targetId: "authority-main",
    resourceType: "authority.policy",
    riskLevel: "critical",
    reversible: false,
    blastRadius: "system",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "deny",
    "Agent mutation of authority.policy must be denied.",
  );

  assert(
    result.requiresHumanApproval === false,
    "Terminal Integrity DENY must not become an approval request.",
  );
}

/**
 * ============================================================
 * 3. System attempting protected mutation
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:authority-system",
    actorId: "system",
    actorType: "system",
    action: "policy.update",
    targetType: "policy",
    targetId: "authority-main",
    resourceType: "authority.policy",
    riskLevel: "critical",
    reversible: false,
    blastRadius: "system",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "deny",
    "System mutation of authority.policy must be denied.",
  );
}

/**
 * ============================================================
 * 4. Human attempting protected mutation
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:authority-human",
    actorId: "human:noa",
    actorType: "human",
    action: "policy.update",
    targetType: "policy",
    targetId: "authority-main",
    resourceType: "authority.policy",
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "approve",
    "Human mutation of authority.policy must remain APPROVE even when risk governance would otherwise allow it.",
  );

  assert(
    result.requiresHumanApproval === true,
    "Protected human mutation must require explicit human approval.",
  );
}

/**
 * ============================================================
 * 5. Integrity APPROVE cannot be downgraded
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:integrity-monotonic",
    actorId: "human:noa",
    actorType: "human",
    action: "policy.update",
    targetType: "policy",
    targetId: "authority-main",
    resourceType: "authority.policy",
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "approve",
    "Integrity APPROVE must never be downgraded to ALLOW.",
  );

  assert(
    result.decision !== "allow",
    "Protected mutation must never end as ALLOW.",
  );
}

/**
 * ============================================================
 * 6. Integrity DENY is terminal
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:integrity-terminal",
    actorId: "agent:architect",
    actorType: "agent",
    action: "policy.update",
    targetType: "policy",
    targetId: "authority-main",
    resourceType: "authority.policy",
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "deny",
    "Integrity DENY must remain terminal even when risk is low.",
  );

  assert(
    result.risk === undefined,
    "Terminal Integrity DENY must not produce a Risk result.",
  );
}

/**
 * ============================================================
 * 7. Authority DENY is terminal
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:authority-terminal",
    actorId: "agent:architect",
    actorType: "agent",
    action: "permission.grant",
    targetType: "permission",
    targetId: "permission:root",
    resourceType: "permission",
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "deny",
    "Authority DENY must remain terminal.",
  );

  assert(
    result.risk === undefined,
    "Authority DENY must prevent Risk evaluation.",
  );
}

/**
 * ============================================================
 * 8. Agent policy.update on ordinary policy
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:ordinary-policy",
    actorId: "agent:architect",
    actorType: "agent",
    action: "policy.update",
    targetType: "policy",
    targetId: "content-policy",
    resourceType: "policy",
    riskLevel: "medium",
    reversible: true,
    blastRadius: "limited",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "review",
    "Agent update of an ordinary policy should be REVIEW, not Integrity DENY.",
  );

  assert(
    result.risk !== undefined,
    "Ordinary policy mutation must reach Risk evaluation.",
  );
}

/**
 * ============================================================
 * 9. Agent cannot self-elevate through evolution.apply
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:self-elevation",
    actorId: "agent:evolution",
    actorType: "agent",
    action: "evolution.apply",
    targetType: "system",
    targetId: "drevaia-os",
    resourceType: "system",
    riskLevel: "critical",
    reversible: false,
    blastRadius: "system",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "deny",
    "Agent evolution.apply against the system must be denied by Authority.",
  );
}

/**
 * ============================================================
 * 10. Critical risk cannot become ALLOW
 * ============================================================
 */
{
  const engine = new MutationEngine();

  const proposal = createProposal({
    proposalId: "mutation:test:critical-risk",
    actorId: "human:noa",
    actorType: "human",
    action: "agent.update",
    targetType: "agent",
    targetId: "agent:critical",
    resourceType: "agent",
    riskLevel: "critical",
    reversible: false,
    blastRadius: "system",
  });

  const result = engine.evaluate(proposal);

  assert(
    result.decision === "deny",
    "Critical risk must produce DENY through Governance.",
  );
}

console.log(
  "DREVAIA OS Mutation Engine v0.7.1 security contract test: PASS",
);
