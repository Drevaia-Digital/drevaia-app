/**
 * DREVAIA OS
 * Mutation Authorization Consumption Boundary
 * Implementation Security Test v0.8.19
 *
 * This test uses an in-memory fake persistent adapter strictly
 * as a deterministic test double.
 *
 * It does NOT represent the production persistence layer.
 */

import {
  MutationAuthorizationConsumption,
} from "../mutation-authorization-consumption.ts";

import {
  MutationIntegrityEngine,
} from "../mutation-integrity-engine.ts";

import type {
  MutationAuthorization,
} from "../mutation-authorization-contract.ts";

import type {
  MutationAuthorizationPersistenceRecord,
  MutationAuthorizationPersistenceConsumeResult,
} from "../mutation-authorization-persistence-contract.ts";

import type {
  MutationAuthorizationPersistentAdapterContract,
} from "../mutation-authorization-persistent-adapter-contract.ts";

import type {
  MutationExecutorAuthorizationBridgeResult,
} from "../mutation-executor-authorization-bridge-contract.ts";


const assert = (
  condition: boolean,
  message: string,
): void => {
  if (!condition) {
    throw new Error(message);
  }
};


const BASE_PROPOSAL_ID =
  "proposal:test:v0.8.19";

const BASE_AUTHORIZATION_ID =
  "authorization:test:v0.8.19";

const BASE_ACTOR_ID =
  "agent:test:v0.8.19";

const BASE_TARGET_ID =
  "target:test:v0.8.19";

const BASE_EXECUTION_ID =
  "execution:test:v0.8.19";

const BASE_TIMESTAMP =
  "2026-09-17T12:00:00.000Z";


const createProposal = () => ({
  proposalId:
    BASE_PROPOSAL_ID,

  actorId:
    BASE_ACTOR_ID,

  actorType:
    "agent" as const,

  action:
    "agent.update" as const,

  targetType:
    "agent" as const,

  targetId:
    BASE_TARGET_ID,

  resourceType:
    "agent" as const,

  reason:
    "v0.8.19 implementation test.",

  requestedChange: {
    version:
      "v0.8.19",

    description:
      "Controlled test mutation.",
  },

  riskLevel:
    "low" as const,

  reversible:
    true,

  blastRadius:
    "none" as const,

  status:
    "proposed" as const,

  createdAt:
    BASE_TIMESTAMP,
});


