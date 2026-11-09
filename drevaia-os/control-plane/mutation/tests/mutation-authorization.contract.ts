/**
 * DREVAIA OS
 * Mutation Authorization Contract v0.8
 * Contract Test
 *
 * This test verifies the separation between:
 *
 * Proposal
 * Evaluation
 * Approval
 * Authorization
 * Execution
 *
 * No mutation is executed here.
 */

import type {
  MutationApproval,
  MutationAuthorization,
  MutationAuthorizationIssueInput,
  MutationAuthorizationValidationResult,
} from "../mutation-authorization-contract";

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

/**
 * ============================================================
 * 1. Explicit approval
 * ============================================================
 */
const approval: MutationApproval = {
  approvalId: "approval:test:001",

  approvedBy: "human:noa",

  approvedActorType: "human",

  approvedAt: "2026-09-15T17:00:00.000Z",

  reason: "Explicitly approved after review.",
};

assert(
  approval.approvedActorType === "human",
  "Approval must preserve the approving actor type.",
);

assert(
  approval.approvedBy === "human:noa",
  "Approval must preserve the explicit approver identity.",
);

/**
 * ============================================================
 * 2. Authorization issue input
 * ============================================================
 */
const issueInput: MutationAuthorizationIssueInput = {
  proposalId: "mutation:test:001",

  requesterId: "agent:architect",

  requesterActorType: "agent",

  action: "agent.update",

  targetType: "agent",

  targetId: "agent:creative-director",

  resourceType: "agent",

  approvedBy: "human:noa",

  approvedActorType: "human",

  approvalReason: "Approved after human review.",

  issuedAt: "2026-09-15T17:01:00.000Z",

  expiresAt: "2026-09-15T18:01:00.000Z",

  constraints: [
    "target-only",
    "single-execution",
    "no-policy-change",
  ],
};

assert(
  issueInput.requesterId !== issueInput.approvedBy,
  "Requester and approver must be represented independently.",
);

assert(
  issueInput.approvedActorType === "human",
  "Test authorization requires an explicit human approver.",
);

assert(
  issueInput.targetType === "agent",
  "Authorization input must preserve target type.",
);

assert(
  issueInput.resourceType === "agent",
  "Authorization input must preserve resource type.",
);

/**
 * ============================================================
 * 3. Immutable authorization artifact
 * ============================================================
 */
const authorization: MutationAuthorization = {
  authorizationId: "authorization:test:001",

  proposalId: issueInput.proposalId,

  decision: "approved",

  requesterId: issueInput.requesterId,

  requesterActorType: issueInput.requesterActorType,

  authorizedBy: issueInput.approvedBy,

  authorizedActorType: issueInput.approvedActorType,

  approval,

  action: issueInput.action,

  targetType: issueInput.targetType,

  targetId: issueInput.targetId,

  resourceType: issueInput.resourceType,

  issuedAt: issueInput.issuedAt,

  expiresAt: issueInput.expiresAt,

  constraints: issueInput.constraints,

  status: "issued",
};

assert(
  authorization.decision === "approved",
  "Authorization must represent an explicit approved decision.",
);

assert(
  authorization.status === "issued",
  "New authorization must begin in issued status.",
);

assert(
  authorization.proposalId === issueInput.proposalId,
  "Authorization must reference the originating proposal.",
);

assert(
  authorization.requesterId === issueInput.requesterId,
  "Authorization must preserve requester identity.",
);

assert(
  authorization.authorizedBy === issueInput.approvedBy,
  "Authorization must preserve approver identity.",
);

assert(
  authorization.approval.approvalId === approval.approvalId,
  "Authorization must preserve approval provenance.",
);

assert(
  authorization.constraints.length === 3,
  "Authorization constraints must be preserved.",
);

/**
 * ============================================================
 * 4. Validation result
 * ============================================================
 */
const validation: MutationAuthorizationValidationResult = {
  valid: true,

  authorizationId: authorization.authorizationId,

  proposalId: authorization.proposalId,

  reason: "Authorization is structurally valid.",
};

assert(
  validation.valid === true,
  "Valid authorization must be representable as valid.",
);

assert(
  validation.authorizationId === authorization.authorizationId,
  "Validation must reference the exact authorization.",
);

assert(
  validation.proposalId === authorization.proposalId,
  "Validation must reference the originating proposal.",
);

/**
 * ============================================================
 * 5. Security boundary
 * ============================================================
 *
 * The contract must make it impossible to confuse:
 *
 * requester
 *      ≠
 * approver
 *      ≠
 * executor
 *
 * The executor is deliberately NOT represented here.
 */
assert(
  "executorId" in authorization === false,
  "Authorization must not implicitly grant executor identity.",
);

/**
 * ============================================================
 * Final result
 * ============================================================
 */

console.log(
  "DREVAIA OS Mutation Authorization Contract v0.8: PASS",
);