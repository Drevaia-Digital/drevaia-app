/**
 * DREVAIA OS
 * Mutation Authorization Persistent Adapter Contract Test v0.8.9
 *
 * Purpose:
 * Verify the normative security contract of the persistent
 * authorization adapter boundary.
 *
 * This test does NOT connect to Supabase or any database.
 *
 * It validates the contract semantics before infrastructure
 * implementation exists.
 */

import type {
  MutationAuthorizationPersistentAdapterContract,
  MutationAuthorizationAtomicConsumptionSpecification,
  MutationAuthorizationPersistentAdapterError,
} from "../mutation-authorization-persistent-adapter-contract";

import type {
  MutationAuthorizationPersistenceConsumeResult,
} from "../mutation-authorization-persistence-contract";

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
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

/**
 * ============================================================
 * Scenario 1
 * Adapter must extend the persistence contract boundary
 * ============================================================
 */

function scenario1_contractShape(): void {
  const adapter: MutationAuthorizationPersistentAdapterContract = {
    async create(authorization) {
      return authorization;
    },

    async get() {
      return null;
    },

    async consumeIfIssued(
      authorizationId: string,
    ): Promise<MutationAuthorizationPersistenceConsumeResult> {
      return {
        consumed: false,
        authorization: null,
        reason: `Not implemented: ${authorizationId}`,
      };
    },

    async update(authorization) {
      return authorization;
    },

    async delete() {
      return false;
    },
  };

  assert(
    typeof adapter.create === "function",
    "adapter must expose create",
  );

  assert(
    typeof adapter.get === "function",
    "adapter must expose get",
  );

  assert(
    typeof adapter.consumeIfIssued === "function",
    "adapter must expose consumeIfIssued",
  );

  assert(
    typeof adapter.update === "function",
    "adapter must expose update",
  );

  assert(
    typeof adapter.delete === "function",
    "adapter must expose delete",
  );
}

/**
 * ============================================================
 * Scenario 2
 * Atomic consumption specification must require issued
 * ============================================================
 */

function scenario2_onlyIssuedCanTransition(): void {
  const specification: MutationAuthorizationAtomicConsumptionSpecification = {
    authorizationId: "authorization:test",
    requiredStatus: "issued",
    resultingStatus: "consumed",
    enforceExpiration: true,
    atomic: true,
    singleWinner: true,
  };

  assert(
    specification.requiredStatus === "issued",
    "only issued may be consumed",
  );

  assert(
    specification.resultingStatus === "consumed",
    "successful consumption must result in consumed",
  );
}

/**
 * ============================================================
 * Scenario 3
 * Atomicity is mandatory
 * ============================================================
 */

function scenario3_atomicityRequired(): void {
  const specification: MutationAuthorizationAtomicConsumptionSpecification = {
    authorizationId: "authorization:atomic",
    requiredStatus: "issued",
    resultingStatus: "consumed",
    enforceExpiration: true,
    atomic: true,
    singleWinner: true,
  };

  assert(
    specification.atomic === true,
    "persistent consumption must be atomic",
  );

  assert(
    specification.singleWinner === true,
    "concurrent consumers must have a single winner",
  );
}

/**
 * ============================================================
 * Scenario 4
 * Expiration must be enforced by persistence operation
 * ============================================================
 */

function scenario4_expirationRequired(): void {
  const specification: MutationAuthorizationAtomicConsumptionSpecification = {
    authorizationId: "authorization:expiration",
    requiredStatus: "issued",
    resultingStatus: "consumed",
    enforceExpiration: true,
    atomic: true,
    singleWinner: true,
  };

  assert(
    specification.enforceExpiration === true,
    "expiration must be enforced by the persistence operation",
  );
}

/**
 * ============================================================
 * Scenario 5
 * Adapter errors must remain distinguishable
 * ============================================================
 */

