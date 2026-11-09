/*
 * DREVAIA OS
 * Mutation Authorization Atomic Consumption
 * PostgreSQL RPC Implementation v0.8.14
 *
 * PURPOSE
 * -------
 * Provide the persistent, atomic consumption boundary for a
 * previously issued Mutation Authorization.
 *
 * SECURITY MODEL
 * --------------
 * The database is NOT the authorization authority.
 *
 * Authorization decisions are produced before this operation
 * by the DREVAIA OS Control Plane.
 *
 * PostgreSQL is responsible only for:
 *
 * - persistence
 * - lifecycle enforcement
 * - expiration enforcement
 * - concurrency control
 * - single-winner consumption
 * - replay protection
 *
 * REQUIRED TRANSITION
 * -------------------
 *
 *     issued -> consumed
 *
 * No SELECT-then-UPDATE authorization pattern is permitted.
 *
 * IMPORTANT
 * ---------
 * This file is intentionally NOT executed automatically.
 * Deployment is a separate controlled operation.
 */


/*
 * ============================================================
 * 1. FUNCTION
 * ============================================================
 *
 * The function receives only the immutable authorization identity.
 *
 * The authorization artifact itself is retrieved from the
 * persistence boundary.
 *
 * No authorization decision is created here.
 */

create or replace function public.consume_mutation_authorization(
  p_authorization_id text
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$

declare
  v_authorization public.mutation_authorizations%rowtype;
  v_result jsonb;
begin

  /*
   * ==========================================================
   * 2. INPUT VALIDATION
   * ==========================================================
   */

  if p_authorization_id is null
     or length(trim(p_authorization_id)) = 0 then

    return jsonb_build_object(
      'consumed', false,
      'outcome', 'INVALID_STATE',
      'reason', 'Authorization ID is required.'
    );

  end if;


  /*
   * ==========================================================
   * 3. ATOMIC CONSUMPTION
   * ==========================================================
   *
   * The authorization can be consumed only when:
   *
   *     authorization_id matches
   *     status = issued
   *     expiration is absent OR still valid
   *
   * The status transition occurs inside the same UPDATE
   * statement that verifies those conditions.
   *
   * PostgreSQL row-level locking/concurrency control guarantees
   * that concurrent transactions cannot both successfully
   * perform the same conditional transition.
   */

  update public.mutation_authorizations
  set status = 'consumed'
  where authorization_id = p_authorization_id
    and status = 'issued'
    and (
      expires_at is null
      or expires_at > current_timestamp
    )
  returning * into v_authorization;


  /*
   * ==========================================================
   * 4. SUCCESS
   * ==========================================================
   */

  if found then

    v_result := jsonb_build_object(
      'consumed', true,
      'outcome', 'CONSUMED',
      'authorization', to_jsonb(v_authorization)
    );

    return v_result;

  end if;


  /*
   * ==========================================================
   * 5. CONTROLLED FAILURE CLASSIFICATION
   * ==========================================================
   *
   * The failed UPDATE remains the authoritative operation.
   *
   * This SELECT is NOT used to authorize consumption.
   *
   * It exists only to classify why the atomic transition did
   * not occur.
   *
   * A failure can therefore never be converted into success by
   * this diagnostic lookup.
   */

  select *
  into v_authorization
  from public.mutation_authorizations
  where authorization_id = p_authorization_id;


  /*
   * ==========================================================
   * 6. NOT FOUND
   * ==========================================================
   */

  if not found then

    return jsonb_build_object(
      'consumed', false,
      'outcome', 'NOT_FOUND',
      'reason', 'Mutation authorization was not found.'
    );

  end if;


  /*
   * ==========================================================
   * 7. LIFECYCLE CLASSIFICATION
   * ==========================================================
   */

  if v_authorization.status = 'consumed' then

    return jsonb_build_object(
      'consumed', false,
      'outcome', 'ALREADY_CONSUMED',
      'reason', 'Mutation authorization has already been consumed.'
    );

  end if;


  if v_authorization.status = 'expired' then

    return jsonb_build_object(
      'consumed', false,
      'outcome', 'EXPIRED',
      'reason', 'Mutation authorization is expired.'
    );

  end if;


  if v_authorization.status = 'revoked' then

    return jsonb_build_object(
      'consumed', false,
      'outcome', 'REVOKED',
      'reason', 'Mutation authorization has been revoked.'
    );

  end if;


  /*
   * ==========================================================
   * 8. EXPLICIT TEMPORAL FAILURE
   * ==========================================================
   *
   * An authorization may still carry status = issued while its
   * expires_at timestamp has passed.
   *
   * Expiration was already enforced inside the atomic UPDATE.
   *
   * This branch only classifies the failed attempt.
   */

  if v_authorization.status = 'issued'
     and v_authorization.expires_at is not null
     and v_authorization.expires_at <= current_timestamp then

    return jsonb_build_object(
      'consumed', false,
      'outcome', 'EXPIRED',
      'reason', 'Mutation authorization has expired.'
    );

  end if;


  /*
   * ==========================================================
   * 9. INVALID STATE
   * ==========================================================
   *
   * Any lifecycle state not explicitly consumable is rejected.
   *
   * No unknown state may become successful consumption.
   */

  return jsonb_build_object(
    'consumed', false,
    'outcome', 'INVALID_STATE',
    'reason', 'Mutation authorization is not in a consumable state.'
  );

exception
  when others then

    /*
     * ========================================================
     * 10. FAIL CLOSED
     * ========================================================
     *
     * Database/storage errors must never be represented as
     * successful authorization consumption.
     *
     * SQLSTATE is intentionally not exposed to the caller.
     */

    return jsonb_build_object(
      'consumed', false,
      'outcome', 'STORAGE_ERROR',
      'reason', 'Mutation authorization consumption failed.'
    );

end;

$function$;


/*
 * ============================================================
 * 11. EXECUTION PRIVILEGE BOUNDARY
 * ============================================================
 *
 * PostgreSQL functions receive EXECUTE privilege for PUBLIC
 * by default.
 *
 * This RPC is a privileged persistence boundary and MUST NOT
 * be callable by arbitrary database clients.
 *
 * The intended server-side role will be granted EXECUTE only
 * after the runtime role boundary has been explicitly verified.
 */

revoke execute
on function public.consume_mutation_authorization(text)
from public;


/*
 * ============================================================
 * 12. SECURITY BOUNDARY
 * ============================================================
 *
 * SECURITY DEFINER requires explicit execution privileges.
 *
 * No PUBLIC execution privilege is granted here.
 *
 * The final production deployment MUST explicitly grant EXECUTE
 * only to the intended server-side execution role.
 *
 * The appropriate role is intentionally NOT hard-coded in this
 * implementation until the Supabase runtime role boundary has
 * been verified.
 */


/*
 * ============================================================
 * 12. SECURITY NOTES
 * ============================================================
 *
 * search_path is explicitly constrained.
 *
 * No dynamic SQL is used.
 *
 * The function does not:
 *
 * - create authorization decisions
 * - elevate permissions
 * - approve mutations
 * - modify requester identity
 * - modify authorization identity
 * - modify integrity
 * - modify approval provenance
 * - modify action
 * - modify target
 * - modify resource
 *
 * The only lifecycle mutation performed by this function is:
 *
 *     issued -> consumed
 *
 * The atomic UPDATE is the sole success path.
 *
 * The diagnostic SELECT after a failed UPDATE cannot grant
 * consumption.
 */

