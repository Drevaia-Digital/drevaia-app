/**
 * DREVAIA OS
 * Mutation Authorization Engine v0.8.6
 * Security Contract Test
 *
 * Purpose:
 * Verify that the Authorization Engine cannot
 * manufacture authorization from an invalid evaluation,
 * invalid integrity binding, modified mutation,
 * or invalid authorization lifecycle state.
 *
 * No mutation is executed.
 */

import {
  MutationAuthorizationEngine,
} from "../mutation-authorization-engine.ts";

import {
  MutationIntegrityEngine,
} from "../mutation-integrity-engine.ts";

import type {
  MutationProposal,
  MutationEvaluationResult,
} from "../mutation-contract.ts";

import type {
  MutationApproval,
  MutationAuthorization,
} from "../mutation-authorization-contract.ts";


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


async function assertThrows(
  operation: () => unknown | Promise<unknown>,
  message: string,
): Promise<void> {
  let threw = false;

  try {
    await operation();
  } catch {
    threw = true;
  }

  assert(threw, message);
}


function createProposal(
  overrides: Partial<MutationProposal> = {},
): MutationProposal {
  return {
    proposalId:
      "mutation:test:authorization",

    actorId:
      "agent:architect",

    actorType:
      "agent",

    action:
      "agent.update",

    targetType:
      "agent",

    targetId:
      "agent:creative-director",

    resourceType:
      "agent",

    reason:
      "Test authorization.",

    requestedChange: {
      test: true,
    },

    riskLevel:
      "low",

    reversible:
      true,

    blastRadius:
      "none",

    status:
      "proposed",

    createdAt:
      "2026-09-15T17:00:00.000Z",

    ...overrides,
  };
}


function createEvaluation(
  proposalId: string,
  overrides: Partial<MutationEvaluationResult> = {},
): MutationEvaluationResult {
  return {
    proposalId,

    decision:
      "approve",

    requiresHumanApproval:
      true,

    reason:
      "Mutation approved for authorization.",

    evaluatedAt:
      "2026-09-15T17:01:00.000Z",

    ...overrides,
  };
}


const integrityEngine =
  new MutationIntegrityEngine();


const humanApproval: MutationApproval = {
  approvalId:
    "approval:test:001",

  approvedBy:
    "human:noa",

  approvedActorType:
    "human",

  approvedAt:
    "2026-09-15T17:02:00.000Z",

  reason:
    "Explicit human approval.",
};


