create extension if not exists "pgcrypto";

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  owner_token text unique not null default encode(gen_random_bytes(32), 'hex'),
  couple_name text,
  bride_name text,
  groom_name text,
  wedding_date timestamptz,
  venue_name text,
  venue_address text,
  greeting_message text,
  theme text default 'classic-ivory',
  cover_image_url text,
  plan text default 'free',
  created_at timestamptz default now()
);

alter table public.events
  add column if not exists owner_token text unique not null default encode(gen_random_bytes(32), 'hex');

create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references public.events(id) on delete cascade,
  guest_name text not null,
  status text not null check (status in ('attending', 'declined', 'unsure')),
  plus_one_count integer default 0,
  meal_option text,
  message text,
  created_at timestamptz default now()
);

create index if not exists responses_event_id_idx on public.responses(event_id);
create index if not exists responses_created_at_idx on public.responses(created_at desc);

alter table public.events enable row level security;
alter table public.responses enable row level security;

grant usage on schema public to anon;
grant select, insert on public.events to anon;
grant select, insert on public.responses to anon;

drop policy if exists "MVP public events select" on public.events;
create policy "MVP public events select"
  on public.events
  for select
  to anon
  using (true);

drop policy if exists "MVP public events insert" on public.events;
create policy "MVP public events insert"
  on public.events
  for insert
  to anon
  with check (true);

drop policy if exists "MVP public responses select" on public.responses;
create policy "MVP public responses select"
  on public.responses
  for select
  to anon
  using (true);

drop policy if exists "MVP public responses insert" on public.responses;
create policy "MVP public responses insert"
  on public.responses
  for insert
  to anon
  with check (true);
