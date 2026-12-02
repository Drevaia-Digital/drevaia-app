/**
 * DREVAIA OS
 * Mutation Server Boundary Contract Test v0.8.21
 *
 * Purpose:
 * Verify the security invariants of the Mutation Server Boundary.
 *
 * This test uses a minimal reference implementation.
 *
 * It does NOT:
 * - connect to Supabase
 * - connect to PostgreSQL
 * - authenticate a real user
 * - execute a real mutation
 * - consume a persistent authorization
 *
 * It verifies the boundary contract only.
 */

import type {
  MutationAuthorization,
} from "../mutation-authorization-contract";

import type {
  MutationProposal,
} from "../mutation-contract";

import type {
  MutationExecutionRequest,
  MutationExecutionResult,
  MutationExecutorContract,
  MutationExecutionVerificationResult,
  MutationOperationHandler,
} from "../mutation-executor-contract";

import type {
  MutationServerBoundaryContract,
  MutationServerBoundaryExecutionResult,
  MutationServerBoundaryRequest,
  MutationServerBoundaryVerificationResult,
} from "../mutation-server-boundary-contract";

import type {
  AuthenticatedPrincipal,
} from "../../../identity/authenticated-principal-contract.ts";

/**
 * ============================================================
 * Test Helpers
 * ============================================================
 */

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(
      `Mutation Server Boundary v0.8.21 contract violation: ${message}`,
    );
  }
}

function expectThrow(
  operation: () => unknown,
  message: string,
): void {
  let thrown = false;

  try {
    operation();
  } catch {
    thrown = true;
  }

  assert(thrown, message);
}

/**
 * ============================================================
 * Fixtures
 * ============================================================
 */

const principal: AuthenticatedPrincipal = {
  principalId: "agent-alpha",
  actorType: "agent",
};

const differentPrincipal: AuthenticatedPrincipal = {
  principalId: "agent-beta",
  actorType: "agent",
};

const differentActorTypePrincipal: AuthenticatedPrincipal = {
  principalId: "agent-alpha",
  actorType: "human",
};

const proposal = {
  proposalId: "proposal-001",

  actorId: "agent-alpha",
  actorType: "agent" as const,

  action: "agent.update" as const,

  targetType: "agent" as const,
  targetId: "agent-target-001",

  resourceType: "agent" as const,

  reason: "Update agent configuration",

  requestedChange: {
    enabled: true,
  },

  riskLevel: "low" as const,

  reversible: true,

  blastRadius: "none" as const,

  status: "approved" as const,

  createdAt: "2026-09-19T23:00:00.000Z",
} satisfies MutationProposal;

const authorization = {
  authorizationId: "authorization-001",

  proposalId: "proposal-001",

  requesterId: "agent-alpha",
  requesterActorType: "agent" as const,

  authorizedBy: "human-admin",

  authorizedActorType: "human" as const,

  approval: {
    approvalId: "approval-001",
    approvedBy: "human-admin",
    approvedActorType: "human" as const,
    approvedAt: "2026-09-19T23:01:00.000Z",
  },

  action: "agent.update" as const,

  targetType: "agent" as const,
  targetId: "agent-target-001",

  resourceType: "agent" as const,

  integrity: {
  algorithm: "SHA-256" as const,
  fingerprint: "test-fingerprint",
  payload: {
    proposalId: "proposal-001",
    actorId: "agent-alpha",
    actorType: "agent",
    action: "agent.update",
    targetType: "agent",
    targetId: "agent-target-001",
    resourceType: "agent",
    reason: "Update agent configuration",
    requestedChange: {
      enabled: true,
    },
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  },
},

  issuedAt: "2026-09-19T23:02:00.000Z",

  expiresAt: "2026-09-20T00:02:00.000Z",

  constraints: [
    "single-use",
  ],

  status: "issued" as const,
} satisfies MutationAuthorization;

/**
 * ============================================================
 * Reference Executor
 * ============================================================
 *
 * This executor does not perform a real mutation.
 *
 * It exists only to prove that the boundary delegates execution
 * rather than implementing mutation behavior itself.
 */

