import { MutationExecutorAuthorizationBridge } from "../mutation-executor-authorization-bridge.ts";
import { MutationIntegrityEngine } from "../mutation-integrity-engine.ts";

import type { MutationAuthorization } from "../mutation-authorization-contract.ts";
import type { MutationProposal } from "../mutation-contract.ts";
import type { MutationExecutionIdentity } from "../mutation-executor-contract.ts";

type TestCase = {
  readonly name: string;
  readonly run: () => Promise<void>;
};

const integrityEngine = new MutationIntegrityEngine();
const bridge = new MutationExecutorAuthorizationBridge(
  integrityEngine,
);

const BASE_EXECUTION_ID = "execution:test:v0.8.17";
const BASE_PROPOSAL_ID = "proposal:test:v0.8.17";
const BASE_ACTOR_ID = "agent:test:v0.8.17";
const BASE_TARGET_ID = "target:test:v0.8.17";
const BASE_ISSUED_AT = "2026-09-17T12:00:00.000Z";

const createProposal = async (): Promise<MutationProposal> => {
  const proposal: MutationProposal = {
    proposalId: BASE_PROPOSAL_ID,
    actorId: BASE_ACTOR_ID,
    actorType: "agent",
    action: "agent.update",
    targetType: "agent",
    targetId: BASE_TARGET_ID,
    resourceType: "agent",
    reason: "Security contract test.",
    requestedChange: {
      description: "Controlled test mutation.",
      version: "v0.8.17",
    },
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
    status: "proposed",
    createdAt: BASE_ISSUED_AT,
  };

  return proposal;
};

const createAuthorization = async (
  proposal: MutationProposal,
): Promise<MutationAuthorization> => {
  const integrity = await integrityEngine.createBinding(
    proposal,
  );

  return {
    authorizationId:
      `authorization:${proposal.proposalId}:${BASE_ISSUED_AT}`,

    proposalId:
      proposal.proposalId,

    requesterId:
      proposal.actorId,

    requesterActorType:
      proposal.actorType,

    authorizedBy:
      "governance:test:v0.8.17",

    authorizedActorType:
      "human",

    approval: {
      approvalId:
        `approval:test:${proposal.proposalId}`,

      approvedBy:
        "human:test:v0.8.17",

      approvedActorType:
        "human",

      approvedAt:
        BASE_ISSUED_AT,

      reason:
        "Explicit test approval.",
    },

    action:
      proposal.action,

    targetType:
      proposal.targetType,

    targetId:
      proposal.targetId,

    resourceType:
      proposal.resourceType,

    integrity,

    issuedAt:
      BASE_ISSUED_AT,

    expiresAt:
  new Date(Date.now() + 60 * 60 * 1000).toISOString(),

    constraints: [
      "test-only",
      "no-production-side-effects",
    ],

    status:
      "issued",
  };
};

const createRequest = async (): Promise<{
  executionId: MutationExecutionIdentity["executionId"];
  authorization: MutationAuthorization;
  proposal: MutationProposal;
}> => {
  const proposal = await createProposal();
  const authorization = await createAuthorization(
    proposal,
  );

  return {
    executionId:
      BASE_EXECUTION_ID,

    authorization,

    proposal,
  };
};

const assert = (
  condition: boolean,
  message: string,
): void => {
  if (!condition) {
    throw new Error(message);
  }
};

const assertDenied = async (
  name: string,
  request: Parameters<typeof bridge.verify>[0],
): Promise<void> => {
  const result = await bridge.verify(request);

  assert(
    result.decision === "deny",
    `${name}: expected DENY, received ${result.decision}.`,
  );
};

const assertAllowed = async (
  name: string,
  request: Parameters<typeof bridge.verify>[0],
): Promise<void> => {
  const result = await bridge.verify(request);

  assert(
    result.decision === "allow",
    `${name}: expected ALLOW, received ${result.decision}.`,
  );
};

