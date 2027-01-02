-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists public.items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key text not null,
  value jsonb not null,
  updated_at bigint not null,
  primary key (user_id, key)
);

-- Each signed-in person can only see and change their own rows.
alter table public.items enable row level security;

create policy "own rows" on public.items
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.items to authenticated;
