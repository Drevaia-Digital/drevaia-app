/*
 * DREVAIA OS
 * Mutation Authorization
 * Atomic Consume RPC Contract v0.8.13
 *
 * PURPOSE
 * -------
 * Define the security and concurrency contract for the
 * future PostgreSQL atomic authorization-consumption RPC.
 *
 * IMPORTANT
 * ---------
 * This is a DESIGN CONTRACT.
 *
 * It is NOT the production RPC implementation.
 */


/*
 * ============================================================
 * 1. FUNCTION PURPOSE
 * ============================================================
 *
 * Future function:
 *
 *     consume_mutation_authorization(
 *         authorization_id
 *     )
 *
 * Its only state transition is:
 *
 *     issued -> consumed
 *
 * The function MUST NOT issue authorization.
 */


/*
 * ============================================================
 * 2. AUTHORITY BOUNDARY
 * ============================================================
 *
 * Authorization MUST already exist before this operation.
 *
 * The RPC MUST NOT:
 *
 * - evaluate policy
 * - evaluate permissions
 * - evaluate risk
 * - evaluate governance
 * - approve mutations
 * - create approval artifacts
 * - create authorization artifacts
 * - modify proposal identity
 * - modify requester identity
 * - modify integrity
 *
 * The Authorization Engine remains the authority.
 *
 * PostgreSQL is responsible only for persistent state
 * transition and concurrency control.
 */


/*
 * ============================================================
 * 3. INPUT
 * ============================================================
 *
 * Required input:
 *
 *     authorization_id
 *
 * The identifier MUST be non-blank.
 *
 * Unknown authorization identifiers MUST fail closed.
 */


/*
 * ============================================================
 * 4. ATOMIC CONSUMPTION
 * ============================================================
 *
 * The core operation MUST be equivalent to:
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
 * The state check and state transition MUST occur as one
 * atomic database operation.
 *
 * SELECT-THEN-UPDATE authorization is prohibited.
 */


/*
 * ============================================================
 * 5. SUCCESS
 * ============================================================
 *
 * A successful transition MUST return:
 *
 *     consumed = true
 *     outcome = 'CONSUMED'
 *
 * The returned authorization MUST represent the persisted
 * post-transition record.
 *
 * The persisted status MUST be:
 *
 *     consumed
 */


/*
 * ============================================================
 * 6. FAILURE OUTCOMES
 * ============================================================
 *
 * The RPC MUST support explicit failure classification:
 *
 *     NOT_FOUND
 *     ALREADY_CONSUMED
 *     EXPIRED
 *     REVOKED
 *     INVALID_STATE
 *     CONFLICT
 *     STORAGE_ERROR
 *
 * Every failure MUST return:
 *
 *     consumed = false
 *
 * No failure classification may produce a consumed result.
 */


/*
 * ============================================================
 * 7. REPLAY PROTECTION
 * ============================================================
 *
 * Once status becomes:
 *
 *     consumed
 *
 * the same authorization_id MUST NEVER transition again.
 *
 * A replay attempt MUST:
 *
 *     consumed = false
 *
 * and MUST NOT modify the row.
 */


/*
 * ============================================================
 * 8. CONCURRENCY GUARANTEE
 * ============================================================
 *
 * Given:
 *
 *     N concurrent callers
 *     same authorization_id
 *
 * the maximum number of successful transitions is:
 *
 *     1
 *
 * Exactly one caller may transition:
 *
 *     issued -> consumed
 *
 * All competing callers MUST fail safely.
 *
 * The guarantee MUST hold across:
 *
 * - application processes
 * - Edge Function instances
 * - independent runtime instances
 * - concurrent database transactions
 */


/*
 * ============================================================
 * 9. EXPIRATION
 * ============================================================
 *
 * Expiration MUST be evaluated by the database during the
 * atomic transition.
 *
 * Valid:
 *
 *     expires_at IS NULL
 *
 * or:
 *
 *     expires_at > CURRENT_TIMESTAMP
 *
 * Invalid:
 *
 *     expires_at <= CURRENT_TIMESTAMP
 *
 * An expired authorization MUST NOT be consumed.
 */


/*
 * ============================================================
 * 10. IMMUTABILITY
 * ============================================================
 *
 * The consumption operation MUST modify ONLY:
 *
 *     status
 *
 * It MUST NOT modify:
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
 * 11. RLS / EXECUTION SECURITY
 * ============================================================
 *
 * The RPC MUST NOT create an unrestricted public execution path.
 *
 * Anonymous clients MUST NOT be allowed to consume mutation
 * authorizations.
 *
 * Any SECURITY DEFINER implementation MUST:
 *
 * - use an explicit search_path
 * - avoid dynamic SQL
 * - expose only the required operation
 * - enforce the intended execution boundary
 *
 * No broad table-write permission may be granted merely to
 * support this RPC.
 */


/*
 * ============================================================
 * 12. SECURITY DEFINER BOUNDARY
 * ============================================================
 *
 * If SECURITY DEFINER is used:
 *
 * the function MUST NOT become a new authorization authority.
 *
 * SECURITY DEFINER exists only to provide the minimum database
 * privilege necessary to perform the atomic state transition.
 *
 * It MUST NOT:
 *
 * - bypass the Authorization Engine
 * - manufacture authorization
 * - elevate authority
 * - alter protected identity fields
 */


/*
 * ============================================================
 * 13. ERROR SAFETY
 * ============================================================
 *
 * Database exceptions MUST fail closed.
 *
 * A transaction uncertainty MUST NOT be interpreted as:
 *
 *     consumed = true
 *
 * Storage failure MUST map to:
 *
 *     STORAGE_ERROR
 *
 * and:
 *
 *     consumed = false
 */


/*
 * ============================================================
 * 14. TRANSACTION SAFETY
 * ============================================================
 *
 * The atomic state transition MUST be performed inside the
 * database transaction that executes the function.
 *
 * No application-level lock is considered sufficient.
 *
 * Database concurrency control is authoritative for the
 * single-consumer guarantee.
 */


/*
 * ============================================================
 * 15. AUDIT COMPATIBILITY
 * ============================================================
 *
 * The RPC MUST preserve:
 *
 *     authorization_id
 *     proposal_id
 *     requester identity
 *     authorization provenance
 *     approval provenance
 *     mutation integrity
 *
 * so the application AuditTrail can record the consumption
 * event without reconstructing or modifying the authorization.
 */


/*
 * ============================================================
 * 16. VERSION BOUNDARY
 * ============================================================
 *
 * v0.8.13 defines the RPC contract only.
 *
 * Production implementation is intentionally deferred until:
 *
 * - contract audit passes
 * - SQL implementation is reviewed
 * - security tests pass
 * - concurrency semantics are verified
 * - RLS/execution boundary is verified
 *
 * No production database change is authorized by this file.
 */