/**
 * ============================================================
 * 1. Valid APPROVE + explicit human approval
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
        "single-execution",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
      expiresAt:
        "2099-09-15T18:03:00.000Z",
    });

  assert(
    authorization.status ===
      "issued",
    "New authorization must have issued status.",
  );

  assert(
    authorization.proposalId ===
      proposal.proposalId,
    "Authorization must remain bound to the proposal.",
  );

  assert(
    authorization.requesterId ===
      proposal.actorId,
    "Requester identity must be preserved.",
  );

  assert(
    authorization.authorizedBy ===
      "human:noa",
    "Approver identity must be preserved.",
  );

  assert(
    authorization.approval.approvalId ===
      humanApproval.approvalId,
    "Approval provenance must be preserved.",
  );

  assert(
    authorization.integrity.fingerprint ===
      integrity.fingerprint,
    "Integrity fingerprint must be preserved.",
  );

  assert(
    authorization.integrity.algorithm ===
      "SHA-256",
    "Authorization must preserve SHA-256 integrity.",
  );
}


/**
 * ============================================================
 * 2. DENY cannot be authorized
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
      {
        decision:
          "deny",

        requiresHumanApproval:
          false,

        reason:
          "Mutation denied.",
      },
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "DENY must never produce an authorization.",
  );
}


/**
 * ============================================================
 * 3. REVIEW cannot be authorized directly
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
      {
        decision:
          "review",

        requiresHumanApproval:
          true,

        reason:
          "Human review required.",
      },
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        approval:
          humanApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "REVIEW must not be converted directly into authorization.",
  );
}


/**
 * ============================================================
 * 4. APPROVE without explicit approval must fail
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "APPROVE requiring human approval must not authorize without an approval artifact.",
  );
}


/**
 * ============================================================
 * 5. Requester cannot self-approve
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal({
      actorId:
        "human:noa",

      actorType:
        "human",
    });

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const selfApproval: MutationApproval = {
    approvalId:
      "approval:self",

    approvedBy:
      "human:noa",

    approvedActorType:
      "human",

    approvedAt:
      "2026-09-15T17:02:00.000Z",
  };

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        approval:
          selfApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "Requester must not self-approve a mutation requiring explicit human approval.",
  );
}


/**
 * ============================================================
 * 6. Agent cannot provide required human approval
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const agentApproval: MutationApproval = {
    approvalId:
      "approval:agent",

    approvedBy:
      "agent:reviewer",

    approvedActorType:
      "agent",

    approvedAt:
      "2026-09-15T17:02:00.000Z",
  };

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        approval:
          agentApproval,
        authorizedBy:
          "agent:reviewer",
        authorizedActorType:
          "agent",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "Agent approval must not satisfy a human approval requirement.",
  );
}


/**
 * ============================================================
 * 7. Mismatched proposal/evaluation must fail
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal({
      proposalId:
        "mutation:test:original",
    });

  const evaluation =
    createEvaluation(
      "mutation:test:different",
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        approval:
          humanApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "Authorization must reject a mismatched proposal and evaluation.",
  );
}


/**
 * ============================================================
 * 8. Empty constraints must fail
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        approval:
          humanApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "Authorization must require at least one constraint.",
  );
}


/**
 * ============================================================
 * 9. Blank constraint must fail
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity,
        approval:
          humanApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
          "   ",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "Authorization must reject blank constraints.",
  );
}


/**
 * ============================================================
 * 10. Altered mutation identity must invalidate
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
    });

  const alteredProposal =
    createProposal({
      proposalId:
        proposal.proposalId,

      targetId:
        "agent:DIFFERENT",
    });

  const validation =
    await engine.validate(
      authorization,
      alteredProposal,
    );

  assert(
    validation.valid === false,
    "Authorization must become invalid when target identity changes.",
  );
}


/**
 * ============================================================
 * 11. Expired authorization must be invalid
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
      ],
      issuedAt:
        "2020-01-01T00:00:00.000Z",
      expiresAt:
        "2020-01-02T00:00:00.000Z",
    });

  const validation =
    await engine.validate(
      authorization,
      proposal,
    );

  assert(
    validation.valid === false,
    "Expired authorization must be invalid.",
  );
}


/**
 * ============================================================
 * 12. Revoked authorization must be invalid
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
    });

  const revokedAuthorization: MutationAuthorization =
    {
      ...authorization,

      status:
        "revoked",
    };

  const validation =
    await engine.validate(
      revokedAuthorization,
      proposal,
    );

  assert(
    validation.valid === false,
    "Revoked authorization must be invalid.",
  );
}


/**
 * ============================================================
 * 13. Valid authorization must validate
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
        "single-execution",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
      expiresAt:
        "2099-09-15T18:03:00.000Z",
    });

  const validation =
    await engine.validate(
      authorization,
      proposal,
    );

  assert(
    validation.valid === true,
    "Valid authorization must pass validation.",
  );

  assert(
    authorization.integrity.fingerprint ===
      integrity.fingerprint,
    "Valid authorization must preserve its integrity fingerprint.",
  );
}


/**
 * ============================================================
 * 14. Tampered fingerprint must be rejected at ISSUE boundary
 * ============================================================
 *
 * The Authorization Engine must not trust a binding simply
 * because its payload appears structurally compatible.
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const tamperedIntegrity = {
    ...integrity,

    fingerprint:
      "0000000000000000000000000000000000000000000000000000000000000000",
  };

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity:
          tamperedIntegrity,
        approval:
          humanApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "Tampered fingerprint must be rejected before authorization issuance.",
  );
}


/**
 * ============================================================
 * 15. Tampered payload must be rejected at ISSUE boundary
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const tamperedIntegrity = {
    ...integrity,

    payload: {
      ...integrity.payload,

      targetId:
        "agent:tampered",
    },
  };

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity:
          tamperedIntegrity,
        approval:
          humanApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "Tampered integrity payload must be rejected before authorization issuance.",
  );
}


/**
 * ============================================================
 * 16. Binding from another proposal must be rejected
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal({
      proposalId:
        "mutation:test:proposal-a",
    });

  const otherProposal =
    createProposal({
      proposalId:
        "mutation:test:proposal-b",
    });

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const otherIntegrity =
    await integrityEngine.createBinding(
      otherProposal,
    );

  await assertThrows(
    () =>
      engine.issue({
        proposal,
        evaluation,
        integrity:
          otherIntegrity,
        approval:
          humanApproval,
        authorizedBy:
          "human:noa",
        authorizedActorType:
          "human",
        constraints: [
          "target-only",
        ],
        issuedAt:
          "2026-09-15T17:03:00.000Z",
      }),
    "A binding generated from another proposal must be rejected.",
  );
}


/**
 * ============================================================
 * 17. Modified proposal must fail cryptographic validation
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
    });

  const modifiedProposal =
    createProposal({
      proposalId:
        proposal.proposalId,

      requestedChange: {
        test:
          "MODIFIED",
      },
    });

  const validation =
    await engine.validate(
      authorization,
      modifiedProposal,
    );

  assert(
    validation.valid === false,
    "Modified proposal must fail cryptographic authorization validation.",
  );
}


/**
 * ============================================================
 * 18. Modified actor identity must fail cryptographic validation
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
    });

  const modifiedProposal =
    createProposal({
      proposalId:
        proposal.proposalId,

      actorId:
        "agent:ATTACKER",
    });

  const validation =
    await engine.validate(
      authorization,
      modifiedProposal,
    );

  assert(
    validation.valid === false,
    "Modified actor identity must fail cryptographic authorization validation.",
  );
}


/**
 * ============================================================
 * 19. Consumed authorization must become invalid
 * ============================================================
 *
 * v0.8.6 introduces the explicit authorization lifecycle:
 *
 * issued -> consumed
 *
 * A consumed authorization must no longer validate.
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
        "single-execution",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
      expiresAt:
        "2099-09-15T18:03:00.000Z",
    });

  const consumed =
    await engine.consume(
      authorization,
      proposal,
    );

  assert(
    consumed.consumed === true,
    "A valid authorization must be consumable.",
  );

  assert(
    consumed.authorization.status ===
      "consumed",
    "Consumed authorization must have consumed status.",
  );

  assert(
    consumed.authorization.authorizationId ===
      authorization.authorizationId,
    "Consumption must preserve authorization identity.",
  );

  const validation =
    await engine.validate(
      consumed.authorization,
      proposal,
    );

  assert(
    validation.valid === false,
    "Consumed authorization must no longer validate.",
  );
}


/**
 * ============================================================
 * 20. Invalid authorization must not be consumed
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
    });

  const revokedAuthorization: MutationAuthorization =
    {
      ...authorization,

      status:
        "revoked",
    };

  const consumed =
    await engine.consume(
      revokedAuthorization,
      proposal,
    );

  assert(
    consumed.consumed === false,
    "Invalid authorization must never be consumed.",
  );

  assert(
    consumed.authorization.status ===
      "revoked",
    "Failed consumption must preserve the invalid authorization state.",
  );
}


/**
 * ============================================================
 * 21. Expired authorization must not be consumed
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
      ],
      issuedAt:
        "2020-01-01T00:00:00.000Z",
      expiresAt:
        "2020-01-02T00:00:00.000Z",
    });

  const consumed =
    await engine.consume(
      authorization,
      proposal,
    );

  assert(
    consumed.consumed === false,
    "Expired authorization must never be consumed.",
  );

  assert(
    consumed.authorization.status ===
      "issued",
    "Failed consumption of an expired authorization must not alter its original state.",
  );
}


/**
 * ============================================================
 * 22. Already consumed authorization must remain invalid
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
        "single-execution",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
      expiresAt:
        "2099-09-15T18:03:00.000Z",
    });

  const consumed =
    await engine.consume(
      authorization,
      proposal,
    );

  assert(
    consumed.consumed === true,
    "Initial consumption must succeed.",
  );

  const secondValidation =
    await engine.validate(
      consumed.authorization,
      proposal,
    );

  assert(
    secondValidation.valid === false,
    "An already consumed authorization must remain invalid.",
  );

  const secondConsume =
    await engine.consume(
      consumed.authorization,
      proposal,
    );

  assert(
    secondConsume.consumed === false,
    "An already consumed authorization must not be consumed again.",
  );

  assert(
    secondConsume.authorization.status ===
      "consumed",
    "Repeated consumption attempt must preserve consumed state.",
  );
}


/**
 * ============================================================
 * 23. Authorization identity must remain stable after consume
 * ============================================================
 */
{
  const engine =
    new MutationAuthorizationEngine();

  const proposal =
    createProposal();

  const evaluation =
    createEvaluation(
      proposal.proposalId,
    );

  const integrity =
    await integrityEngine.createBinding(
      proposal,
    );

  const authorization =
    await engine.issue({
      proposal,
      evaluation,
      integrity,
      approval:
        humanApproval,
      authorizedBy:
        "human:noa",
      authorizedActorType:
        "human",
      constraints: [
        "target-only",
        "single-execution",
      ],
      issuedAt:
        "2026-09-15T17:03:00.000Z",
    });

  const consumed =
    await engine.consume(
      authorization,
      proposal,
    );

  assert(
    consumed.authorization.authorizationId ===
      authorization.authorizationId,
    "Authorization ID must remain stable across lifecycle transition.",
  );

  assert(
    consumed.authorization.proposalId ===
      authorization.proposalId,
    "Proposal binding must remain stable after consumption.",
  );

  assert(
    consumed.authorization.integrity.fingerprint ===
      authorization.integrity.fingerprint,
    "Cryptographic integrity binding must remain stable after consumption.",
  );
}


/**
 * ============================================================
 * Final result
 * ============================================================
 */

console.log(
  "DREVAIA OS Mutation Authorization Engine v0.8.6 security contract test: PASS",
);