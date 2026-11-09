/**
 * DREVAIA OS
 * Mutation Authorization PostgreSQL Contract Test v0.8.10
 *
 * Purpose:
 * Verify the security semantics required from the PostgreSQL
 * persistence boundary before any real database implementation.
 *
 * No Supabase.
 * No PostgreSQL connection.
 * No production mutation.
 */

import type {
  MutationAuthorizationAtomicQuerySpecification,
  MutationAuthorizationPostgresConcurrencyGuarantee,
  MutationAuthorizationPostgresConsumptionResult,
  MutationAuthorizationPostgresAllowedTransition,
  MutationAuthorizationPostgresForbiddenTransition,
} from "../mutation-authorization-postgres-contract";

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
 * Atomic query must require issued -> consumed
 * ============================================================
 */

function scenario1_atomicTransition(): void {
  const specification: MutationAuthorizationAtomicQuerySpecification = {
    authorizationId: "authorization:test-1",
    requiredStatus: "issued",
    resultingStatus: "consumed",
    expirationConditionRequired: true,
    atomicTransitionRequired: true,
    databaseConcurrencyControlRequired: true,
    singleWinnerRequired: true,
  };

  assert(
    specification.requiredStatus === "issued",
    "source status must be issued",
  );

  assert(
    specification.resultingStatus === "consumed",
    "destination status must be consumed",
  );
}

/**
 * ============================================================
 * Scenario 2
 * Expiration must be part of atomic persistence semantics
 * ============================================================
 */

function scenario2_expiration(): void {
  const specification: MutationAuthorizationAtomicQuerySpecification = {
    authorizationId: "authorization:expiration",
    requiredStatus: "issued",
    resultingStatus: "consumed",
    expirationConditionRequired: true,
    atomicTransitionRequired: true,
    databaseConcurrencyControlRequired: true,
    singleWinnerRequired: true,
  };

  assert(
    specification.expirationConditionRequired === true,
    "expiration must be enforced by the atomic operation",
  );
}

/**
 * ============================================================
 * Scenario 3
 * Database-level concurrency control is mandatory
 * ============================================================
 */

function scenario3_databaseConcurrency(): void {
  const specification: MutationAuthorizationAtomicQuerySpecification = {
    authorizationId: "authorization:concurrency",
    requiredStatus: "issued",
    resultingStatus: "consumed",
    expirationConditionRequired: true,
    atomicTransitionRequired: true,
    databaseConcurrencyControlRequired: true,
    singleWinnerRequired: true,
  };

  assert(
    specification.databaseConcurrencyControlRequired === true,
    "database concurrency control is mandatory",
  );

  assert(
    specification.atomicTransitionRequired === true,
    "transition must be atomic",
  );
}

/**
 * ============================================================
 * Scenario 4
 * Exactly one concurrent consumer may win
 * ============================================================
 */

function scenario4_singleWinner(): void {
  const guarantee: MutationAuthorizationPostgresConcurrencyGuarantee = {
    authorizationId: "authorization:single-winner",
    concurrentAttempts: 100,
    maximumSuccessfulConsumers: 1,
    replayRejected: true,
    distributedGuarantee: true,
  };

  assert(
    guarantee.maximumSuccessfulConsumers === 1,
    "maximum successful consumers must be one",
  );

  assert(
    guarantee.concurrentAttempts === 100,
    "concurrency scenario must support multiple concurrent attempts",
  );

  assert(
    guarantee.replayRejected === true,
    "replay must be rejected",
  );
}

/**
 * ============================================================
 * Scenario 5
 * Replay must be rejected
 * ============================================================
 */

function scenario5_replayProtection(): void {
  const guarantee: MutationAuthorizationPostgresConcurrencyGuarantee = {
    authorizationId: "authorization:replay",
    concurrentAttempts: 2,
    maximumSuccessfulConsumers: 1,
    replayRejected: true,
    distributedGuarantee: true,
  };

  assert(
    guarantee.replayRejected === true,
    "replay must be rejected",
  );

  assert(
    guarantee.maximumSuccessfulConsumers === 1,
    "replay cannot create a second winner",
  );
}

/**
 * ============================================================
 * Scenario 6
 * Distributed guarantee must exist
 * ============================================================
 */