let executorVerifyCalls = 0;
let executorExecuteCalls = 0;

const executionResult: MutationExecutionResult = {
  executionId: "execution-001",
  authorizationId: "authorization-001",
  proposalId: "proposal-001",
  status: "executed",
  decision: "allow",
  success: true,
  reason: "Reference execution completed.",
  authorizationStatus: "consumed",
  operation: {
    success: true,
    output: {
      simulated: true,
    },
  },
  executedAt: "2026-09-19T23:03:00.000Z",
};

const executor: MutationExecutorContract = {
  async verify(
    request: MutationExecutionRequest,
  ): Promise<MutationExecutionVerificationResult> {
    executorVerifyCalls += 1;

    assert(
      request.executionId === "execution-001",
      "executor must receive the original execution identity",
    );

    assert(
      request.authorization.authorizationId ===
        "authorization-001",
      "executor must receive the original authorization",
    );

    assert(
      request.proposal.proposalId === "proposal-001",
      "executor must receive the original proposal",
    );

    return {
      valid: true,
      decision: "allow",
      reason: "Reference executor verification passed.",
    };
  },

  async execute(
    request: MutationExecutionRequest,
    handler: MutationOperationHandler,
  ): Promise<MutationExecutionResult> {
    executorExecuteCalls += 1;

    assert(
      request.executionId === "execution-001",
      "executor execution identity must remain stable",
    );

    assert(
      handler.targetType ===
        request.authorization.targetType,
      "handler target type must match authorization",
    );

    assert(
      handler.resourceType ===
        request.authorization.resourceType,
      "handler resource type must match authorization",
    );

    return executionResult;
  },
};

/**
 * ============================================================
 * Reference Server Boundary
 * ============================================================
 *
 * This is intentionally minimal.
 *
 * It demonstrates the contract semantics:
 *
 * authenticated principal
 *       ↓
 * requester binding
 *       ↓
 * executor delegation
 *
 * It does not perform authentication itself.
 */

