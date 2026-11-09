/**
 * DREVAIA OS
 * Mutation Authorization PostgreSQL Contract v0.8.10
 *
 * Purpose:
 * Define the provider-agnostic requirements that a PostgreSQL
 * persistence implementation MUST satisfy for mutation
 * authorization consumption.
 *
 * This contract does not depend on:
 * - Supabase SDK
 * - PostgreSQL client libraries
 * - Edge Functions
 * - HTTP
 * - React
 * - n8n
 *
 * The contract defines security semantics only.
 */

import type {
  MutationAuthorizationPersistenceContract,
  MutationAuthorizationPersistenceRecord,
  MutationAuthorizationPersistenceConsumeResult,
} from "./mutation-authorization-persistence-contract";

/**
 * ============================================================
 * PostgreSQL Persistence Contract
 * ============================================================
 */

export interface MutationAuthorizationPostgresContract
  extends MutationAuthorizationPersistenceContract {

  /**
   * Atomically consume an authorization.
   *
   * Required database semantics:
   *
   *     UPDATE authorization
   *     SET status = 'consumed'
   *     WHERE authorization_id = input
   *       AND status = 'issued'
   *       AND not expired
   *
   * The database operation MUST determine the winner.
   */
  consumeIfIssued(
    authorizationId: string,
  ): Promise<MutationAuthorizationPersistenceConsumeResult>;
}

/**
 * ============================================================
 * Atomic Consumption Query Specification
 * ============================================================
 *
 * This describes the semantic requirements of the SQL operation.
 *
 * It intentionally does NOT contain SQL syntax.
 */

export interface MutationAuthorizationAtomicQuerySpecification {

  /**
   * Primary authorization identifier.
   */
  readonly authorizationId: string;

  /**
   * Required source state.
   */
  readonly requiredStatus: "issued";

  /**
   * Successful destination state.
   */
  readonly resultingStatus: "consumed";

  /**
   * Expiration must be evaluated atomically with the state
   * transition.
   */
  readonly expirationConditionRequired: true;

  /**
   * The state transition must occur in one database operation
   * or transactionally equivalent operation.
   */
  readonly atomicTransitionRequired: true;

  /**
   * Concurrent callers must be serialized by the database
   * concurrency model.
   */
  readonly databaseConcurrencyControlRequired: true;

  /**
   * Only one concurrent caller may successfully transition
   * the same authorization.
   */
  readonly singleWinnerRequired: true;
}

/**
 * ============================================================
 * Atomic Consumption Result
 * ============================================================
 */

export type MutationAuthorizationPostgresConsumptionOutcome =
  | "CONSUMED"
  | "NOT_FOUND"
  | "ALREADY_CONSUMED"
  | "EXPIRED"
  | "REVOKED"
  | "INVALID_STATE"
  | "CONFLICT"
  | "STORAGE_ERROR";

/**
 * ============================================================
 * Persistence Operation Result
 * ============================================================
 */

export interface MutationAuthorizationPostgresConsumptionResult {

  /**
   * Whether this database operation successfully consumed
   * the authorization.
   */
  readonly consumed: boolean;

  /**
   * Authorization record after successful consumption.
   *
   * Null when consumption did not occur.
   */
  readonly authorization:
    MutationAuthorizationPersistenceRecord | null;

  /**
   * Machine-readable semantic outcome.
   */
  readonly outcome:
    MutationAuthorizationPostgresConsumptionOutcome;

  /**
   * Human-readable diagnostic reason.
   */
  readonly reason: string;
}

/**
 * ============================================================
 * Concurrency Guarantee
 * ============================================================
 */

export interface MutationAuthorizationPostgresConcurrencyGuarantee {

  /**
   * Same authorization identifier tested by concurrent callers.
   */
  readonly authorizationId: string;

  /**
   * Number of concurrent consumption attempts.
   */
  readonly concurrentAttempts: number;

  /**
   * Maximum permitted successful consumers.
   */
  readonly maximumSuccessfulConsumers: 1;

  /**
   * Whether replay after successful consumption is rejected.
   */
  readonly replayRejected: true;

  /**
   * Whether the guarantee must hold across independent
   * application processes.
   */
  readonly distributedGuarantee: true;
}

/**
 * ============================================================
 * State Transition Rules
 * ============================================================
 */

export type MutationAuthorizationPostgresAllowedTransition =
  "issued -> consumed";

export type MutationAuthorizationPostgresForbiddenTransition =
  | "consumed -> consumed"
  | "revoked -> consumed"
  | "expired -> consumed"
  | "unknown -> consumed";

/**
 * ============================================================
 * Database Security Invariants
 * ============================================================
 *
 * 1. Authorization identity must remain immutable.
 *
 * 2. proposalId must remain immutable.
 *
 * 3. requester identity must remain immutable.
 *
 * 4. approval provenance must remain immutable.
 *
 * 5. mutation action must remain immutable.
 *
 * 6. target identity must remain immutable.
 *
 * 7. resource identity must remain immutable.
 *
 * 8. cryptographic integrity data must remain immutable.
 *
 * 9. constraints must remain immutable during consumption.
 *
 * 10. issuedAt must remain immutable.
 *
 * 11. expiresAt must remain immutable during consumption.
 *
 * 12. Only:
 *
 *         issued -> consumed
 *
 *     is an allowed consumption transition.
 *
 * 13. Consumed authorizations cannot be consumed again.
 *
 * 14. Revoked authorizations cannot be consumed.
 *
 * 15. Expired authorizations cannot be consumed.
 *
 * 16. Unknown authorizations cannot be consumed.
 *
 * 17. Concurrent consumers must produce at most one winner.
 *
 * 18. The guarantee must hold across independent application
 *     processes and not only inside one JavaScript runtime.
 *
 * 19. A storage failure must fail closed.
 *
 * 20. The database must never create authorization decisions.
 *
 * 21. The database must never elevate authorization.
 *
 * 22. The database must never bypass the Authorization Engine.
 *
 * 23. The database adapter must not become an authority layer.
 *
 * 24. Persistence implementation details must remain behind
 *     the adapter boundary.
 */