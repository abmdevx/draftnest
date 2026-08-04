-- Run this once in your Supabase project's SQL Editor
-- (Project -> SQL Editor -> New query -> paste -> Run).

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null default 'Untitled document',
  content jsonb not null default '{"type":"doc","content":[{"type":"paragraph"}]}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep updated_at fresh on every UPDATE.
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists documents_set_updated_at on public.documents;
create trigger documents_set_updated_at
  before update on public.documents
  for each row
  execute function public.set_updated_at();

-- Row Level Security. This starter app has no auth, so we allow public
-- read/write for the demo. Tighten this before shipping to production
-- (e.g. scope by `auth.uid()` on a `user_id` column).
alter table public.documents enable row level security;

drop policy if exists "Public read access" on public.documents;
create policy "Public read access"
  on public.documents for select
  using (true);

drop policy if exists "Public insert access" on public.documents;
create policy "Public insert access"
  on public.documents for insert
  with check (true);

drop policy if exists "Public update access" on public.documents;
create policy "Public update access"
  on public.documents for update
  using (true)
  with check (true);

drop policy if exists "Public delete access" on public.documents;
create policy "Public delete access"
  on public.documents for delete
  using (true);