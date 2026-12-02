-- Driver Day Ledger: database schema for Supabase.
-- Run this once in Supabase Dashboard > SQL Editor > New query > paste > Run.

-- Every trip, expense, debt payment, college saving and Uber adjustment is one row.
create table if not exists public.entries (
  id        text primary key,
  user_id   uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day       date not null,                -- work day (a trip at 2am counts for the day before)
  ts        bigint not null,              -- time in milliseconds since 1970
  t         text not null check (t in ('trip','exp','debt','save','payout','payuber','uber')),
  pay       text check (pay in ('cash','card')),
  fare      numeric,                      -- what the rider paid (EGP)
  fee       numeric,                      -- Uber's real fee when known (from the Uber API), else null
  km        numeric,
  mins      numeric,
  tip       numeric,
  count     integer,
  cat       text,                         -- expense category, or Uber payment category
  amt       numeric,
  source    text not null default 'manual' check (source in ('manual','uber_api','uber_csv')),
  uber_id   text,                         -- Uber trip/payment id, used to avoid importing twice
  created_at timestamptz not null default now(),
  unique (user_id, uber_id)
);
create index if not exists entries_user_day on public.entries (user_id, day);

-- One row of settings per person (daily debt, college fees, Uber fee %, ...).
create table if not exists public.settings (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Uber connection status the app may read (no tokens here).
create table if not exists public.uber_status (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  connected  boolean not null default false,
  last_sync  timestamptz,
  last_error text,
  updated_at timestamptz not null default now()
);

-- Uber tokens and OAuth state: only the server functions can touch these.
create table if not exists public.uber_tokens (
  user_id       uuid primary key references auth.users(id) on delete cascade,
  access_token  text not null,
  refresh_token text,
  expires_at    timestamptz not null,
  scope         text,
  updated_at    timestamptz not null default now()
);
create table if not exists public.uber_oauth_states (
  state      text primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Row Level Security: each person sees and changes only their own rows.
alter table public.entries            enable row level security;
alter table public.settings           enable row level security;
alter table public.uber_status        enable row level security;
alter table public.uber_tokens        enable row level security;  -- no policies = app can't read tokens
alter table public.uber_oauth_states  enable row level security;  -- no policies = app can't read states

drop policy if exists "own entries" on public.entries;
create policy "own entries" on public.entries
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "own settings" on public.settings;
create policy "own settings" on public.settings
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "read own uber status" on public.uber_status;
create policy "read own uber status" on public.uber_status
  for select using (user_id = auth.uid());

-- Table permissions: signed-in users reach their own rows (through the policies above); anonymous visitors reach nothing.
revoke all on public.entries, public.settings, public.uber_status, public.uber_tokens, public.uber_oauth_states from anon;
revoke all on public.uber_tokens, public.uber_oauth_states from authenticated;
grant select, insert, update, delete on public.entries, public.settings to authenticated;
grant select on public.uber_status to authenticated;
