/**
 * DREVAIA OS
 * Mutation Authorization Persistence Contract v0.8.8
 *
 * Purpose:
 * Define the boundary between the authorization domain model
 * and persistent storage.
 *
 * This contract is infrastructure agnostic.
 *
 * No Supabase, PostgreSQL, Redis, DynamoDB, or vendor-specific
 * implementation details are allowed here.
 */

import type {
  MutationAuthorization,
} from "./mutation-authorization-contract";


/**
 * ============================================================
 * Persistence Record
 * ============================================================
 *
 * The persistence record represents the complete authorization
 * state that a storage adapter must be able to persist.
 *
 * The domain authorization remains the source contract.
 *
 * The persistence boundary exists so that infrastructure
 * concerns do not leak into the Control Plane domain.
 */

export interface MutationAuthorizationPersistenceRecord {
  readonly authorizationId: string;

  readonly proposalId: string;

  readonly requesterId: string;

  readonly requesterActorType:
    MutationAuthorization["requesterActorType"];

  readonly authorizedBy: string;

  readonly authorizedActorType:
    MutationAuthorization["authorizedActorType"];

  readonly approval:
    MutationAuthorization["approval"];

  readonly action:
    MutationAuthorization["action"];

  readonly targetType:
    MutationAuthorization["targetType"];

  readonly targetId: string;

  readonly resourceType:
    MutationAuthorization["resourceType"];

  readonly integrity:
    MutationAuthorization["integrity"];

  readonly issuedAt: string;

  readonly expiresAt?: string;

  readonly constraints:
    readonly string[];

  readonly status:
    MutationAuthorization["status"];
}


/**
 * ============================================================
 * Atomic Consumption Result
 * ============================================================
 */

export interface MutationAuthorizationPersistenceConsumeResult {
  /**
   * True only when this operation performed the unique
   * issued -> consumed transition.
   */
  readonly consumed: boolean;

  /**
   * Current persistent authorization state.
   *
   * May be null when the authorization does not exist.
   */
  readonly authorization:
    MutationAuthorizationPersistenceRecord | null;

  readonly reason: string;
}


/**
 * ============================================================
 * Persistence Adapter Contract
 * ============================================================
 *
 * This is the infrastructure boundary.
 *
 * Implementations may use any persistent technology as long
 * as they preserve these semantics.
 */

export interface MutationAuthorizationPersistenceContract {

  /**
   * Persist a new authorization.
   *
   * Authorization identity must be unique.
   *
   * Duplicate authorization IDs MUST be rejected.
   */
  create(
    record: MutationAuthorizationPersistenceRecord,
  ): Promise<MutationAuthorizationPersistenceRecord>;


  /**
   * Retrieve an authorization.
   *
   * This operation MUST NOT mutate state.
   */
  get(
    authorizationId: string,
  ): Promise<MutationAuthorizationPersistenceRecord | null>;


  /**
   * Atomically transition:
   *
   *     issued -> consumed
   *
   * The operation MUST be safe under concurrent callers.
   *
   * For N concurrent callers against the same authorization:
   *
   *     exactly one caller may receive consumed === true
   *
   * All other callers MUST receive consumed === false.
   */
  consumeIfIssued(
    authorizationId: string,
  ): Promise<MutationAuthorizationPersistenceConsumeResult>;


  /**
   * Persist a controlled lifecycle update.
   *
   * Implementations MUST reject unknown authorization IDs.
   */
  update(
    record: MutationAuthorizationPersistenceRecord,
  ): Promise<MutationAuthorizationPersistenceRecord>;


  /**
   * Delete an authorization record.
   *
   * Deletion MUST NOT be used as a substitute for consumption.
   */
  delete(
    authorizationId: string,
  ): Promise<boolean>;
}


/**
 * ============================================================
 * Domain ↔ Persistence Mapping Contract
 * ============================================================
 *
 * These functions establish the translation boundary.
 *
 * The mapper MUST preserve security-sensitive identity and
 * authorization fields without modification.
 */

export interface MutationAuthorizationPersistenceMapper {

  /**
   * Convert a domain authorization into a persistence record.
   */
  toPersistence(
    authorization: MutationAuthorization,
  ): MutationAuthorizationPersistenceRecord;


  /**
   * Convert a persistence record back into a domain
   * authorization.
   */
  toDomain(
    record: MutationAuthorizationPersistenceRecord,
  ): MutationAuthorization;
}


/**
 * ============================================================
 * Persistence Security Invariants
 * ============================================================
 *
 * These invariants are normative.
 *
 * 1. authorizationId is immutable.
 *
 * 2. proposalId remains bound to authorizationId.
 *
 * 3. requester identity cannot be changed implicitly.
 *
 * 4. approval provenance cannot be manufactured by storage.
 *
 * 5. integrity binding must be preserved exactly.
 *
 * 6. issued -> consumed is the only successful consumption
 *    transition.
 *
 * 7. consumed cannot return to issued.
 *
 * 8. revoked cannot become consumed.
 *
 * 9. expired cannot become consumed.
 *
 * 10. unknown authorization IDs cannot be consumed.
 *
 * 11. concurrent consumers must be resolved atomically.
 *
 * 12. at most one consumer can successfully consume a given
 *     authorization.
 *
 * 13. storage implementation details must not leak into
 *     the domain model.
 *
 * 14. the persistence adapter must not make authorization
 *     decisions; it only persists and transitions state
 *     according to the domain contract.
 */