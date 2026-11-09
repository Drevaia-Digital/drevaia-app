/**
 * DREVAIA OS
 * Mutation Authorization PostgreSQL Schema Contract v0.8.11
 *
 * Purpose:
 * Define the structural and security requirements for the
 * persistent PostgreSQL representation of a mutation authorization.
 *
 * This contract is provider agnostic at the domain boundary.
 *
 * It does NOT:
 * - connect to PostgreSQL
 * - connect to Supabase
 * - execute SQL
 * - create migrations
 * - make authorization decisions
 *
 * It defines what the future persistence schema MUST preserve.
 */

import type {
  MutationAuthorizationPersistenceRecord,
} from "./mutation-authorization-persistence-contract";

/**
 * ============================================================
 * Schema Identity
 * ============================================================
 */

export interface MutationAuthorizationPostgresSchemaIdentity {

  /**
   * Logical table name.
   */
  readonly tableName: "mutation_authorizations";

  /**
   * Primary identity column.
   */
  readonly primaryKey: "authorization_id";

  /**
   * Authorization identity must be unique.
   */
  readonly authorizationIdUnique: true;
}

/**
 * ============================================================
 * Required Columns
 * ============================================================
 *
 * Every property required to reconstruct the domain
 * authorization must have a persistent representation.
 */

export type MutationAuthorizationPostgresRequiredColumn =
  | "authorization_id"
  | "proposal_id"
  | "requester_id"
  | "requester_actor_type"
  | "authorized_by"
  | "authorized_actor_type"
  | "approval"
  | "action"
  | "target_type"
  | "target_id"
  | "resource_type"
  | "integrity"
  | "issued_at"
  | "expires_at"
  | "constraints"
  | "status";

/**
 * ============================================================
 * Column Mapping
 * ============================================================
 */

export interface MutationAuthorizationPostgresColumnMapping {

  readonly authorization_id: "authorizationId";

  readonly proposal_id: "proposalId";

  readonly requester_id: "requesterId";

  readonly requester_actor_type: "requesterActorType";

  readonly authorized_by: "authorizedBy";

  readonly authorized_actor_type: "authorizedActorType";

  readonly approval: "approval";

  readonly action: "action";

  readonly target_type: "targetType";

  readonly target_id: "targetId";

  readonly resource_type: "resourceType";

  readonly integrity: "integrity";

  readonly issued_at: "issuedAt";

  readonly expires_at: "expiresAt";

  readonly constraints: "constraints";

  readonly status: "status";
}

/**
 * ============================================================
 * Immutable Fields
 * ============================================================
 *
 * These values identify and describe the authorization.
 *
 * They MUST NOT change during atomic consumption.
 */

export type MutationAuthorizationPostgresImmutableColumn =
  | "authorization_id"
  | "proposal_id"
  | "requester_id"
  | "requester_actor_type"
  | "authorized_by"
  | "authorized_actor_type"
  | "approval"
  | "action"
  | "target_type"
  | "target_id"
  | "resource_type"
  | "integrity"
  | "issued_at"
  | "expires_at"
  | "constraints";

/**
 * ============================================================
 * Mutable Lifecycle Field
 * ============================================================
 */

export type MutationAuthorizationPostgresMutableColumn =
  "status";

/**
 * ============================================================
 * Allowed Status Values
 * ============================================================
 */

export type MutationAuthorizationPostgresStatus =
  | "issued"
  | "active"
  | "consumed"
  | "expired"
  | "revoked";

/**
 * ============================================================
 * Allowed Consumption Transition
 * ============================================================
 */

export type MutationAuthorizationPostgresConsumptionTransition =
  "issued -> consumed";

/**
 * ============================================================
 * Forbidden Consumption Transitions
 * ============================================================
 */

export type MutationAuthorizationPostgresForbiddenConsumptionTransition =
  | "active -> consumed"
  | "consumed -> consumed"
  | "expired -> consumed"
  | "revoked -> consumed"
  | "unknown -> consumed";

/**
 * ============================================================
 * Primary Key Requirement
 * ============================================================
 */

export interface MutationAuthorizationPostgresPrimaryKeyRequirement {

  readonly column: "authorization_id";

  readonly unique: true;

  readonly nullable: false;
}

