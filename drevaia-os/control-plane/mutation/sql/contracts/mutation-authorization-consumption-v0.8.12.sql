/*
 * DREVAIA OS
 * Mutation Authorization
 * Atomic Consumption Contract v0.8.12
 *
 * PURPOSE
 * -------
 * Define the database-level contract for atomically consuming
 * a persistent mutation authorization.
 *
 * THIS IS A DESIGN CONTRACT.
 *
 * It is NOT a production RPC.
 * It must NOT be executed against Supabase yet.
 */


/*
 * ============================================================
 * 1. OPERATION
 * ============================================================
 *
 * Input:
 *
 *     authorization_id
 *
 * Required transition:
 *
 *     issued -> consumed
 *
 * No other state may be consumed by this operation.
 */


/*
 * ============================================================
 * 2. ATOMIC CONDITION
 * ============================================================
 *
 * The equivalent atomic database operation is:
 *
 * UPDATE public.mutation_authorizations
 * SET status = 'consumed'
 * WHERE authorization_id = $1
 *   AND status = 'issued'
 *   AND (
 *     expires_at IS NULL
 *     OR expires_at > CURRENT_TIMESTAMP
 *   )
 * RETURNING *;
 *
 * SELECT-THEN-UPDATE authorization is prohibited.
 */


/*
 * ============================================================
 * 3. SUCCESS RESULT
 * ============================================================
 *
 * When one row is atomically transitioned:
 *
 *     consumed = true
 *     outcome  = CONSUMED
 *
 * The returned authorization MUST represent the exact
 * persisted authorization after the transition.
 */


/*
 * ============================================================
 * 4. FAILURE OUTCOMES
 * ============================================================
 *
 * The operation MUST fail closed.
 *
 * Possible semantic outcomes:
 *
 *     NOT_FOUND
 *     ALREADY_CONSUMED
 *     EXPIRED
 *     REVOKED
 *     INVALID_STATE
 *     CONFLICT
 *     STORAGE_ERROR
 *
 * No failure outcome may report:
 *
 *     consumed = true
 */


/*
 * ============================================================
 * 5. REPLAY PROTECTION
 * ============================================================
 *
 * Once:
 *
 *     status = consumed
 *
 * the same authorization_id MUST NOT be consumable again.
 *
 * Repeated attempts MUST return:
 *
 *     consumed = false
 *
 * and MUST NOT modify the authorization.
 */


/*
 * ============================================================
 * 6. CONCURRENCY
 * ============================================================
 *
 * For N concurrent consumption attempts against the same
 * authorization_id:
 *
 *     maximum successful consumers = 1
 *
 * Exactly one transaction may perform:
 *
 *     issued -> consumed
 *
 * Other concurrent attempts MUST fail safely.
 *
 * This guarantee MUST hold across independent application
 * processes and runtime instances.
 */


/*
 * ============================================================
 * 7. EXPIRATION
 * ============================================================
 *
 * An authorization with:
 *
 *     expires_at IS NULL
 *
 * has no database expiration boundary.
 *
 * An authorization with:
 *
 *     expires_at <= CURRENT_TIMESTAMP
 *
 * MUST NOT be consumed.
 *
 * Expiration MUST be evaluated inside the atomic operation.
 */


/*
 * ============================================================
 * 8. IMMUTABILITY
 * ============================================================
 *
 * Consumption MUST change only:
 *
 *     status
 *
 * The following fields MUST remain unchanged:
 *
 *     authorization_id
 *     proposal_id
 *     requester_id
 *     requester_actor_type
 *     authorized_by
 *     authorized_actor_type
 *     approval
 *     action
 *     target_type
 *     target_id
 *     resource_type
 *     integrity
 *     issued_at
 *     expires_at
 *     constraints
 */


/*
 * ============================================================
 * 9. AUTHORITY BOUNDARY
 * ============================================================
 *
 * The database operation MUST NOT:
 *
 * - create authorization
 * - approve mutation
 * - elevate REVIEW
 * - evaluate policy
 * - evaluate risk
 * - grant permission
 * - modify integrity
 * - modify requester identity
 * - modify approval provenance
 *
 * The Authorization Engine remains the authority.
 *
 * PostgreSQL provides:
 *
 * - persistence
 * - transactional consistency
 * - concurrency control
 * - atomic state transition
 */


/*
 * ============================================================
 * 10. RLS / EXECUTION BOUNDARY
 * ============================================================
 *
 * The persistence layer MUST NOT expose unrestricted direct
 * client mutation of authorization records.
 *
 * Future RPC execution MUST be explicitly secured.
 *
 * No public anonymous authorization-consumption path is
 * permitted.
 */


/*
 * ============================================================
 * 11. ERROR HANDLING
 * ============================================================
 *
 * Database/storage failures MUST NOT be interpreted as:
 *
 *     consumed = true
 *
 * A storage uncertainty MUST fail closed.
 *
 * The application adapter is responsible for mapping database
 * failures into the persistence adapter error contract.
 */


/*
 * ============================================================
 * 12. VERSION BOUNDARY
 * ============================================================
 *
 * v0.8.12 implements the first persistent atomic transition:
 *
 *     issued -> consumed
 *
 * The following states remain part of the domain contract:
 *
 *     active
 *     expired
 *     revoked
 *
 * but no new automatic state-transition semantics are introduced
 * by this contract.
 */