const TEST_CASES: TestCase[] = [
  {
    name: "01 missing authorization -> DENY",
    run: async () => {
      const proposal = await createProposal();

      await assertDenied(
        "01 missing authorization",
        {
          executionId: BASE_EXECUTION_ID,
          authorization:
            undefined as unknown as MutationAuthorization,
          proposal,
        },
      );
    },
  },

  {
    name: "02 missing proposal -> DENY",
    run: async () => {
      const authorization =
        await createAuthorization(
          await createProposal(),
        );

      await assertDenied(
        "02 missing proposal",
        {
          executionId: BASE_EXECUTION_ID,
          authorization,
          proposal:
            undefined as unknown as MutationProposal,
        },
      );
    },
  },

  {
    name: "03 missing execution identity -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "03 missing execution identity",
        {
          ...request,
          executionId:
            "" as MutationExecutionIdentity["executionId"],
        },
      );
    },
  },

  {
    name: "04 active authorization -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        status: "active",
      } as MutationAuthorization;

      await assertDenied(
        "04 active authorization",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "05 consumed authorization -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        status: "consumed",
      } as MutationAuthorization;

      await assertDenied(
        "05 consumed authorization",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "06 expired authorization -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        status: "expired",
      } as MutationAuthorization;

      await assertDenied(
        "06 expired authorization",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "07 revoked authorization -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        status: "revoked",
      } as MutationAuthorization;

      await assertDenied(
        "07 revoked authorization",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "08 proposalId mismatch -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "08 proposalId mismatch",
        {
          ...request,
          proposal: {
            ...request.proposal,
            proposalId:
              "proposal:tampered",
          },
        },
      );
    },
  },

  {
    name: "09 requesterId mismatch -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "09 requesterId mismatch",
        {
          ...request,
          authorization: {
            ...request.authorization,
            requesterId:
              "agent:tampered",
          },
        },
      );
    },
  },

  {
    name: "10 requesterActorType mismatch -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "10 requesterActorType mismatch",
        {
          ...request,
          authorization: {
            ...request.authorization,
            requesterActorType:
              "human",
          },
        },
      );
    },
  },

  {
    name: "11 action mismatch -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "11 action mismatch",
        {
          ...request,
          proposal: {
            ...request.proposal,
            action:
              "agent.create",
          },
        },
      );
    },
  },

  {
    name: "12 targetType mismatch -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "12 targetType mismatch",
        {
          ...request,
          proposal: {
            ...request.proposal,
            targetType:
              "tool",
          },
        },
      );
    },
  },

  {
    name: "13 targetId mismatch -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "13 targetId mismatch",
        {
          ...request,
          proposal: {
            ...request.proposal,
            targetId:
              "target:tampered",
          },
        },
      );
    },
  },

  {
    name: "14 resourceType mismatch -> DENY",
    run: async () => {
      const request = await createRequest();

      await assertDenied(
        "14 resourceType mismatch",
        {
          ...request,
          proposal: {
            ...request.proposal,
            resourceType:
              "system",
          },
        },
      );
    },
  },

  {
    name: "15 expired timestamp -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        expiresAt:
          "2026-09-16T12:00:00.000Z",
      };

      await assertDenied(
        "15 expired timestamp",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "16 invalid expiration -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        expiresAt:
          "not-a-date",
      };

      await assertDenied(
        "16 invalid expiration",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "17 integrity fingerprint tampering -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        integrity: {
          ...request.authorization.integrity,
          fingerprint:
            "0000000000000000000000000000000000000000000000000000000000000000",
        },
      };

      await assertDenied(
        "17 integrity fingerprint tampering",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "18 integrity payload tampering -> DENY",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        integrity: {
          ...request.authorization.integrity,
          payload: {
            ...request.authorization.integrity.payload,
            requestedChange: {
              description:
                "TAMPERED",
            },
          },
        },
      };

      await assertDenied(
        "18 integrity payload tampering",
        {
          ...request,
          authorization,
        },
      );
    },
  },

  {
    name: "19 valid authorization -> ALLOW",
    run: async () => {
      const request = await createRequest();

      await assertAllowed(
        "19 valid authorization",
        request,
      );
    },
  },

  {
    name: "20 valid authorization preserves issued status",
    run: async () => {
      const request = await createRequest();

      const result =
        await bridge.verify(request);

      assert(
        result.decision === "allow",
        "20 valid authorization: expected ALLOW.",
      );

      assert(
        result.authorizationStatus === "issued",
        "20 valid authorization: status must remain issued.",
      );
    },
  },

  {
    name: "21 bridge does not consume authorization",
    run: async () => {
      const request = await createRequest();

      await bridge.verify(request);

      assert(
        request.authorization.status === "issued",
        "21 bridge consumption invariant violated.",
      );
    },
  },

  {
    name: "22 bridge does not execute mutation",
    run: async () => {
      const request = await createRequest();

      const result =
        await bridge.verify(request);

      assert(
        result.decision === "allow",
        "22 bridge execution boundary: expected ALLOW verification.",
      );

      assert(
        result.reason.includes("verification"),
        "22 bridge execution boundary: result must describe verification, not execution.",
      );
    },
  },

  {
    name: "23 bridge does not select provider",
    run: async () => {
      const request = await createRequest();

      const result =
        await bridge.verify(request);

      assert(
        result.decision === "allow",
        "23 provider boundary: verification failed.",
      );

      assert(
        !result.reason.toLowerCase().includes("provider"),
        "23 provider boundary: bridge must not select a provider.",
      );
    },
  },

  {
    name: "24 bridge does not select model",
    run: async () => {
      const request = await createRequest();

      const result =
        await bridge.verify(request);

      assert(
        result.decision === "allow",
        "24 model boundary: verification failed.",
      );

      assert(
        !result.reason.toLowerCase().includes("model"),
        "24 model boundary: bridge must not select a model.",
      );
    },
  },

  {
    name: "25 bridge does not modify Authority",
    run: async () => {
      const request = await createRequest();

      const authorizationBefore =
        JSON.stringify(
          request.authorization,
        );

      await bridge.verify(request);

      const authorizationAfter =
        JSON.stringify(
          request.authorization,
        );

      assert(
        authorizationBefore ===
          authorizationAfter,
        "25 Authority boundary: authorization artifact was modified.",
      );
    },
  },

  {
    name: "26 bridge does not modify Governance",
    run: async () => {
      const request = await createRequest();

      const result =
        await bridge.verify(request);

      assert(
        result.decision === "allow",
        "26 Governance boundary: verification failed.",
      );

      assert(
        !result.reason.toLowerCase().includes("governance"),
        "26 Governance boundary: bridge must not perform governance decisions.",
      );
    },
  },

  {
    name: "27 deny is terminal",
    run: async () => {
      const request = await createRequest();

      const authorization = {
        ...request.authorization,
        status: "consumed",
      } as MutationAuthorization;

      const result =
        await bridge.verify({
          ...request,
          authorization,
        });

      assert(
        result.decision === "deny",
        "27 terminal deny: consumed authorization must remain denied.",
      );
    },
  },

  {
    name: "28 bridge allow is not execution success",
    run: async () => {
      const request = await createRequest();

      const result =
        await bridge.verify(request);

      assert(
        result.decision === "allow",
        "28 execution separation: bridge verification should allow valid authorization.",
      );

      assert(
        !("executed" in result),
        "28 execution separation: bridge result must not contain execution status.",
      );

      assert(
        !("operationResult" in result),
        "28 execution separation: bridge result must not contain mutation operation result.",
      );
    },
  },
];

for (const testCase of TEST_CASES) {
  await testCase.run();
}

console.log(
  "DREVAIA OS Mutation Executor Authorization Bridge v0.8.17 implementation security contract test: PASS",
);