/**
 * ============================================================
 * Nullability Requirements
 * ============================================================
 */

export interface MutationAuthorizationPostgresNullabilityRequirements {

  readonly authorization_id: false;

  readonly proposal_id: false;

  readonly requester_id: false;

  readonly requester_actor_type: false;

  readonly authorized_by: false;

  readonly authorized_actor_type: false;

  readonly approval: false;

  readonly action: false;

  readonly target_type: false;

  readonly target_id: false;

  readonly resource_type: false;

  readonly integrity: false;

  readonly issued_at: false;

  /**
   * Expiration is optional.
   */
  readonly expires_at: true;

  readonly constraints: false;

  readonly status: false;
}

/**
 * ============================================================
 * Integrity Requirements
 * ============================================================
 */

export interface MutationAuthorizationPostgresIntegrityRequirements {

  /**
   * Cryptographic binding must be persisted.
   */
  readonly integrityRequired: true;

  /**
   * SHA-256 is the current domain algorithm.
   */
  readonly algorithm: "SHA-256";

  /**
   * Fingerprint must be preserved exactly.
   */
  readonly fingerprintImmutable: true;

  /**
   * Canonical integrity payload must be preserved.
   */
  readonly payloadImmutable: true;
}

/**
 * ============================================================
 * Lifecycle Requirements
 * ============================================================
 */

export interface MutationAuthorizationPostgresLifecycleRequirements {

  /**
   * Newly issued authorization begins in issued state.
   */
  readonly initialStatus: "issued";

  /**
   * Consumption may only transition issued -> consumed.
   */
  readonly consumptionTransition:
    "issued -> consumed";

  /**
   * Consumption must never mutate identity or integrity data.
   */
  readonly identityImmutableDuringConsumption: true;

  readonly integrityImmutableDuringConsumption: true;

  /**
   * Replay must be rejected.
   */
  readonly replayRejected: true;

  /**
   * Expiration must prevent consumption.
   */
  readonly expirationEnforced: true;
}

/**
 * ============================================================
 * Atomic Consumption Requirements
 * ============================================================
 */

export interface MutationAuthorizationPostgresAtomicConsumptionRequirements {

  /**
   * Authorization identifier is the lookup key.
   */
  readonly lookupColumn: "authorization_id";

  /**
   * Source status must be checked inside the atomic operation.
   */
  readonly requiredStatus: "issued";

  /**
   * Expiration must be checked inside the atomic operation.
   */
  readonly expirationConditionRequired: true;

  /**
   * Status transition must happen atomically.
   */
  readonly atomic: true;

  /**
   * Database-level concurrency control is required.
   */
  readonly databaseConcurrencyControl: true;

  /**
   * Exactly one concurrent caller can win.
   */
  readonly maximumConcurrentWinners: 1;
}

/**
 * ============================================================
 * Constraint Requirements
 * ============================================================
 */

export interface MutationAuthorizationPostgresConstraintRequirements {

  /**
   * authorization_id must be unique.
   */
  readonly uniqueAuthorizationId: true;

  /**
   * status must use the defined lifecycle vocabulary.
   */
  readonly statusConstrained: true;

  /**
   * requester and authorization identities cannot be null.
   */
  readonly identityFieldsRequired: true;

  /**
   * cryptographic integrity cannot be null.
   */
  readonly integrityRequired: true;

  /**
   * issued_at cannot be null.
   */
  readonly issuedAtRequired: true;

  /**
   * constraints collection cannot be null.
   */
  readonly constraintsRequired: true;
}

/**
 * ============================================================
 * Domain Reconstruction Requirement
 * ============================================================
 */

export interface MutationAuthorizationPostgresDomainReconstruction {

  /**
   * Every required domain property must survive a
   * persistence round-trip without semantic loss.
   */
  readonly lossless: true;

  /**
   * Persistence must not modify authorization decisions.
   */
  readonly storageIsNotAuthority: true;

  /**
   * Persistence must not modify integrity data.
   */
  readonly integrityPreserved: true;

  /**
   * Persistence must preserve approval provenance.
   */
  readonly approvalProvenancePreserved: true;
}

/**
 * ============================================================
 * Schema Contract
 * ============================================================
 */

export interface MutationAuthorizationPostgresSchemaContract {

