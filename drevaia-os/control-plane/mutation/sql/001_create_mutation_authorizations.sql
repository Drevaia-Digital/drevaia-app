/*
 * DREVAIA OS
 * Mutation Authorization Persistence
 * PostgreSQL Migration v0.8.12
 *
 * PURPOSE
 * -------
 * Establish the persistent storage boundary for mutation
 * authorizations.
 *
 * IMPORTANT
 * ---------
 * This migration creates NEW infrastructure only.
 *
 * It does NOT:
 * - modify existing DREVAIA tables
 * - modify existing RLS policies
 * - create authorization decisions
 * - grant mutation authority
 * - execute mutations
 *
 * The database is persistence infrastructure.
 * The Authorization Engine remains the authority.
 */


/*
 * ============================================================
 * 1. ENUMS
 * ============================================================
 *
 * The authorization lifecycle is intentionally bounded.
 */

create type public.mutation_authorization_status as enum (
  'issued',
  'active',
  'consumed',
  'expired',
  'revoked'
);


/*
 * ============================================================
 * 2. TABLE
 * ============================================================
 */

create table public.mutation_authorizations (
  authorization_id text primary key,

  proposal_id text not null,

  requester_id text not null,

  requester_actor_type text not null,

  authorized_by text not null,

  authorized_actor_type text not null,

  approval jsonb not null,

  action text not null,

  target_type text not null,

  target_id text not null,

  resource_type text not null,

  integrity jsonb not null,

  issued_at timestamptz not null,

  expires_at timestamptz null,

  constraints jsonb not null,

  status public.mutation_authorization_status not null
    default 'issued'
);


/*
 * ============================================================
 * 3. STRUCTURAL CONSTRAINTS
 * ============================================================
 *
 * These constraints protect structural integrity.
 *
 * They do NOT make authorization decisions.
 */


/*
 * Actor types are bounded to the domain vocabulary.
 */

alter table public.mutation_authorizations
add constraint mutation_authorizations_requester_actor_type_check
check (
  requester_actor_type in (
    'human',
    'agent',
    'system'
  )
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_authorized_actor_type_check
check (
  authorized_actor_type in (
    'human',
    'agent',
    'system'
  )
);


/*
 * Authorization identity fields must not be blank.
 */

alter table public.mutation_authorizations
add constraint mutation_authorizations_authorization_id_not_blank
check (
  length(trim(authorization_id)) > 0
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_proposal_id_not_blank
check (
  length(trim(proposal_id)) > 0
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_requester_id_not_blank
check (
  length(trim(requester_id)) > 0
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_authorized_by_not_blank
check (
  length(trim(authorized_by)) > 0
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_target_id_not_blank
check (
  length(trim(target_id)) > 0
);


/*
 * ============================================================
 * 4. INTEGRITY STRUCTURE
 * ============================================================
 *
 * The integrity object must preserve the SHA-256 binding
 * produced by the Mutation Integrity Engine.
 *
 * The database stores the binding.
 * It does not calculate authorization integrity.
 */

alter table public.mutation_authorizations
add constraint mutation_authorizations_integrity_algorithm_check
check (
  integrity ->> 'algorithm' = 'SHA-256'
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_integrity_fingerprint_check
check (
  length(trim(integrity ->> 'fingerprint')) > 0
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_integrity_payload_check
check (
  integrity ? 'payload'
);


/*
 * ============================================================
 * 5. APPROVAL STRUCTURE
 * ============================================================
 */

alter table public.mutation_authorizations
add constraint mutation_authorizations_approval_id_check
check (
  length(trim(approval ->> 'approvalId')) > 0
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_approval_actor_check
check (
  approval ->> 'approvedActorType' in (
    'human',
    'agent',
    'system'
  )
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_approval_provenance_check
check (
  length(trim(approval ->> 'approvedBy')) > 0
);

alter table public.mutation_authorizations
add constraint mutation_authorizations_approval_timestamp_check
check (
  length(trim(approval ->> 'approvedAt')) > 0
);


/*
 * ============================================================
 * 6. CONSTRAINTS COLLECTION
 * ============================================================
 *
 * The authorization engine produces an immutable constraints
 * collection. PostgreSQL preserves it as JSONB.
 */

alter table public.mutation_authorizations
add constraint mutation_authorizations_constraints_array_check
check (
  jsonb_typeof(constraints) = 'array'
);


/*
 * ============================================================
 * 7. TEMPORAL VALIDITY
 * ============================================================
 *
 * Expiration must occur after issuance when supplied.
 *
 * This protects obviously invalid records.
 *
 * Atomic consumption will additionally evaluate expiration
 * during the consumption operation itself.
 */

alter table public.mutation_authorizations
add constraint mutation_authorizations_expiration_after_issue_check
check (
  expires_at is null
  or expires_at > issued_at
);


/*
 * ============================================================
 * 8. INDEXES
 * ============================================================
 *
 * authorization_id is already indexed by the primary key.
 *
 * proposal_id supports authorization tracing.
 *
 * status + expires_at supports lifecycle maintenance and
 * future operational queries.
 */

create index mutation_authorizations_proposal_id_idx
on public.mutation_authorizations (proposal_id);

create index mutation_authorizations_status_expires_at_idx
on public.mutation_authorizations (status, expires_at);


/*
 * ============================================================
 * 9. RLS
 * ============================================================
 *
 * RLS is enabled as a defense-in-depth boundary.
 *
 * IMPORTANT:
 * No client-facing policy is created here.
 *
 * Therefore direct access remains denied by default once RLS
 * is enabled, unless a future explicitly authorized server-side
 * path is introduced.
 */

alter table public.mutation_authorizations enable row level security;


/*
 * ============================================================
 * 10. ATOMIC CONSUMPTION
 * ============================================================
 *
 * NO RPC/function is created in v0.8.12.
 *
 * The exact atomic consumption mechanism will be introduced
 * only after this schema passes independent validation.
 *
 * Required future semantic operation:
 *
 *     issued -> consumed
 *
 * conditioned atomically on:
 *
 *     authorization_id
 *     status = issued
 *     expiration validity
 *
 * No SELECT-then-UPDATE authorization pattern is permitted.
 */


/*
 * ============================================================
 * 11. SECURITY BOUNDARY
 * ============================================================
 *
 * The database MUST NOT:
 *
 * - decide whether a mutation is authorized
 * - elevate REVIEW to APPROVE
 * - manufacture approvals
 * - alter integrity bindings
 * - alter requester identity
 * - alter authorization identity
 * - bypass the Authorization Engine
 *
 * PostgreSQL is persistence + concurrency control.
 */