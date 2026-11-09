/**
 * DREVAIA OS
 * Mutation Authorization PostgreSQL Schema Contract Test v0.8.11
 *
 * Purpose:
 * Validate the structural and security requirements of the
 * persistent mutation authorization schema.
 *
 * This test performs no database operation.
 */

import {
  MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT,
} from "../mutation-authorization-postgres-schema-contract.ts";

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
 * Schema identity
 * ============================================================
 */

function scenario1_schemaIdentity(): void {
  const schema =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT;

  assert(
    schema.identity.tableName === "mutation_authorizations",
    "table name must be mutation_authorizations",
  );

  assert(
    schema.identity.primaryKey === "authorization_id",
    "primary key must be authorization_id",
  );

  assert(
    schema.identity.authorizationIdUnique === true,
    "authorization_id must be unique",
  );
}

/**
 * ============================================================
 * Scenario 2
 * Required columns
 * ============================================================
 */

function scenario2_requiredColumns(): void {
  const columns =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .requiredColumns;

  const required = [
    "authorization_id",
    "proposal_id",
    "requester_id",
    "requester_actor_type",
    "authorized_by",
    "authorized_actor_type",
    "approval",
    "action",
    "target_type",
    "target_id",
    "resource_type",
    "integrity",
    "issued_at",
    "expires_at",
    "constraints",
    "status",
  ] as const;

  assert(
    columns.length === required.length,
    "schema must contain exactly the required domain columns",
  );

  for (const column of required) {
    assert(
      columns.includes(column),
      `required column missing: ${column}`,
    );
  }
}

/**
 * ============================================================
 * Scenario 3
 * Column mapping
 * ============================================================
 */

function scenario3_columnMapping(): void {
  const mapping =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .columnMapping;

  assert(
    mapping.authorization_id === "authorizationId",
    "authorization_id mapping is incorrect",
  );

  assert(
    mapping.proposal_id === "proposalId",
    "proposal_id mapping is incorrect",
  );

  assert(
    mapping.requester_id === "requesterId",
    "requester_id mapping is incorrect",
  );

  assert(
    mapping.authorized_by === "authorizedBy",
    "authorized_by mapping is incorrect",
  );

  assert(
    mapping.target_id === "targetId",
    "target_id mapping is incorrect",
  );

  assert(
    mapping.resource_type === "resourceType",
    "resource_type mapping is incorrect",
  );

  assert(
    mapping.issued_at === "issuedAt",
    "issued_at mapping is incorrect",
  );

  assert(
    mapping.expires_at === "expiresAt",
    "expires_at mapping is incorrect",
  );
}

/**
 * ============================================================
 * Scenario 4
 * Immutable columns
 * ============================================================
 */

function scenario4_immutableColumns(): void {
  const immutable =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .immutableColumns;

  const requiredImmutable = [
    "authorization_id",
    "proposal_id",
    "requester_id",
    "requester_actor_type",
    "authorized_by",
    "authorized_actor_type",
    "approval",
    "action",
    "target_type",
    "target_id",
    "resource_type",
    "integrity",
    "issued_at",
    "expires_at",
    "constraints",
  ] as const;

  for (const column of requiredImmutable) {
    assert(
      immutable.includes(column),
      `immutable column missing: ${column}`,
    );
  }

 }

/**
 * ============================================================
 * Scenario 5
 * Mutable lifecycle field
 * ============================================================
 */

function scenario5_mutableField(): void {
  const mutable =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .mutableColumns;

  assert(
    mutable.length === 1,
    "only one lifecycle field may be mutable",
  );

  assert(
    mutable[0] === "status",
    "status must be the only mutable field",
  );
}

/**
 * ============================================================
 * Scenario 6
 * Status vocabulary
 * ============================================================
 */

function scenario6_statusVocabulary(): void {
  const statuses =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .statusValues;

  const required = [
    "issued",
    "active",
    "consumed",
    "expired",
    "revoked",
  ] as const;

  for (const status of required) {
    assert(
      statuses.includes(status),
      `status missing: ${status}`,
    );
  }

  assert(
    statuses.length === required.length,
    "status vocabulary must remain bounded",
  );
}

/**
 * ============================================================
 * Scenario 7
 * Primary key requirements
 * ============================================================
 */

function scenario7_primaryKey(): void {
  const primaryKey =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .primaryKey;

  assert(
    primaryKey.column === "authorization_id",
    "primary key column is incorrect",
  );

  assert(
    primaryKey.unique === true,
    "primary key must be unique",
  );

  assert(
    primaryKey.nullable === false,
    "primary key cannot be nullable",
  );
}

/**
 * ============================================================
 * Scenario 8
 * Nullability
 * ============================================================
 */

function scenario8_nullability(): void {
  const nullability =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .nullability;

  assert(
    nullability.authorization_id === false,
    "authorization_id must be NOT NULL",
  );

  assert(
    nullability.proposal_id === false,
    "proposal_id must be NOT NULL",
  );

  assert(
    nullability.requester_id === false,
    "requester_id must be NOT NULL",
  );

  assert(
    nullability.approval === false,
    "approval must be NOT NULL",
  );

  assert(
    nullability.integrity === false,
    "integrity must be NOT NULL",
  );

  assert(
    nullability.issued_at === false,
    "issued_at must be NOT NULL",
  );

  assert(
    nullability.constraints === false,
    "constraints must be NOT NULL",
  );

  assert(
    nullability.status === false,
    "status must be NOT NULL",
  );

  assert(
    nullability.expires_at === true,
    "expires_at must remain optional",
  );
}

