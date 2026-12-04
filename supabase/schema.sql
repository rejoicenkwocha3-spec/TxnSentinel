-- TxnSentinel schema (all objects prefixed ts_ so it can share a Supabase project with other apps). Run once in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.ts_profiles (
  id uuid primary key references auth.users on delete cascade,
  email text, full_name text, company text,
  created_at timestamptz not null default now()
);
create table if not exists public.ts_admins (email text primary key);
create table if not exists public.ts_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, field text not null check (field in ('amount','country','channel','sender','beneficiary')),
  operator text not null check (operator in ('gt','lt','eq','in')), value text not null,
  score int not null check (score between 1 and 1000), enabled boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.ts_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  external_id text, amount numeric(18,2) not null, currency text not null default 'USD',
  sender text not null, beneficiary text not null, country text not null, ip_country text,
  channel text not null default 'transfer', device text not null default 'trusted',
  new_beneficiary boolean not null default false,
  occurred_at timestamptz not null default now(),
  score int not null, decision text not null check (decision in ('approve','review','block')),
  signals jsonb not null default '[]', created_at timestamptz not null default now()
);
create index if not exists ts_tx_user_time on public.ts_transactions (user_id, created_at desc);
create index if not exists ts_tx_sender on public.ts_transactions (user_id, sender, occurred_at desc);
create table if not exists public.ts_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  transaction_id uuid not null references public.ts_transactions on delete cascade,
  severity text not null check (severity in ('low','medium','high')),
  status text not null default 'open' check (status in ('open','dismissed','escalated')),
  reason text, created_at timestamptz not null default now()
);
create table if not exists public.ts_cases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  alert_id uuid references public.ts_alerts on delete set null,
  transaction_id uuid references public.ts_transactions on delete set null,
  title text not null, status text not null default 'open' check (status in ('open','investigating','closed')),
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  assignee text, summary text, created_at timestamptz not null default now()
);
create table if not exists public.ts_case_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  case_id uuid not null references public.ts_cases on delete cascade,
  body text not null, created_at timestamptz not null default now()
);
create table if not exists public.ts_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')),
  status text not null default 'pending' check (status in ('pending','active','cancelled')),
  payment_reference text, created_at timestamptz not null default now(), activated_at timestamptz
);
create table if not exists public.ts_contact_messages (
  id uuid primary key default gen_random_uuid(), name text, email text, message text,
  created_at timestamptz not null default now()
);

-- Row level security: every user sees only their own rows.
do $$ declare t text; begin
  foreach t in array array['ts_rules','ts_transactions','ts_alerts','ts_cases','ts_case_notes'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

alter table public.ts_profiles enable row level security;
drop policy if exists "own profile" on public.ts_profiles;
create policy "own profile" on public.ts_profiles for all using (id = auth.uid()) with check (id = auth.uid());

alter table public.ts_subscriptions enable row level security;
drop policy if exists "read own subs" on public.ts_subscriptions;
create policy "read own subs" on public.ts_subscriptions for select using (user_id = auth.uid());
drop policy if exists "request pending sub" on public.ts_subscriptions;
create policy "request pending sub" on public.ts_subscriptions for insert with check (user_id = auth.uid() and status = 'pending');

alter table public.ts_contact_messages enable row level security;
drop policy if exists "anyone can contact" on public.ts_contact_messages;
create policy "anyone can contact" on public.ts_contact_messages for insert with check (true);

alter table public.ts_admins enable row level security;  -- no policies: invisible to clients

-- NOTE: no trigger on auth.users is created, so other apps sharing this project are unaffected.
-- Profiles are created lazily by the app (Settings page).

-- Trusted activation: only emails listed in public.ts_admins can activate a plan
-- (call after verifying the payment in your Selar dashboard).
create or replace function public.admin_activate_subscription(sub_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.ts_admins where email = auth.jwt()->>'email') then
    raise exception 'not authorised';
  end if;
  update public.ts_subscriptions set status = 'cancelled' where user_id = (select user_id from public.ts_subscriptions where id = sub_id) and status = 'active';
  update public.ts_subscriptions set status = 'active', activated_at = now() where id = sub_id;
end $$;
revoke all on function public.admin_activate_subscription(uuid) from public, anon;
grant execute on function public.admin_activate_subscription(uuid) to authenticated;

create or replace function public.admin_pending_subscriptions() returns table (id uuid, email text, plan text, payment_reference text, created_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.ts_admins a where a.email = auth.jwt()->>'email') then raise exception 'not authorised'; end if;
  return query select s.id, p.email::text, s.plan, s.payment_reference, s.created_at from public.ts_subscriptions s join auth.users p on p.id = s.user_id where s.status = 'pending' order by s.created_at;
end $$;
revoke all on function public.admin_pending_subscriptions() from public, anon;
grant execute on function public.admin_pending_subscriptions() to authenticated;

-- To make yourself an admin:  insert into public.ts_admins values ('you@example.com');
