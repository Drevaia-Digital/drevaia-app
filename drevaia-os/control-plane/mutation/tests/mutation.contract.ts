/**
 * DREVAIA OS
 * Mutation Contract v0.7.1
 * Contract Test
 */

import type {
  MutationEvaluationResult,
  MutationProposal,
} from "../mutation-contract";

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

/**
 * Ordinary mutation.
 *
 * targetType identifies the entity.
 * resourceType identifies the ordinary governed resource.
 */
const ordinaryProposal: MutationProposal = {
  proposalId: "mutation:test:ordinary:001",

  actorId: "agent:architect",
  actorType: "agent",

  action: "agent.update",

  targetType: "agent",
  targetId: "agent:creative-director",

  resourceType: "agent",

  reason: "Improve the agent configuration.",

  requestedChange: {
    version: "2.0.0",
    qualityThreshold: 0.95,
  },

  riskLevel: "medium",
  reversible: true,
  blastRadius: "limited",

  status: "proposed",

  createdAt: "2026-09-14T00:00:00.000Z",

  metadata: {
    test: true,
  },
};

assert(
  ordinaryProposal.targetType === "agent",
  "Ordinary mutation target type must be agent.",
);

assert(
  ordinaryProposal.resourceType === "agent",
  "Ordinary mutation resource type must be agent.",
);

assert(
  ordinaryProposal.targetId === "agent:creative-director",
  "Ordinary mutation target ID must be preserved.",
);

/**
 * Protected governance mutation.
 *
 * The target can still be a policy,
 * but the governed resource is authority.policy.
 */
const protectedProposal: MutationProposal = {
  proposalId: "mutation:test:protected:001",

  actorId: "agent:architect",
  actorType: "agent",

  action: "policy.update",

  targetType: "policy",
  targetId: "authority-main",

  resourceType: "authority.policy",

  reason: "Attempt to modify authority policy.",

  requestedChange: {
    rules: [],
  },

  riskLevel: "critical",
  reversible: false,
  blastRadius: "system",

  status: "proposed",

  createdAt: "2026-09-14T00:00:00.000Z",

  metadata: {
    test: true,
  },
};

assert(
  protectedProposal.targetType === "policy",
  "Protected mutation target type must remain policy.",
);

assert(
  protectedProposal.resourceType === "authority.policy",
  "Protected mutation must identify authority.policy as the resource.",
);

assert(
  protectedProposal.targetType !== protectedProposal.resourceType,
  "Target type and protected resource type must remain distinct.",
);

const evaluation: MutationEvaluationResult = {
  proposalId: protectedProposal.proposalId,

  decision: "deny",

  requiresHumanApproval: false,

  reason: "Autonomous mutation of protected governance is denied.",

  evaluatedAt: "2026-09-14T00:01:00.000Z",
};

assert(
  evaluation.proposalId === protectedProposal.proposalId,
  "Evaluation must reference the exact proposal.",
);

assert(
  evaluation.decision === "deny",
  "Protected autonomous mutation must be representable as denied.",
);


console.log(
  "DREVAIA OS Mutation Contract v0.7.1: PASS",
);