  readonly identity:
    MutationAuthorizationPostgresSchemaIdentity;

  readonly requiredColumns:
    readonly MutationAuthorizationPostgresRequiredColumn[];

  readonly columnMapping:
    MutationAuthorizationPostgresColumnMapping;

  readonly immutableColumns:
    readonly MutationAuthorizationPostgresImmutableColumn[];

  readonly mutableColumns:
    readonly MutationAuthorizationPostgresMutableColumn[];

  readonly statusValues:
    readonly MutationAuthorizationPostgresStatus[];

  readonly primaryKey:
    MutationAuthorizationPostgresPrimaryKeyRequirement;

  readonly nullability:
    MutationAuthorizationPostgresNullabilityRequirements;

  readonly integrity:
    MutationAuthorizationPostgresIntegrityRequirements;

  readonly lifecycle:
    MutationAuthorizationPostgresLifecycleRequirements;

  readonly atomicConsumption:
    MutationAuthorizationPostgresAtomicConsumptionRequirements;

  readonly constraints:
    MutationAuthorizationPostgresConstraintRequirements;

  readonly reconstruction:
    MutationAuthorizationPostgresDomainReconstruction;
}

/**
 * ============================================================
 * Reference Schema Contract
 * ============================================================
 *
 * This is a declarative reference object.
 *
 * It is NOT a migration.
 *
 * It exists so the schema can be tested before infrastructure
 * implementation.
 */

export const MUTATION_AUTHORIZATION_POSTGRES_SCHEMA_CONTRACT:
  MutationAuthorizationPostgresSchemaContract = {

  identity: {
    tableName: "mutation_authorizations",
    primaryKey: "authorization_id",
    authorizationIdUnique: true,
  },

  requiredColumns: [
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
  ],

  columnMapping: {
    authorization_id: "authorizationId",
    proposal_id: "proposalId",
    requester_id: "requesterId",
    requester_actor_type: "requesterActorType",
    authorized_by: "authorizedBy",
    authorized_actor_type: "authorizedActorType",
    approval: "approval",
    action: "action",
    target_type: "targetType",
    target_id: "targetId",
    resource_type: "resourceType",
    integrity: "integrity",
    issued_at: "issuedAt",
    expires_at: "expiresAt",
    constraints: "constraints",
    status: "status",
  },

  immutableColumns: [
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
  ],

  mutableColumns: [
    "status",
  ],

  statusValues: [
    "issued",
    "active",
    "consumed",
    "expired",
    "revoked",
  ],

  primaryKey: {
    column: "authorization_id",
    unique: true,
    nullable: false,
  },

  nullability: {
    authorization_id: false,
    proposal_id: false,
    requester_id: false,
    requester_actor_type: false,
    authorized_by: false,
    authorized_actor_type: false,
    approval: false,
    action: false,
    target_type: false,
    target_id: false,
    resource_type: false,
    integrity: false,
    issued_at: false,
    expires_at: true,
    constraints: false,
    status: false,
  },

  integrity: {
    integrityRequired: true,
    algorithm: "SHA-256",
    fingerprintImmutable: true,
    payloadImmutable: true,
  },

  lifecycle: {
    initialStatus: "issued",
    consumptionTransition: "issued -> consumed",
    identityImmutableDuringConsumption: true,
    integrityImmutableDuringConsumption: true,
    replayRejected: true,
    expirationEnforced: true,
  },

  atomicConsumption: {
    lookupColumn: "authorization_id",
    requiredStatus: "issued",
    expirationConditionRequired: true,
    atomic: true,
    databaseConcurrencyControl: true,
    maximumConcurrentWinners: 1,
  },

  constraints: {
    uniqueAuthorizationId: true,
    statusConstrained: true,
    identityFieldsRequired: true,
    integrityRequired: true,
    issuedAtRequired: true,
    constraintsRequired: true,
  },

  reconstruction: {
    lossless: true,
    storageIsNotAuthority: true,
    integrityPreserved: true,
    approvalProvenancePreserved: true,
  },
};

/**
 * ============================================================
 * Compile-Time Domain Reference
 * ============================================================
 *
 * Ensures the persistence record remains part of the same
 * architectural contract family.
 */

export type MutationAuthorizationPostgresDomainRecord =
  MutationAuthorizationPersistenceRecord;