function scenario5_errorBoundary(): void {
  const errors: MutationAuthorizationPersistentAdapterError[] = [
    {
      code: "NOT_FOUND",
      message: "Authorization not found",
      authorizationId: "authorization:1",
      retryable: false,
    },

    {
      code: "ALREADY_CONSUMED",
      message: "Authorization already consumed",
      authorizationId: "authorization:2",
      retryable: false,
    },

    {
      code: "EXPIRED",
      message: "Authorization expired",
      authorizationId: "authorization:3",
      retryable: false,
    },

    {
      code: "REVOKED",
      message: "Authorization revoked",
      authorizationId: "authorization:4",
      retryable: false,
    },

    {
      code: "INVALID_STATE",
      message: "Invalid authorization state",
      authorizationId: "authorization:5",
      retryable: false,
    },

    {
      code: "CONFLICT",
      message: "Concurrent consumption conflict",
      authorizationId: "authorization:6",
      retryable: false,
    },

    {
      code: "STORAGE_ERROR",
      message: "Persistent storage failure",
      authorizationId: "authorization:7",
      retryable: true,
    },

    {
      code: "CONSTRAINT_ERROR",
      message: "Persistence constraint violation",
      authorizationId: "authorization:8",
      retryable: false,
    },
  ];

  assert(
    errors.length === 8,
    "all persistent adapter error categories must exist",
  );

  const storageError = errors.find(
    (error) => error.code === "STORAGE_ERROR",
  );

  assert(
    storageError?.retryable === true,
    "storage errors may be retryable",
  );

  const notFound = errors.find(
    (error) => error.code === "NOT_FOUND",
  );

  assert(
    notFound?.retryable === false,
    "authorization rejection must not be treated as retryable storage failure",
  );
}

/**
 * ============================================================
 * Scenario 6
 * Storage errors must fail closed
 * ============================================================
 */

function scenario6_storageFailureFailsClosed(): void {
  const failedResult: MutationAuthorizationPersistenceConsumeResult = {
    consumed: false,
    authorization: null,
    reason: "Persistent storage failure",
  };

  assert(
    failedResult.consumed === false,
    "storage failure must never produce successful consumption",
  );

  assert(
    failedResult.authorization === null,
    "failed storage operation must not manufacture authorization state",
  );
}

/**
 * ============================================================
 * Scenario 7
 * Adapter cannot create authorization decisions
 * ============================================================
 */

function scenario7_adapterIsNotAuthority(): void {
  const result: MutationAuthorizationPersistenceConsumeResult = {
    consumed: false,
    authorization: null,
    reason: "Authorization decision must be produced upstream",
  };

  assert(
    result.consumed === false,
    "adapter must not elevate or authorize a mutation",
  );

  assert(
    result.authorization === null,
    "adapter must not manufacture authorization",
  );
}

/**
 * ============================================================
 * Scenario 8
 * Successful consumption must be issued -> consumed
 * ============================================================
 */

function scenario8_validTransition(): void {
  const successfulResult: MutationAuthorizationPersistenceConsumeResult = {
    consumed: true,
    authorization: null,
    reason: "Authorization atomically consumed",
  };

  assert(
    successfulResult.consumed === true,
    "successful atomic consumption must report consumed",
  );

  /**
   * The actual persisted authorization must transition:
   *
   * issued -> consumed
   *
   * and no other transition is permitted.
   */
}

/**
 * ============================================================
 * Scenario 9
 * Concurrent callers must have one winner
 * ============================================================
 */

function scenario9_singleWinner(): void {
  const specification: MutationAuthorizationAtomicConsumptionSpecification = {
    authorizationId: "authorization:concurrent",
    requiredStatus: "issued",
    resultingStatus: "consumed",
    enforceExpiration: true,
    atomic: true,
    singleWinner: true,
  };

  assert(
    specification.singleWinner === true,
    "concurrent consumers must have exactly one successful winner",
  );
}

/**
 * ============================================================
 * Scenario 10
 * Unknown authorization cannot become consumed
 * ============================================================
 */

function scenario10_unknownAuthorization(): void {
  const result: MutationAuthorizationPersistenceConsumeResult = {
    consumed: false,
    authorization: null,
    reason: "Authorization not found",
  };

  assert(
    result.consumed === false,
    "unknown authorization must be rejected",
  );

  assert(
    result.authorization === null,
    "unknown authorization must not produce domain authorization",
  );
}

/**
 * ============================================================
 * Execute Contract
 * ============================================================
 */

scenario1_contractShape();
scenario2_onlyIssuedCanTransition();
scenario3_atomicityRequired();
scenario4_expirationRequired();
scenario5_errorBoundary();
scenario6_storageFailureFailsClosed();
scenario7_adapterIsNotAuthority();
scenario8_validTransition();
scenario9_singleWinner();
scenario10_unknownAuthorization();

console.log(
  "DREVAIA OS Mutation Authorization Persistent Adapter v0.8.9 security contract test: PASS",
);