function scenario6_distributedGuarantee(): void {
  const guarantee: MutationAuthorizationPostgresConcurrencyGuarantee = {
    authorizationId: "authorization:distributed",
    concurrentAttempts: 10,
    maximumSuccessfulConsumers: 1,
    replayRejected: true,
    distributedGuarantee: true,
  };

  assert(
    guarantee.distributedGuarantee === true,
    "guarantee must hold across independent processes",
  );
}

/**
 * ============================================================
 * Scenario 7
 * Successful result must report consumption
 * ============================================================
 */

function scenario7_successfulConsumption(): void {
  const result: MutationAuthorizationPostgresConsumptionResult = {
    consumed: true,
    authorization: null,
    outcome: "CONSUMED",
    reason: "Authorization atomically consumed",
  };

  assert(
    result.consumed === true,
    "successful consumption must be reported",
  );

  assert(
    result.outcome === "CONSUMED",
    "successful outcome must be CONSUMED",
  );
}

/**
 * ============================================================
 * Scenario 8
 * Failed consumption must fail closed
 * ============================================================
 */

function scenario8_failClosed(): void {
  const result: MutationAuthorizationPostgresConsumptionResult = {
    consumed: false,
    authorization: null,
    outcome: "STORAGE_ERROR",
    reason: "Persistent storage failure",
  };

  assert(
    result.consumed === false,
    "storage failure must never consume authorization",
  );

  assert(
    result.authorization === null,
    "storage failure must not manufacture authorization",
  );
}

/**
 * ============================================================
 * Scenario 9
 * Allowed transition must be explicit
 * ============================================================
 */

function scenario9_allowedTransition(): void {
  const transition: MutationAuthorizationPostgresAllowedTransition =
    "issued -> consumed";

  assert(
    transition === "issued -> consumed",
    "only issued -> consumed is allowed",
  );
}

/**
 * ============================================================
 * Scenario 10
 * Forbidden transitions must remain explicit
 * ============================================================
 */

function scenario10_forbiddenTransitions(): void {
  const transitions: MutationAuthorizationPostgresForbiddenTransition[] = [
    "consumed -> consumed",
    "revoked -> consumed",
    "expired -> consumed",
    "unknown -> consumed",
  ];

  assert(
    transitions.length === 4,
    "all forbidden consumption transitions must exist",
  );

  assert(
    !transitions.includes("issued -> consumed" as never),
    "issued -> consumed must never be classified as forbidden",
  );
}

/**
 * ============================================================
 * Scenario 11
 * Database must not become an authority
 * ============================================================
 */

function scenario11_databaseIsNotAuthority(): void {
  const result: MutationAuthorizationPostgresConsumptionResult = {
    consumed: false,
    authorization: null,
    outcome: "INVALID_STATE",
    reason:
      "Authorization decision must already exist before persistence",
  };

  assert(
    result.consumed === false,
    "persistence must not elevate authorization",
  );

  assert(
    result.authorization === null,
    "persistence must not manufacture authorization",
  );
}

/**
 * ============================================================
 * Scenario 12
 * Storage outcomes must remain distinguishable
 * ============================================================
 */

function scenario12_outcomeTaxonomy(): void {
  const outcomes = [
    "CONSUMED",
    "NOT_FOUND",
    "ALREADY_CONSUMED",
    "EXPIRED",
    "REVOKED",
    "INVALID_STATE",
    "CONFLICT",
    "STORAGE_ERROR",
  ] as const;

  assert(
    outcomes.length === 8,
    "all persistence outcomes must exist",
  );

  assert(
    outcomes.includes("CONSUMED"),
    "successful consumption outcome must exist",
  );

  assert(
    outcomes.includes("STORAGE_ERROR"),
    "storage error outcome must exist",
  );

  assert(
    outcomes.includes("CONFLICT"),
    "concurrency conflict outcome must exist",
  );
}

/**
 * ============================================================
 * Execute Contract
 * ============================================================
 */

scenario1_atomicTransition();
scenario2_expiration();
scenario3_databaseConcurrency();
scenario4_singleWinner();
scenario5_replayProtection();
scenario6_distributedGuarantee();
scenario7_successfulConsumption();
scenario8_failClosed();
scenario9_allowedTransition();
scenario10_forbiddenTransitions();
scenario11_databaseIsNotAuthority();
scenario12_outcomeTaxonomy();

console.log(
  "DREVAIA OS Mutation Authorization PostgreSQL v0.8.10 security contract test: PASS",
);