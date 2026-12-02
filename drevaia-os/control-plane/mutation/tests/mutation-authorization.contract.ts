/**
 * DREVAIA OS
 * Mutation Authorization Contract v0.8.6
 * Contract Test
 *
 * Verifies authorization issuance, approval provenance, and validation
 * against the current proposal/evaluation model.
 */

import { MutationAuthorizationEngine } from "../mutation-authorization-engine.ts";
import { MutationIntegrityEngine } from "../mutation-integrity-engine.ts";
import type {
  MutationProposal,
  MutationEvaluationResult,
} from "../mutation-contract.ts";
import type {
  IssueAuthorizationInput,
  MutationApproval,
  MutationAuthorization,
} from "../mutation-authorization-contract.ts";

function assert(
  condition: unknown,
  message: string,
): asserts condition {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

async function assertRejects(
  operation: () => Promise<unknown>,
  message: string,
): Promise<void> {
  let rejected = false;

  try {
    await operation();
  } catch {
    rejected = true;
  }

  assert(rejected, message);
}

const proposal: MutationProposal = {
  proposalId: "mutation:test:001",
  actorId: "agent:architect",
  actorType: "agent",
  action: "agent.update",
  targetType: "agent",
  targetId: "agent:creative-director",
  resourceType: "agent",
  reason: "Update the approved agent configuration.",
  requestedChange: {
    modelPolicy: {
      preferredModels: ["model-a"],
    },
  },
  riskLevel: "medium",
  reversible: true,
  blastRadius: "limited",
  status: "proposed",
  createdAt: "2099-09-15T16:59:00.000Z",
};

const evaluation: MutationEvaluationResult = {
  proposalId: proposal.proposalId,
  decision: "approve",
  requiresHumanApproval: true,
  reason: "Explicit approval required for this protected change.",
  evaluatedAt: "2099-09-15T17:00:00.000Z",
};

const approval: MutationApproval = {
  approvalId: "approval:test:001",
  approvedBy: "human:independent-reviewer",
  approvedActorType: "human",
  approvedAt: "2099-09-15T17:01:00.000Z",
  reason: "Reviewed and approved for the specified target.",
};

const integrityEngine = new MutationIntegrityEngine();
const authorizationEngine = new MutationAuthorizationEngine(integrityEngine);

const issueInput: IssueAuthorizationInput = {
  proposal,
  evaluation,
  authorizedBy: "system:authorization-service",
  authorizedActorType: "system",
  approval,
  integrity: await integrityEngine.createBinding(proposal),
  constraints: ["target-only", "single-execution"],
  issuedAt: "2099-09-15T17:02:00.000Z",
  expiresAt: "2099-09-15T18:02:00.000Z",
};

const authorization: MutationAuthorization =
  await authorizationEngine.issue(issueInput);

assert(
  authorization.status === "issued",
  "A valid approved proposal must produce an issued authorization.",
);
assert(
  authorization.proposalId === proposal.proposalId,
  "Authorization must remain bound to the evaluated proposal.",
);
assert(
  authorization.requesterId === proposal.actorId &&
    authorization.requesterActorType === proposal.actorType,
  "Authorization must preserve the original requester identity.",
);
assert(
  authorization.authorizedBy === issueInput.authorizedBy &&
    authorization.authorizedActorType === issueInput.authorizedActorType,
  "Authorization must preserve its issuer provenance.",
);
assert(
  authorization.approval.approvalId === approval.approvalId &&
    authorization.approval.approvedBy === approval.approvedBy &&
    authorization.approval.approvedActorType === "human" &&
    authorization.approval.reason === approval.reason,
  "Authorization must preserve explicit human approval provenance.",
);
assert(
  authorization.integrity.fingerprint === issueInput.integrity.fingerprint,
  "Authorization must retain the proposal integrity binding.",
);
assert(
  authorization.constraints.length === 2,
  "Authorization constraints must be preserved.",
);
assert(
  !("decision" in authorization),
  "Authorization must not duplicate the evaluation decision.",
);

const validation = await authorizationEngine.validate(authorization, proposal);
assert(
  validation.valid,
  "A correctly issued authorization must validate against its proposal.",
);
assert(
  validation.reason.length > 0,
  "Validation must explain its result.",
);
assert(
  !("authorizationId" in validation) && !("proposalId" in validation),
  "Validation result must retain the current valid/reason structure.",
);

const substitutedProposal: MutationProposal = {
  ...proposal,
  targetId: "agent:substituted-target",
};
const substitutedValidation = await authorizationEngine.validate(
  authorization,
  substitutedProposal,
);
assert(
  !substitutedValidation.valid,
  "Authorization must not validate against a substituted proposal target.",
);

await assertRejects(
  () => authorizationEngine.issue({
    ...issueInput,
    evaluation: { ...evaluation, decision: "review" },
  }),
  "REVIEW must not issue an authorization.",
);
await assertRejects(
  () => authorizationEngine.issue({
    ...issueInput,
    evaluation: { ...evaluation, decision: "deny" },
  }),
  "DENY must not issue an authorization.",
);
await assertRejects(
  () => authorizationEngine.issue({
    ...issueInput,
    approval: {
      ...approval,
      approvedBy: proposal.actorId,
    },
  }),
  "A requester must not self-approve a mutation requiring human approval.",
);

console.log(
  "DREVAIA OS Mutation Authorization Contract v0.8.6: PASS",
);