const createAuthorization =
  async (
    proposal = createProposal(),
  ): Promise<MutationAuthorization> => {

    const integrityEngine =
      new MutationIntegrityEngine();

    const integrity =
      await integrityEngine.createBinding(
        proposal,
      );

    return {
      authorizationId:
        BASE_AUTHORIZATION_ID,

      proposalId:
        proposal.proposalId,

      requesterId:
        proposal.actorId,

      requesterActorType:
        proposal.actorType,

      authorizedBy:
        "human:test:v0.8.19",

      authorizedActorType:
        "human",

      approval: {
        approvalId:
          "approval:test:v0.8.19",

        approvedBy:
          "human:approver:v0.8.19",

        approvedActorType:
          "human",

        approvedAt:
          BASE_TIMESTAMP,

        reason:
          "Explicit implementation test approval.",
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
        BASE_TIMESTAMP,

      expiresAt:
        new Date(
          Date.now() +
            60 * 60 * 1000,
        ).toISOString(),

      constraints: [
        "test-only",
        "no-production-side-effects",
      ],

      status:
        "issued",
    };
  };


const toPersistenceRecord =
  (
    authorization:
      MutationAuthorization,
  ): MutationAuthorizationPersistenceRecord => ({
    authorizationId:
      authorization.authorizationId,

    proposalId:
      authorization.proposalId,

    requesterId:
      authorization.requesterId,

    requesterActorType:
      authorization.requesterActorType,

    authorizedBy:
      authorization.authorizedBy,

    authorizedActorType:
      authorization.authorizedActorType,

    approval:
      authorization.approval,

    action:
      authorization.action,

    targetType:
      authorization.targetType,

    targetId:
      authorization.targetId,

    resourceType:
      authorization.resourceType,

    integrity:
      authorization.integrity,

    issuedAt:
      authorization.issuedAt,

    expiresAt:
      authorization.expiresAt,

    constraints:
      [...authorization.constraints],

    status:
      authorization.status,
  });


class FakePersistentAdapter
  implements MutationAuthorizationPersistentAdapterContract {

  private readonly records =
    new Map<
      string,
      MutationAuthorizationPersistenceRecord
    >();

  public consumeCalls = 0;

  public createCalls = 0;

  public updateCalls = 0;

  public deleteCalls = 0;

  public getCalls = 0;

  public mode:
    | "success"
    | "reject"
    | "throw" =
    "success";


  async create(
    record:
      MutationAuthorizationPersistenceRecord,
  ): Promise<MutationAuthorizationPersistenceRecord> {

    this.createCalls += 1;

    if (
      this.records.has(
        record.authorizationId,
      )
    ) {
      throw new Error(
        "DUPLICATE_AUTHORIZATION_ID",
      );
    }

    this.records.set(
      record.authorizationId,
      {
        ...record,
        constraints: [
          ...record.constraints,
        ],
      },
    );

    return this.records.get(
      record.authorizationId,
    )!;
  }


  async get(
    authorizationId: string,
  ): Promise<MutationAuthorizationPersistenceRecord | null> {

    this.getCalls += 1;

    return (
      this.records.get(
        authorizationId,
      ) ?? null
    );
  }


  async consumeIfIssued(
    authorizationId: string,
  ): Promise<MutationAuthorizationPersistenceConsumeResult> {

    this.consumeCalls += 1;

    if (
      this.mode === "throw"
    ) {
      throw new Error(
        "STORAGE_FAILURE",
      );
    }

    const record =
      this.records.get(
        authorizationId,
      );

    if (!record) {
      return {
        consumed:
          false,

        authorization:
          null,

        reason:
          "NOT_FOUND",
      };
    }

    if (
      this.mode === "reject"
    ) {
      return {
        consumed:
          false,

        authorization:
          record,

        reason:
          "CONSUMPTION_REJECTED",
      };
    }

    if (
      record.status !==
      "issued"
    ) {
      return {
        consumed:
          false,

        authorization:
          record,

        reason:
          `INVALID_STATE:${record.status}`,
      };
    }

    const consumed: MutationAuthorizationPersistenceRecord = {
      ...record,

      status:
        "consumed",
    };

    this.records.set(
      authorizationId,
      consumed,
    );

    return {
      consumed:
        true,

      authorization:
        consumed,

      reason:
        "CONSUMED",
    };
  }


  async update(
    record:
      MutationAuthorizationPersistenceRecord,
  ): Promise<MutationAuthorizationPersistenceRecord> {

    this.updateCalls += 1;

    if (
      !this.records.has(
        record.authorizationId,
      )
    ) {
      throw new Error(
        "NOT_FOUND",
      );
    }

    this.records.set(
      record.authorizationId,
      {
        ...record,
        constraints: [
          ...record.constraints,
        ],
      },
    );

    return this.records.get(
      record.authorizationId,
    )!;
  }


  async delete(
    authorizationId: string,
  ): Promise<boolean> {

    this.deleteCalls += 1;

    return this.records.delete(
      authorizationId,
    );
  }
}


const createBridgeResult =
  (
    authorization:
      MutationAuthorization,
    executionId:
      string = BASE_EXECUTION_ID,
  ): MutationExecutorAuthorizationBridgeResult => ({
    executionId,

    authorizationId:
      authorization.authorizationId,

    proposalId:
      authorization.proposalId,

    decision:
      "allow",

    reason:
      "Bridge verification passed.",

    authorizationStatus:
      "issued",
  });


const createRequest =
  async (
    adapter:
      FakePersistentAdapter,
  ) => {

    const proposal =
      createProposal();

    const authorization =
      await createAuthorization(
        proposal,
      );

    await adapter.create(
      toPersistenceRecord(
        authorization,
      ),
    );

    return {
      proposal,
      authorization,
      bridgeResult:
        createBridgeResult(
          authorization,
        ),
    };
  };


/**
 * ============================================================
 * 01 — Valid authorization is consumed
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "consumed",
    "01: valid authorization must be consumed.",
  );

  assert(
    result.consumed === true,
    "01: consumed must be true.",
  );

  assert(
    result.authorizationStatus ===
      "consumed",
    "01: resulting status must be consumed.",
  );

  assert(
    adapter.consumeCalls === 1,
    "01: persistent consume must be called exactly once.",
  );
}


/**
 * ============================================================
 * 02 — Missing authorization
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        undefined as unknown as MutationAuthorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "02: missing authorization must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "02: persistence must not be called.",
  );
}


/**
 * ============================================================
 * 03 — Missing bridge result
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        undefined as unknown as MutationExecutorAuthorizationBridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "03: missing bridge result must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "03: persistence must not be called.",
  );
}


/**
 * ============================================================
 * 04 — Bridge DENY is terminal
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const bridgeResult = {
    ...request.bridgeResult,

    decision:
      "deny" as const,
  };

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "04: bridge DENY must be terminal.",
  );

  assert(
    adapter.consumeCalls === 0,
    "04: denied bridge must never reach persistence.",
  );
}


/**
 * ============================================================
 * 05 — Execution identity mismatch
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        "execution:tampered",

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "05: execution identity mismatch must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "05: mismatched execution identity must not reach persistence.",
  );
}


/**
 * ============================================================
 * 06 — Authorization identity mismatch
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const authorization = {
    ...request.authorization,

    authorizationId:
      "authorization:tampered",
  };

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "06: authorization identity mismatch must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "06: authorization mismatch must not reach persistence.",
  );
}


/**
 * ============================================================
 * 07 — Proposal identity mismatch
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const bridgeResult = {
    ...request.bridgeResult,

    proposalId:
      "proposal:tampered",
  };

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "07: proposal identity mismatch must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "07: proposal mismatch must not reach persistence.",
  );
}


/**
 * ============================================================
 * 08 — Active authorization
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const authorization = {
    ...request.authorization,

    status:
      "active" as const,
  };

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "08: active authorization must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "08: active authorization must not reach persistence.",
  );
}


/**
 * ============================================================
 * 09 — Consumed authorization
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const authorization = {
    ...request.authorization,

    status:
      "consumed" as const,
  };

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "09: consumed authorization must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "09: replay must not reach persistence.",
  );
}


/**
 * ============================================================
 * 10 — Revoked authorization
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const authorization = {
    ...request.authorization,

    status:
      "revoked" as const,
  };

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "10: revoked authorization must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "10: revoked authorization must not reach persistence.",
  );
}


/**
 * ============================================================
 * 11 — Expired lifecycle state
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const authorization = {
    ...request.authorization,

    status:
      "expired" as const,
  };

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "11: expired authorization must be rejected.",
  );

  assert(
    adapter.consumeCalls === 0,
    "11: expired authorization must not reach persistence.",
  );
}


/**
 * ============================================================
 * 12 — Persistence rejection
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  adapter.mode =
    "reject";

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "12: persistence rejection must remain rejected.",
  );

  assert(
    result.consumed ===
      false,
    "12: persistence rejection must not report consumed.",
  );
}


/**
 * ============================================================
 * 13 — Persistence failure
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  adapter.mode =
    "throw";

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "rejected",
    "13: persistence failure must fail closed.",
  );

  assert(
    result.consumed ===
      false,
    "13: persistence failure must never report consumed.",
  );
}


/**
 * ============================================================
 * 14 — Successful persistence is the only success
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    result.decision ===
      "consumed",
    "14: only successful persistence may produce consumed.",
  );

  assert(
    result.consumed ===
      true,
    "14: successful persistence must report consumed=true.",
  );
}


/**
 * ============================================================
 * 15 — Persistent state becomes consumed
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  await consumption.consume({
    executionId:
      BASE_EXECUTION_ID,

    authorization:
      request.authorization,

    bridgeResult:
      request.bridgeResult,
  });

  const stored =
    await adapter.get(
      request.authorization.authorizationId,
    );

  assert(
    stored?.status ===
      "consumed",
    "15: persistent authorization must become consumed.",
  );
}


/**
 * ============================================================
 * 16 — Authorization object is not mutated
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const before =
    JSON.stringify(
      request.authorization,
    );

  await consumption.consume({
    executionId:
      BASE_EXECUTION_ID,

    authorization:
      request.authorization,

    bridgeResult:
      request.bridgeResult,
  });

  const after =
    JSON.stringify(
      request.authorization,
    );

  assert(
    before === after,
    "16: input authorization artifact must remain immutable.",
  );
}


/**
 * ============================================================
 * 17 — No create operation
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const createsBefore =
    adapter.createCalls;

  await consumption.consume({
    executionId:
      BASE_EXECUTION_ID,

    authorization:
      request.authorization,

    bridgeResult:
      request.bridgeResult,
  });

  assert(
    adapter.createCalls ===
      createsBefore,
    "17: consumption must not create authorization.",
  );
}


/**
 * ============================================================
 * 18 — No update operation
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const updatesBefore =
    adapter.updateCalls;

  await consumption.consume({
    executionId:
      BASE_EXECUTION_ID,

    authorization:
      request.authorization,

    bridgeResult:
      request.bridgeResult,
  });

  assert(
    adapter.updateCalls ===
      updatesBefore,
    "18: consumption must not use generic update.",
  );
}


/**
 * ============================================================
 * 19 — No delete operation
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const deletesBefore =
    adapter.deleteCalls;

  await consumption.consume({
    executionId:
      BASE_EXECUTION_ID,

    authorization:
      request.authorization,

    bridgeResult:
      request.bridgeResult,
  });

  assert(
    adapter.deleteCalls ===
      deletesBefore,
    "19: consumption must not delete authorization.",
  );
}


/**
 * ============================================================
 * 20 — Correct authorization ID reaches persistence
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  await consumption.consume({
    executionId:
      BASE_EXECUTION_ID,

    authorization:
      request.authorization,

    bridgeResult:
      request.bridgeResult,
  });

  const stored =
    await adapter.get(
      BASE_AUTHORIZATION_ID,
    );

  assert(
    stored?.authorizationId ===
      BASE_AUTHORIZATION_ID,
    "20: authorization identity must be preserved.",
  );
}


/**
 * ============================================================
 * 21 — No external execution result
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    !("operationResult" in result),
    "21: consumption result must not contain mutation execution result.",
  );
}


/**
 * ============================================================
 * 22 — No provider selection
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    !("provider" in result),
    "22: consumption boundary must not select an AI provider.",
  );
}


/**
 * ============================================================
 * 23 — No model selection
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const result =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    !("model" in result),
    "23: consumption boundary must not select an AI model.",
  );
}


/**
 * ============================================================
 * 24 — Replay after successful consumption is rejected
 * ============================================================
 */

{
  const adapter =
    new FakePersistentAdapter();

  const consumption =
    new MutationAuthorizationConsumption(
      adapter,
    );

  const request =
    await createRequest(
      adapter,
    );

  const first =
    await consumption.consume({
      executionId:
        BASE_EXECUTION_ID,

      authorization:
        request.authorization,

      bridgeResult:
        request.bridgeResult,
    });

  assert(
    first.consumed ===
      true,
    "24: first consumption must succeed.",
  );

  const consumedAuthorization = {
    ...request.authorization,

    status:
      "consumed" as const,
  };

  const second =
    await consumption.consume({
      executionId:
        "execution:replay",

      authorization:
        consumedAuthorization,

      bridgeResult: {
        ...request.bridgeResult,

        executionId:
          "execution:replay",

        authorizationStatus:
          "consumed",
      },
    });

  assert(
    second.decision ===
      "rejected",
    "24: replay must be rejected.",
  );
}


/**
 * ============================================================
 * Final
 * ============================================================
 */

console.log(
  "DREVAIA OS Mutation Authorization Consumption Boundary v0.8.19 implementation security contract test: PASS",
);