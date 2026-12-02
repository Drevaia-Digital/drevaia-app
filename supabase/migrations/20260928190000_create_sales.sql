-- DREVAIA Sales Ledger
-- Purpose: normalized commercial events from Payhip and Hotmart.
-- Internal backend table. No client-facing access.

create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),

  source text not null
    check (source in ('payhip', 'hotmart')),

  external_transaction_id text not null,
  external_event_id text,

  product_id text,
  product_name text,

  buyer_email text,

  amount numeric(12,2),
  currency text,

  status text not null
    check (status in (
      'paid',
      'refunded',
      'chargeback',
      'canceled',
      'pending',
      'failed'
    )),

  occurred_at timestamptz not null,
  raw_event jsonb not null,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists sales_source_transaction_uidx
  on public.sales (source, external_transaction_id);

create unique index if not exists sales_source_event_uidx
  on public.sales (source, external_event_id)
  where external_event_id is not null;

create index if not exists sales_source_idx
  on public.sales (source);

create index if not exists sales_status_idx
  on public.sales (status);

create index if not exists sales_occurred_at_idx
  on public.sales (occurred_at desc);

alter table public.sales enable row level security;

revoke all on table public.sales from anon;
revoke all on table public.sales from authenticated;

grant all on table public.sales to service_role;

comment on table public.sales is
  'Internal normalized sales ledger for Payhip and Hotmart commercial events.';