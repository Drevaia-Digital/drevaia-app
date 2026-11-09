/**
 * DREVAIA OS
 * Mutation Authorization Store Contract v0.8.7
 *
 * Purpose:
 * Define the storage abstraction required to provide
 * atomic single-use authorization consumption.
 *
 * The contract is storage-provider agnostic.
 *
 * No Supabase, PostgreSQL, Redis, DynamoDB, or other
 * infrastructure is referenced here.
 */

import type {
  MutationAuthorization,
} from "./mutation-authorization-contract";


/**
 * ============================================================
 * Authorization Store Result
 * ============================================================
 */

export interface MutationAuthorizationStoreResult {
  readonly consumed: boolean;

  readonly authorization:
    MutationAuthorization | null;

  readonly reason: string;
}


/**
 * ============================================================
 * Authorization Store Contract
 * ============================================================
 *
 * The critical invariant is:
 *
 * consumeIfIssued()
 *
 * MUST atomically transition:
 *
 *     issued -> consumed
 *
 * and MUST reject any subsequent attempt to consume
 * the same authorization.
 *
 * The operation must never transform:
 *
 *     consumed -> consumed
 *
 * as a successful second consumption.
 *
 * It must also never transform:
 *
 *     revoked   -> consumed
 *     expired   -> consumed
 *     failed    -> consumed
 */

export interface MutationAuthorizationStoreContract {

  /**
   * Persist a newly issued authorization.
   *
   * Implementations MUST reject duplicate authorization IDs.
   */
  create(
    authorization: MutationAuthorization,
  ): Promise<MutationAuthorization>;


  /**
   * Retrieve an authorization by its immutable identifier.
   *
   * This operation MUST NOT mutate state.
   */
  get(
    authorizationId: string,
  ): Promise<MutationAuthorization | null>;


  /**
   * Atomically consume an authorization only if its
   * current state is eligible for consumption.
   *
   * Required state transition:
   *
   *     issued -> consumed
   *
   * Required concurrency invariant:
   *
   * For N concurrent callers attempting to consume
   * the same authorization, at most ONE call may return:
   *
   *     consumed === true
   *
   * Every other caller MUST receive:
   *
   *     consumed === false
   *
   * This operation is the primary anti-replay boundary.
   */
  consumeIfIssued(
    authorizationId: string,
  ): Promise<MutationAuthorizationStoreResult>;


  /**
   * Replace an authorization state only when the current
   * authorization identity matches the supplied authorization.
   *
   * This method exists for controlled lifecycle operations
   * such as revocation and expiration handling.
   *
   * Implementations MUST reject attempts to modify an
   * authorization that does not currently exist.
   */
  update(
    authorization: MutationAuthorization,
  ): Promise<MutationAuthorization>;


  /**
   * Remove an authorization from the store.
   *
   * This operation is intended for lifecycle/storage
   * management and MUST NOT be used as a substitute
   * for atomic consumption.
   */
  delete(
    authorizationId: string,
  ): Promise<boolean>;
}


/**
 * ============================================================
 * Security Invariants
 * ============================================================
 *
 * These invariants are normative.
 *
 * 1. Authorization identity is immutable.
 *
 * 2. An authorization can only be consumed from
 *    the issued state.
 *
 * 3. A successful consumption changes the state to consumed.
 *
 * 4. A consumed authorization cannot be consumed again.
 *
 * 5. Revoked authorizations cannot be consumed.
 *
 * 6. Expired authorizations cannot be consumed.
 *
 * 7. Unknown authorization IDs cannot be consumed.
 *
 * 8. Concurrent consumption must be atomic.
 *
 * 9. At most one consumer can successfully consume
 *    a given authorization.
 *
 * 10. Storage implementation details must remain outside
 *     the Control Plane domain contract.
 */