/**
 * ============================================================
 * Scenario 9
 * Cryptographic integrity
 * ============================================================
 */

function scenario9_integrity(): void {
  const integrity =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .integrity;

  assert(
    integrity.integrityRequired === true,
    "integrity is mandatory",
  );

  assert(
    integrity.algorithm === "SHA-256",
    "integrity algorithm must be SHA-256",
  );

  assert(
    integrity.fingerprintImmutable === true,
    "fingerprint must be immutable",
  );

  assert(
    integrity.payloadImmutable === true,
    "integrity payload must be immutable",
  );
}

/**
 * ============================================================
 * Scenario 10
 * Lifecycle security
 * ============================================================
 */

function scenario10_lifecycle(): void {
  const lifecycle =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .lifecycle;

  assert(
    lifecycle.initialStatus === "issued",
    "initial status must be issued",
  );

  assert(
    lifecycle.consumptionTransition ===
      "issued -> consumed",
    "consumption transition must be issued -> consumed",
  );

  assert(
    lifecycle.identityImmutableDuringConsumption === true,
    "identity must remain immutable during consumption",
  );

  assert(
    lifecycle.integrityImmutableDuringConsumption === true,
    "integrity must remain immutable during consumption",
  );

  assert(
    lifecycle.replayRejected === true,
    "replay must be rejected",
  );

  assert(
    lifecycle.expirationEnforced === true,
    "expiration must be enforced",
  );
}

/**
 * ============================================================
 * Scenario 11
 * Atomic consumption
 * ============================================================
 */

function scenario11_atomicConsumption(): void {
  const atomic =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .atomicConsumption;

  assert(
    atomic.lookupColumn === "authorization_id",
    "atomic lookup must use authorization_id",
  );

  assert(
    atomic.requiredStatus === "issued",
    "atomic operation must require issued status",
  );

  assert(
    atomic.expirationConditionRequired === true,
    "expiration must be checked atomically",
  );

  assert(
    atomic.atomic === true,
    "consumption must be atomic",
  );

  assert(
    atomic.databaseConcurrencyControl === true,
    "database concurrency control is mandatory",
  );

  assert(
    atomic.maximumConcurrentWinners === 1,
    "only one concurrent consumer may win",
  );
}

/**
 * ============================================================
 * Scenario 12
 * Database constraints
 * ============================================================
 */

function scenario12_constraints(): void {
  const constraints =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .constraints;

  assert(
    constraints.uniqueAuthorizationId === true,
    "authorization ID uniqueness is mandatory",
  );

  assert(
    constraints.statusConstrained === true,
    "status must be constrained",
  );

  assert(
    constraints.identityFieldsRequired === true,
    "identity fields are mandatory",
  );

  assert(
    constraints.integrityRequired === true,
    "integrity is mandatory",
  );

  assert(
    constraints.issuedAtRequired === true,
    "issued_at is mandatory",
  );

  assert(
    constraints.constraintsRequired === true,
    "constraints collection is mandatory",
  );
}

/**
 * ============================================================
 * Scenario 13
 * Lossless reconstruction
 * ============================================================
 */

function scenario13_reconstruction(): void {
  const reconstruction =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .reconstruction;

  assert(
    reconstruction.lossless === true,
    "domain reconstruction must be lossless",
  );

  assert(
    reconstruction.storageIsNotAuthority === true,
    "storage must not become an authority",
  );

  assert(
    reconstruction.integrityPreserved === true,
    "integrity must survive persistence",
  );

  assert(
    reconstruction.approvalProvenancePreserved === true,
    "approval provenance must survive persistence",
  );
}

/**
 * ============================================================
 * Scenario 14
 * Status must be the only lifecycle mutation
 * ============================================================
 */

function scenario14_onlyStatusChanges(): void {
  const immutable =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .immutableColumns;

  const mutable =
    MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
      .mutableColumns;

  assert(
    immutable.length + mutable.length ===
      MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT
        .requiredColumns.length - 0,
    "every schema field must belong to immutable or mutable lifecycle classification",
  );

  assert(
    mutable.length === 1 &&
      mutable[0] === "status",
    "status must be the only mutable lifecycle field",
  );
}

/**
 * ============================================================
 * Execute Contract
 * ============================================================
 */

scenario1_schemaIdentity();
scenario2_requiredColumns();
scenario3_columnMapping();
scenario4_immutableColumns();
scenario5_mutableField();
scenario6_statusVocabulary();
scenario7_primaryKey();
scenario8_nullability();
scenario9_integrity();
scenario10_lifecycle();
scenario11_atomicConsumption();
scenario12_constraints();
scenario13_reconstruction();
scenario14_onlyStatusChanges();

console.log(
  "DREVAIA OS Mutation Authorization PostgreSQL Schema v0.8.11 security contract test: PASS",
);