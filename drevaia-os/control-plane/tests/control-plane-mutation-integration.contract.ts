
/**
 * DREVAIA OS
 * Control Plane — Mutation Integration Contract v0.1
 *
 * Purpose:
 * Verify the integration between ControlPlane,
 * MutationEngine, and the central AuditTrail.
 *
 * This contract does NOT execute mutations.
 */

import { ControlPlane } from "../control-plane.ts";

import type {
  MutationProposal,
} from "../mutation/mutation-contract";

function assert(
  condition: boolean,
  message: string,
): asserts condition {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function createProposal(
  overrides: Partial<MutationProposal> = {},
): MutationProposal {
  return {
    proposalId: "mutation:control-plane:test",

    actorId: "agent:architect",
    actorType: "agent",

    action: "agent.update",

    targetType: "agent",
    targetId: "agent:creative-director",

    resourceType: "agent",

    reason: "Control Plane mutation integration test.",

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
 * 1. Mutation evaluation is returned
 * ============================================================
 */

{
  const controlPlane = new ControlPlane();

  const proposal = createProposal({
    proposalId: "mutation:integration:evaluation",
  });

  const result =
    controlPlane.evaluateMutation(proposal);

  assert(
    result.mutation.proposalId === proposal.proposalId,
    "Mutation evaluation must preserve the proposal ID.",
  );

  assert(
    ["allow", "review", "approve", "deny"].includes(
      result.mutation.decision,
    ),
    "Mutation evaluation must return a valid decision.",
  );

  assert(
    typeof result.mutation.requiresHumanApproval === "boolean",
    "Mutation evaluation must preserve the human approval requirement.",
  );

  assert(
    typeof result.mutation.reason === "string",
    "Mutation evaluation must provide a decision reason.",
  );

  assert(
    typeof result.mutation.evaluatedAt === "string",
    "Mutation evaluation must provide its evaluation timestamp.",
  );
}

/**
 * ============================================================
 * 2. Central AuditTrail records the evaluation
 * ============================================================
 */

{
  const controlPlane = new ControlPlane();

  const proposal = createProposal({
    proposalId: "mutation:integration:audit",
  });

  const result =
    controlPlane.evaluateMutation(proposal);

  assert(
    controlPlane.audit.size() === 1,
    "One mutation evaluation must produce one central audit event.",
  );

  const events = controlPlane.audit.all();

  assert(
    events.length === 1,
    "Central AuditTrail must contain the recorded event.",
  );

  assert(
    result.audit.id === events[0].id,
    "Returned audit event must be the event stored centrally.",
  );

  assert(
    result.audit.actorId === proposal.actorId,
    "Audit event must preserve the proposal actor ID.",
  );

  assert(
    result.audit.actorType === proposal.actorType,
    "Audit event must preserve the proposal actor type.",
  );

  assert(
    result.audit.action === proposal.action,
    "Audit event must preserve the proposal action.",
  );

  assert(
    result.audit.resourceType === proposal.resourceType,
    "Audit event must preserve the proposal resource type.",
  );

  assert(
    result.audit.resourceId === proposal.targetId,
    "Audit event must identify the proposal target.",
  );
}

/**
 * ============================================================
 * 3. Audit decision must match MutationEngine decision
 * ============================================================
 */

{
  const controlPlane = new ControlPlane();

  const proposal = createProposal({
    proposalId: "mutation:integration:decision",
  });

  const result =
    controlPlane.evaluateMutation(proposal);

  assert(
    result.audit.decision === result.mutation.decision,
    "Central audit decision must match the original MutationEngine decision.",
  );

  assert(
    result.audit.reason === result.mutation.reason,
    "Central audit reason must match the original MutationEngine reason.",
  );

  assert(
    result.audit.riskLevel ===
      (result.mutation.risk?.level ?? proposal.riskLevel),
    "Central audit risk level must preserve the evaluated risk or proposal risk level.",
  );
}

/**
 * ============================================================
 * 4. Mutation metadata is preserved
 * ============================================================
 */

{
  const controlPlane = new ControlPlane();

  const proposal = createProposal({
    proposalId: "mutation:integration:metadata",

    metadata: {
      source: "integration-contract",
      version: 1,
    },
  });

  const result =
    controlPlane.evaluateMutation(proposal);

  const metadata = result.audit.metadata;

  assert(
    metadata !== undefined,
    "Mutation audit event must contain metadata.",
  );

  assert(
    metadata.proposalId === proposal.proposalId,
    "Audit metadata must preserve the proposal ID.",
  );

  assert(
    metadata.targetType === proposal.targetType,
    "Audit metadata must preserve the target type.",
  );

  assert(
    metadata.requiresHumanApproval ===
      result.mutation.requiresHumanApproval,
    "Audit metadata must preserve the human approval requirement.",
  );

  assert(
    metadata.evaluationType === "mutation",
    "Audit metadata must identify the event as a mutation evaluation.",
  );

  assert(
    metadata.source === "integration-contract",
    "Original proposal metadata must be preserved.",
  );

  assert(
    metadata.version === 1,
    "Original proposal metadata values must be preserved.",
  );
}

/**
 * ============================================================
 * 5. Evaluation does not execute the mutation
 * ============================================================
 */

{
  const controlPlane = new ControlPlane();

  const requestedChange = {
    integrationTest: true,
  };

  const proposal = createProposal({
    proposalId: "mutation:integration:no-execution",
    requestedChange,
  });

  const originalChange = {
    ...proposal.requestedChange,
  };

  controlPlane.evaluateMutation(proposal);

  assert(
    proposal.status === "proposed",
    "Mutation evaluation must not change the proposal status.",
  );

  assert(
    proposal.requestedChange.integrationTest === true,
    "Mutation evaluation must not modify the proposed change.",
  );

  assert(
    Object.keys(proposal.requestedChange).length ===
      Object.keys(originalChange).length,
    "Mutation evaluation must not add or remove proposed change fields.",
  );
}

/**
 * ============================================================
 * 6. AuditTrail instances remain isolated
 * ============================================================
 */

{
  const firstControlPlane = new ControlPlane();
  const secondControlPlane = new ControlPlane();

  const proposal = createProposal({
    proposalId: "mutation:integration:isolation",
  });

  firstControlPlane.evaluateMutation(proposal);

  assert(
    firstControlPlane.audit.size() === 1,
    "First ControlPlane must contain its own audit event.",
  );

  assert(
    secondControlPlane.audit.size() === 0,
    "Second ControlPlane must not receive another instance's audit events.",
  );
}

/**
 * ============================================================
 * Final Result
 * ============================================================
 */

console.log(
  "DREVAIA OS Control Plane mutation integration contract v0.1: PASS",
);
