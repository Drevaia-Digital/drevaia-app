-- Local proposal only: reconcile with the live Supabase schema before applying.
-- Extends the existing sales ledger; it does not create a second ledger.

alter table public.sales
  drop constraint if exists sales_source_check,
  drop constraint if exists sales_status_check;

alter table public.sales
  add constraint sales_source_check
    check (source in ('payhip', 'hotmart', 'mercado_pago')),
  add constraint sales_status_check
    check (status in (
      'paid', 'free', 'refunded', 'partially_refunded', 'disputed', 'chargeback',
      'canceled', 'pending', 'failed', 'expired', 'blocked'
    ));

alter table public.sales
  add column if not exists gross_amount numeric(12,2),
  add column if not exists provider_fee_details jsonb,
  add column if not exists net_amount numeric(12,2),
  add column if not exists amount_refunded numeric(12,2),
  add column if not exists provider_status text,
  add column if not exists status_updated_at timestamptz;

create table if not exists public.financial_provider_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null check (provider in ('payhip', 'hotmart', 'mercado_pago')),
  event_key text not null,
  external_event_id text,
  external_transaction_id text,
  event_type text not null,
  provider_status text,
  occurred_at timestamptz,
  received_at timestamptz not null default now(),
  verification_result text not null check (verification_result in ('verified')),
  processing_status text not null check (processing_status in ('received', 'processed', 'ignored', 'failed')),
  processing_error text,
  raw_event jsonb not null,
  sale_id uuid references public.sales(id) on delete set null,
  processed_at timestamptz,
  unique (provider, event_key)
);

create index if not exists financial_provider_events_transaction_idx
  on public.financial_provider_events (provider, external_transaction_id);
create index if not exists financial_provider_events_received_idx
  on public.financial_provider_events (received_at desc);

create table if not exists public.sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  line_key text not null,
  provider_product_id text,
  canonical_product_id text,
  product_name text,
  quantity integer check (quantity is null or quantity > 0),
  unique (sale_id, line_key)
);

create index if not exists sale_items_provider_product_idx
  on public.sale_items (provider_product_id);
create index if not exists sale_items_canonical_product_idx
  on public.sale_items (canonical_product_id);

create table if not exists public.provider_product_mappings (
  provider text not null check (provider in ('payhip', 'hotmart', 'mercado_pago')),
  provider_product_id text not null,
  canonical_product_id text not null,
  created_at timestamptz not null default now(),
  primary key (provider, provider_product_id)
);

alter table public.financial_provider_events enable row level security;
alter table public.sale_items enable row level security;
alter table public.provider_product_mappings enable row level security;

revoke all on table public.financial_provider_events from anon, authenticated;
revoke all on table public.sale_items from anon, authenticated;
revoke all on table public.provider_product_mappings from anon, authenticated;
grant all on table public.financial_provider_events to service_role;
grant all on table public.sale_items to service_role;
grant all on table public.provider_product_mappings to service_role;

comment on table public.financial_provider_events is
  'Private receipt and processing audit for verified Payhip, Hotmart, and Mercado Pago events.';
comment on table public.sale_items is
  'Provider-reported sale line items; canonical product IDs remain null until explicitly mapped.';
comment on table public.provider_product_mappings is
  'Explicit provider-to-DREVAIA product mappings; no mappings are assumed or seeded.';