class ReferenceMutationServerBoundary
  implements MutationServerBoundaryContract
{
  public async verify(
    request: MutationServerBoundaryRequest,
  ): Promise<MutationServerBoundaryVerificationResult> {
    const executionId = request?.executionId ?? "";
    const authorization = request?.authorization;
    const proposal = request?.proposal;
    const principal = request?.principal;

    if (!executionId.trim()) {
      return {
        executionId,
        authorizationId:
          authorization?.authorizationId ?? "",
        proposalId:
          proposal?.proposalId ?? "",
        decision: "deny",
        reason: "Execution identity is required.",
      };
    }

    if (!principal) {
      return {
        executionId,
        authorizationId:
          authorization?.authorizationId ?? "",
        proposalId:
          proposal?.proposalId ?? "",
        decision: "deny",
        reason: "Authenticated principal is required.",
      };
    }

    if (!principal.principalId.trim()) {
      return {
        executionId,
        authorizationId:
          authorization?.authorizationId ?? "",
        proposalId:
          proposal?.proposalId ?? "",
        decision: "deny",
        reason: "Authenticated principal identity is required.",
      };
    }

    if (!authorization) {
      return {
        executionId,
        authorizationId: "",
        proposalId:
          proposal?.proposalId ?? "",
        decision: "deny",
        reason: "Mutation authorization is required.",
      };
    }

    if (!proposal) {
      return {
        executionId,
        authorizationId:
          authorization.authorizationId,
        proposalId: "",
        decision: "deny",
        reason: "Mutation proposal is required.",
      };
    }

    if (
      principal.principalId !==
      authorization.requesterId
    ) {
      return {
        executionId,
        authorizationId:
          authorization.authorizationId,
        proposalId:
          proposal.proposalId,
        decision: "deny",
        reason:
          "Authenticated principal does not match authorization requester.",
      };
    }

    if (
      principal.actorType !==
      authorization.requesterActorType
    ) {
      return {
        executionId,
        authorizationId:
          authorization.authorizationId,
        proposalId:
          proposal.proposalId,
        decision: "deny",
        reason:
          "Authenticated principal actor type does not match authorization requester actor type.",
      };
    }

    if (
      authorization.proposalId !==
      proposal.proposalId
    ) {
      return {
        executionId,
        authorizationId:
          authorization.authorizationId,
        proposalId:
          proposal.proposalId,
        decision: "deny",
        reason:
          "Authorization is not bound to the supplied proposal.",
      };
    }

    if (
      authorization.action !==
      proposal.action
    ) {
      return {
        executionId,
        authorizationId:
          authorization.authorizationId,
        proposalId:
          proposal.proposalId,
        decision: "deny",
        reason:
          "Authorization action does not match proposal action.",
      };
    }

    if (
      authorization.targetType !==
        proposal.targetType ||
      authorization.targetId !==
        proposal.targetId
    ) {
      return {
        executionId,
        authorizationId:
          authorization.authorizationId,
        proposalId:
          proposal.proposalId,
        decision: "deny",
        reason:
          "Authorization target does not match proposal target.",
      };
    }

    if (
      authorization.resourceType !==
      proposal.resourceType
    ) {
      return {
        executionId,
        authorizationId:
          authorization.authorizationId,
        proposalId:
          proposal.proposalId,
        decision: "deny",
        reason:
          "Authorization resource does not match proposal resource.",
      };
    }

    return {
      executionId,
      authorizationId:
        authorization.authorizationId,
      proposalId:
        proposal.proposalId,
      decision: "allow",
      reason:
        "Authenticated principal is correctly bound to authorization and proposal.",
    };
  }

  public async execute(
    request: MutationServerBoundaryRequest,
    executionRequest: MutationExecutionRequest,
  ): Promise<MutationServerBoundaryExecutionResult> {
    const verification =
      await this.verify(request);

    if (verification.decision !== "allow") {
      return {
        executionId: request.executionId,
        authorizationId:
          request.authorization.authorizationId,
        proposalId:
          request.proposal.proposalId,
        decision: "deny",
        reason: verification.reason,
        execution: null,
      };
    }

   




 if (
  executionRequest.executionId !==
  request.executionId
) {
  return {
    executionId: request.executionId,
    authorizationId:
      request.authorization.authorizationId,
    proposalId:
      request.proposal.proposalId,
    decision: "deny",
    reason:
      "Execution identity substitution detected.",
    execution: null,
  };
}

if (
  executionRequest.authorization.authorizationId !==
  request.authorization.authorizationId
) {
  return {
    executionId: request.executionId,
    authorizationId:
      request.authorization.authorizationId,
    proposalId:
      request.proposal.proposalId,
    decision: "deny",
    reason:
      "Authorization substitution detected.",
    execution: null,
  };
}

if (
  executionRequest.proposal.proposalId !==
  request.proposal.proposalId
) {
  return {
    executionId: request.executionId,
    authorizationId:
      request.authorization.authorizationId,
    proposalId:
      request.proposal.proposalId,
    decision: "deny",
    reason:
      "Proposal substitution detected.",
    execution: null,
  };
}

    const executorVerification =
      await executor.verify(executionRequest);

    if (
      executorVerification.decision !==
      "allow"
    ) {
      return {
        executionId: request.executionId,
        authorizationId:
          request.authorization.authorizationId,
        proposalId:
          request.proposal.proposalId,
        decision: "deny",
        reason: executorVerification.reason,
        execution: null,
      };
    }

    const handler: MutationOperationHandler = {
      targetType: request.authorization.targetType,
      resourceType:
        request.authorization.resourceType,

      async execute() {
        return {
          success: true,
          output: {
            simulated: true,
          },
        };
      },
    };

    const execution =
      await executor.execute(
        executionRequest,
        handler,
      );

    return {
      executionId: request.executionId,
      authorizationId:
        request.authorization.authorizationId,
      proposalId:
        request.proposal.proposalId,
      decision: execution.success
        ? "allow"
        : "deny",
      reason: execution.reason,
      execution,
    };
  }
}

