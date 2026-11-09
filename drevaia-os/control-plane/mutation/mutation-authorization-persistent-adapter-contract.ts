/**
 * DREVAIA OS
 * Mutation Authorization Persistent Adapter Contract v0.8.9
 *
 * Purpose:
 * Define the infrastructure adapter boundary for persistent
 * mutation authorization storage.
 *
 * This contract remains provider agnostic.
 *
 * The implementation may use:
 * - PostgreSQL
 * - Supabase
 * - another relational database
 * - another transactional persistence provider
 *
 * The Control Plane must not depend on any of them directly.
 */

import type {
  MutationAuthorizationPersistenceContract,
  MutationAuthorizationPersistenceRecord,
  MutationAuthorizationPersistenceConsumeResult,
} from "./mutation-authorization-persistence-contract";


/**
 * ============================================================
 * Persistent Adapter Contract
 * ============================================================
 *
 * The adapter implements the persistence contract while
 * providing a boundary for infrastructure-specific concerns.
 */

export interface MutationAuthorizationPersistentAdapterContract
  extends MutationAuthorizationPersistenceContract {

  /**
   * Atomically consume an authorization.
   *
   * This method MUST delegate to a storage-level atomic
   * conditional transition.
   *
   * Required transition:
   *
   *     issued -> consumed
   *
   * Forbidden transitions:
   *
   *     consumed -> consumed
   *     revoked  -> consumed
   *     expired  -> consumed
   *     unknown  -> consumed
   */
  consumeIfIssued(
    authorizationId: string,
  ): Promise<MutationAuthorizationPersistenceConsumeResult>;
}


/**
 * ============================================================
 * Atomic Consumption Specification
 * ============================================================
 *
 * Persistent implementations MUST satisfy all of the
 * following requirements.
 */

export interface MutationAuthorizationAtomicConsumptionSpecification {

  /**
   * The authorization identifier used by the atomic
   * conditional update.
   */
  readonly authorizationId: string;

  /**
   * The only eligible source state.
   */
  readonly requiredStatus: "issued";

  /**
   * The only successful destination state.
   */
  readonly resultingStatus: "consumed";

  /**
   * Whether expiration must be enforced by the persistence
   * operation itself.
   */
  readonly enforceExpiration: true;

  /**
   * Whether the operation must be atomic at the storage layer.
   */
  readonly atomic: true;

  /**
   * Whether concurrent callers are allowed to have multiple
   * successful consumption results.
   */
  readonly singleWinner: true;
}


/**
 * ============================================================
 * Adapter Error Boundary
 * ============================================================
 *
 * Infrastructure errors must remain distinguishable from
 * authorization rejection.
 */

export type MutationAuthorizationPersistentAdapterErrorCode =
  | "NOT_FOUND"
  | "ALREADY_CONSUMED"
  | "EXPIRED"
  | "REVOKED"
  | "INVALID_STATE"
  | "CONFLICT"
  | "STORAGE_ERROR"
  | "CONSTRAINT_ERROR";


export interface MutationAuthorizationPersistentAdapterError {
  readonly code:
    MutationAuthorizationPersistentAdapterErrorCode;

  readonly message: string;

  readonly authorizationId: string;

  readonly retryable: boolean;
}


/**
 * ============================================================
 * Security Invariants
 * ============================================================
 *
 * 1. The adapter must never create authorization decisions.
 *
 * 2. The adapter must never elevate an authorization.
 *
 * 3. The adapter must never bypass the authorization engine.
 *
 * 4. The adapter must preserve authorization identity.
 *
 * 5. The adapter must preserve cryptographic integrity data.
 *
 * 6. Consumption must be atomic.
 *
 * 7. Only issued authorizations may be consumed.
 *
 * 8. Expired authorizations must not be consumed.
 *
 * 9. Revoked authorizations must not be consumed.
 *
 * 10. Consumed authorizations must not be consumed again.
 *
 * 11. Concurrent consumers must produce at most one winner.
 *
 * 12. Infrastructure errors must not be silently converted
 *     into successful authorization.
 *
 * 13. Storage implementation details must not leak into the
 *     Control Plane domain.
 *
 * 14. A storage failure must fail closed.
 */