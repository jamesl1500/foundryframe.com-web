-- Online checkout: website packages bought on /checkout.
-- A row is written (status 'pending') before the client is sent to Stripe,
-- so an abandoned checkout still leaves the intake behind to follow up on.
-- The Stripe webhook moves it to 'paid'. Written and read server-side with
-- the service role key only: RLS is enabled with no policies.

create table if not exists public.website_orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'pending',
  -- Copied out of intake for the admin list and emails.
  contact_name text not null,
  email text not null,
  phone text,
  business_name text not null,
  foundation_id text not null,
  payment_plan text not null,
  term_months integer,
  -- The raw builder picks, the server-priced checkout plan, and the intake form.
  selection jsonb not null,
  plan jsonb not null,
  intake jsonb not null,
  -- Object path in the private 'checkout-logos' storage bucket.
  logo_path text,
  -- Whole dollars before any coupon; amount_paid_cents is what Stripe actually charged.
  due_today integer not null default 0,
  monthly_amount integer not null default 0,
  amount_paid_cents integer,
  promotion_code text,
  stripe_session_id text,
  stripe_customer_id text,
  stripe_subscription_id text,
  stripe_schedule_id text,
  paid_at timestamptz,
  email_sent boolean not null default false,
  source jsonb,
  admin_notes text,
  constraint website_orders_status_check
    check (status in ('pending', 'paid', 'in_progress', 'launched', 'expired', 'cancelled', 'refunded'))
);

create unique index if not exists website_orders_stripe_session_idx
  on public.website_orders (stripe_session_id)
  where stripe_session_id is not null;

create index if not exists website_orders_status_created_idx
  on public.website_orders (status, created_at desc);

create index if not exists website_orders_subscription_idx
  on public.website_orders (stripe_subscription_id)
  where stripe_subscription_id is not null;

create or replace function public.website_orders_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists website_orders_set_updated_at on public.website_orders;
create trigger website_orders_set_updated_at
  before update on public.website_orders
  for each row execute function public.website_orders_set_updated_at();

alter table public.website_orders enable row level security;

-- Logos uploaded at checkout. Private: the admin page and team email use
-- short-lived signed URLs. 4 MB cap matches LOGO_MAX_BYTES in the app.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'checkout-logos',
  'checkout-logos',
  false,
  4194304,
  array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'application/pdf']
)
on conflict (id) do nothing;