/**
 * ============================================================
 * Contract Tests
 * ============================================================
 */

async function runContractTests(): Promise<void> {
  const boundary =
    new ReferenceMutationServerBoundary();

  /**
   * 1. Valid request must be accepted.
   */

  const validRequest: MutationServerBoundaryRequest = {
    executionId: "execution-001",
    principal,
    authorization,
    proposal,
  };

  const validVerification =
    await boundary.verify(validRequest);

  assert(
    validVerification.decision === "allow",
    "valid authenticated principal must be allowed",
  );

  /**
   * 2. Missing principal must deny.
   */

  const missingPrincipal =
    await boundary.verify({
      ...validRequest,
      principal:
        undefined as unknown as AuthenticatedPrincipal,
    });

  assert(
    missingPrincipal.decision === "deny",
    "missing principal must deny",
  );

  /**
   * 3. Blank principal identity must deny.
   */

  const blankPrincipal =
    await boundary.verify({
      ...validRequest,
      principal: {
        principalId: "   ",
        actorType: "agent",
      },
    });

  assert(
    blankPrincipal.decision === "deny",
    "blank principal identity must deny",
  );

  /**
   * 4. Principal identity substitution must deny.
   */

  const substitutedIdentity =
    await boundary.verify({
      ...validRequest,
      principal: differentPrincipal,
    });

  assert(
    substitutedIdentity.decision === "deny",
    "principal identity substitution must deny",
  );

  /**
   * 5. Principal actor-type substitution must deny.
   */

  const substitutedActorType =
    await boundary.verify({
      ...validRequest,
      principal:
        differentActorTypePrincipal,
    });

  assert(
    substitutedActorType.decision === "deny",
    "principal actor-type substitution must deny",
  );

  /**
   * 6. Missing authorization must deny.
   */

  const missingAuthorization =
    await boundary.verify({
      ...validRequest,
      authorization:
        undefined as unknown as MutationAuthorization,
    });

  assert(
    missingAuthorization.decision ===
      "deny",
    "missing authorization must deny",
  );

  /**
   * 7. Missing proposal must deny.
   */

  const missingProposal =
    await boundary.verify({
      ...validRequest,
      proposal:
        undefined as unknown as MutationProposal,
    });

  assert(
    missingProposal.decision ===
      "deny",
    "missing proposal must deny",
  );

  /**
   * 8. Missing execution identity must deny.
   */

  const missingExecutionId =
    await boundary.verify({
      ...validRequest,
      executionId: "   ",
    });

  assert(
    missingExecutionId.decision ===
      "deny",
    "missing execution identity must deny",
  );

  /**
   * 9. Authorization/proposal mismatch must deny.
   */

  const mismatchedProposal =
    await boundary.verify({
      ...validRequest,
      proposal: {
        ...proposal,
        proposalId: "proposal-002",
      },
    });

  assert(
    mismatchedProposal.decision ===
      "deny",
    "authorization/proposal mismatch must deny",
  );

  /**
   * 10. Action substitution must deny.
   */

  const substitutedAction =
    await boundary.verify({
      ...validRequest,
      proposal: {
        ...proposal,
        action: "agent.create",
      },
    });

  assert(
    substitutedAction.decision ===
      "deny",
    "action substitution must deny",
  );

  /**
   * 11. Target substitution must deny.
   */

  const substitutedTarget =
    await boundary.verify({
      ...validRequest,
      proposal: {
        ...proposal,
        targetId: "agent-target-002",
      },
    });

  assert(
    substitutedTarget.decision ===
      "deny",
    "target substitution must deny",
  );

  /**
   * 12. Resource substitution must deny.
   */

  const substitutedResource =
    await boundary.verify({
      ...validRequest,
      proposal: {
        ...proposal,
        resourceType: "system",
      },
    });

  assert(
    substitutedResource.decision ===
      "deny",
    "resource substitution must deny",
  );

  /**
   * 13. Executor must receive the exact execution identity.
   */

  const executionRequest: MutationExecutionRequest = {
    executionId: "execution-001",
    authorization,
    proposal,
  };

  const result =
    await boundary.execute(
      validRequest,
      executionRequest,
    );

  assert(
    result.decision === "allow",
    "valid request must delegate successfully",
  );

  assert(
    result.execution !== null,
    "successful delegation must return executor result",
  );

  assert(
    result.execution?.executionId ===
      "execution-001",
    "execution identity must be preserved",
  );

  assert(
    result.execution?.authorizationId ===
      "authorization-001",
    "authorization identity must be preserved",
  );

  assert(
    result.execution?.proposalId ===
      "proposal-001",
    "proposal identity must be preserved",
  );

  /**
   * 14. Executor verification must have occurred.
   */

  assert(
    executorVerifyCalls === 1,
    "server boundary must delegate verification to the executor",
  );

  /**
   * 15. Executor execution must have occurred.
   */

  assert(
    executorExecuteCalls === 1,
    "server boundary must delegate execution to the executor",
  );

  /**
   * 16. Invalid principal must never reach executor.
   */

  const callsBeforeInvalidExecution =
    executorExecuteCalls;

  const invalidExecution =
    await boundary.execute(
      {
        ...validRequest,
        principal: differentPrincipal,
      },
      executionRequest,
    );

  assert(
    invalidExecution.decision ===
      "deny",
    "invalid principal execution must deny",
  );

  assert(
    invalidExecution.execution === null,
    "invalid principal must not produce execution",
  );

  assert(
    executorExecuteCalls ===
      callsBeforeInvalidExecution,
    "invalid principal must not reach mutation executor",
  );

  /**
 * 17. Execution identity substitution must deny.
 *
 * The boundary must never silently accept a different
 * execution identity.
 *
 * The expected security behavior is DENY, not exception-based
 * control flow.
 */

const substitutedExecutionIdentityResult =
  await boundary.execute(
    validRequest,
    {
      ...executionRequest,
      executionId: "execution-attacker",
    },
  );

assert(
  substitutedExecutionIdentityResult.decision ===
    "deny",
  "execution identity substitution must deny",
);

assert(
  substitutedExecutionIdentityResult.execution ===
    null,
  "execution identity substitution must not produce execution",
);

/**
 * 18. Authorization substitution must deny.
 */

const substitutedAuthorization = {
  ...authorization,
  authorizationId: "authorization-attacker",
};

const substitutedAuthorizationResult =
  await boundary.execute(
    validRequest,
    {
      ...executionRequest,
      authorization:
        substitutedAuthorization,
    },
  );

assert(
  substitutedAuthorizationResult.decision ===
    "deny",
  "authorization substitution must deny",
);

assert(
  substitutedAuthorizationResult.execution ===
    null,
  "authorization substitution must not produce execution",
);

/**
 * 19. Proposal substitution must deny.
 */

const substitutedProposalResult =
  await boundary.execute(
    validRequest,
    {
      ...executionRequest,
      proposal: {
        ...proposal,
        proposalId:
          "proposal-attacker",
      },
    },
  );

assert(
  substitutedProposalResult.decision ===
    "deny",
  "proposal substitution must deny",
);

assert(
  substitutedProposalResult.execution ===
    null,
  "proposal substitution must not produce execution",
);  

  /**
   * 20. Boundary must not expose authority capability.
   *
   * The reference boundary has no AuthorityEngine,
   * GovernanceEngine, or MutationEngine dependency.
   *
   * This is verified structurally by the imports and the
   * implementation above.
   */

  assert(
    !("authorize" in boundary),
    "server boundary must not expose an authority method",
  );

  assert(
    !("approve" in boundary),
    "server boundary must not expose an approval method",
  );

  assert(
    !("consume" in boundary),
    "server boundary must not expose a consumption method",
  );

  /**
   * Final contract result.
   */

  console.log(
    "Mutation Server Boundary v0.8.21 contract: PASS",
  );
}

await runContractTests();
