-- ============================================================================
-- DREVAIA OS — Mutation Authorization Atomic Consumption
-- Version: v0.8.14
-- Purpose: Atomic issued -> consumed transition
--
-- SECURITY BOUNDARY
-- - SECURITY DEFINER is used only for the atomic persistence operation.
-- - search_path is explicitly fixed.
-- - EXECUTE is revoked from PUBLIC.
-- - No client-facing execution privilege is granted.
-- - The database does not make authorization decisions.
-- - The function only consumes an already-issued authorization artifact.
-- ============================================================================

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
  v_existing public.mutation_authorizations%rowtype;
begin
  if p_authorization_id is null
     or length(btrim(p_authorization_id)) = 0 then
    return jsonb_build_object(
      'consumed', false,
      'outcome', 'INVALID_STATE',
      'reason', 'authorization_id is required'
    );
  end if;

  update public.mutation_authorizations
     set status = 'consumed'
   where authorization_id = p_authorization_id
     and status = 'issued'
     and (
       expires_at is null
       or expires_at > current_timestamp
     )
  returning *
    into v_authorization;

  if found then
    return jsonb_build_object(
      'consumed', true,
      'outcome', 'CONSUMED',
      'authorization', to_jsonb(v_authorization)
    );
  end if;

  select *
    into v_existing
    from public.mutation_authorizations
   where authorization_id = p_authorization_id;

  if not found then
    return jsonb_build_object(
      'consumed', false,
      'outcome', 'NOT_FOUND'
    );
  end if;

  if v_existing.status = 'consumed' then
    return jsonb_build_object(
      'consumed', false,
      'outcome', 'ALREADY_CONSUMED'
    );
  end if;

  if v_existing.status = 'expired'
     or (
       v_existing.status = 'issued'
       and v_existing.expires_at is not null
       and v_existing.expires_at <= current_timestamp
     ) then
    return jsonb_build_object(
      'consumed', false,
      'outcome', 'EXPIRED'
    );
  end if;

  if v_existing.status = 'revoked' then
    return jsonb_build_object(
      'consumed', false,
      'outcome', 'REVOKED'
    );
  end if;

  return jsonb_build_object(
    'consumed', false,
    'outcome', 'INVALID_STATE'
  );

exception
  when others then
    return jsonb_build_object(
      'consumed', false,
      'outcome', 'STORAGE_ERROR'
    );
end;
$function$;

revoke execute
on function public.consume_mutation_authorization(text)
from public;

comment on function public.consume_mutation_authorization(text) is
  'DREVAIA OS v0.8.14 atomic mutation authorization consumption. Storage operation only; authorization decisions remain outside PostgreSQL.';
