/*
 * DREVAIA OS
 * Mutation Authorization
 * Atomic Consume Result Contract v0.8.13
 *
 * PURPOSE
 * -------
 * Define the structured result returned by the future
 * atomic authorization-consumption RPC.
 *
 * DESIGN CONTRACT ONLY.
 */


/*
 * ============================================================
 * 1. RESULT SHAPE
 * ============================================================
 *
 * Every invocation MUST produce:
 *
 *     consumed
 *     outcome
 *     reason
 *
 * A successful CONSUMED result additionally carries the
 * persisted authorization record.
 */


/*
 * ============================================================
 * 2. SUCCESS
 * ============================================================
 *
 * consumed:
 *
 *     true
 *
 * outcome:
 *
 *     CONSUMED
 *
 * authorization:
 *
 *     persisted authorization with status = consumed
 */


/*
 * ============================================================
 * 3. FAILURE
 * ============================================================
 *
 * Every failure MUST produce:
 *
 *     consumed = false
 *
 * Supported outcomes:
 *
 *     NOT_FOUND
 *     ALREADY_CONSUMED
 *     EXPIRED
 *     REVOKED
 *     INVALID_STATE
 *     CONFLICT
 *     STORAGE_ERROR
 *
 * authorization MAY be returned for diagnostic classification,
 * but MUST NOT be treated as successfully consumed unless:
 *
 *     consumed = true
 *
 * AND:
 *
 *     outcome = CONSUMED
 */


/*
 * ============================================================
 * 4. OUTCOME AUTHORITY
 * ============================================================
 *
 * The outcome describes the persistence operation.
 *
 * It does NOT represent:
 *
 * - authorization approval
 * - policy approval
 * - governance approval
 * - permission grant
 * - mutation authorization
 *
 * Those decisions belong to the Authorization Engine and
 * Governance layer.
 */


/*
 * ============================================================
 * 5. IMMUTABILITY
 * ============================================================
 *
 * On successful consumption the returned authorization MUST
 * preserve all authorization fields.
 *
 * Only:
 *
 *     status
 *
 * may change.
 */


/*
 * ============================================================
 * 6. REPLAY
 * ============================================================
 *
 * If the persisted authorization is already:
 *
 *     consumed
 *
 * the result MUST be:
 *
 *     consumed = false
 *     outcome = ALREADY_CONSUMED
 *
 * No row mutation is permitted.


/*
 * ============================================================
 * 7. EXPIRATION
 * ============================================================
 *
 * If:
 *
 *     expires_at <= CURRENT_TIMESTAMP
 *
 * and the authorization has not already been consumed,
 * the operation MUST NOT consume it.
 *
 * The result MUST be:
 *
 *     consumed = false
 *     outcome = EXPIRED
 */


/*
 * ============================================================
 * 8. REVOCATION
 * ============================================================
 *
 * A persisted:
 *
 *     revoked
 *
 * authorization MUST NOT be consumed.
 *
 * Result:
 *
 *     consumed = false
 *     outcome = REVOKED
 */


/*
 * ============================================================
 * 9. UNKNOWN IDENTIFIER
 * ============================================================
 *
 * If no authorization exists for authorization_id:
 *
 *     consumed = false
 *     outcome = NOT_FOUND
 *
 * No authorization record may be created.
 */


/*
 * ============================================================
 * 10. INVALID STATE
 * ============================================================
 *
 * A known authorization in a lifecycle state that is neither
 * consumable nor explicitly classified MUST produce:
 *
 *     consumed = false
 *     outcome = INVALID_STATE
 *
 * No state transition is permitted.
 */


/*
 * ============================================================
 * 11. CONCURRENCY
 * ============================================================
 *
 * Concurrent callers for the same issued authorization:
 *
 *     maximum successful results = 1
 *
 * The winner:
 *
 *     consumed = true
 *     outcome = CONSUMED
 *
 * All losing callers:
 *
 *     consumed = false
 *
 * They MUST NOT modify the already-consumed authorization.
 */


/*
 * ============================================================
 * 12. STORAGE ERROR
 * ============================================================
 *
 * Database failures, transaction failures, or persistence
 * uncertainty MUST produce:
 *
 *     consumed = false
 *     outcome = STORAGE_ERROR
 *
 * Storage uncertainty MUST NEVER be interpreted as success.
 */


/*
 * ============================================================
 * 13. SECURITY
 * ============================================================
 *
 * The result MUST NOT expose secrets, credentials, tokens,
 * database internals, or implementation-specific security
 * details.
 *
 * Detailed database errors belong to secure server-side logs.
 */


/*
 * ============================================================
 * 14. AUTHORITY BOUNDARY
 * ============================================================
 *
 * The result MUST NOT contain an implicit authorization grant.
 *
 * The RPC only reports:
 *
 *     whether persistent consumption occurred.
 *
 * It does not decide whether the underlying mutation SHOULD
 * have been authorized.
 */


/*
 * ============================================================
 * 15. VERSION
 * ============================================================
 *
 * v0.8.13 defines the result contract.
 *
 * No production RPC implementation is created by this file.
 */