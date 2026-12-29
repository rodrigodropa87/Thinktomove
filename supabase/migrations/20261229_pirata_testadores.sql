create table public.pirata_testadores (
  email text primary key check (email = lower(btrim(email)) and email like '%_@_%'),
  nick text,
  criado_em timestamptz not null default now()
);
alter table public.pirata_testadores enable row level security;
revoke all on public.pirata_testadores from anon, authenticated;
grant select, insert, update, delete on public.pirata_testadores to authenticated;
create policy "admin cuida dos testadores" on public.pirata_testadores for all to authenticated using (public.is_admin()) with check (public.is_admin());
create or replace function public.pirata_pode_testar() returns boolean
language sql stable security definer set search_path to ''
as $$ select public.pirata_da_equipe() or exists (
  select 1 from public.pirata_testadores t join auth.users u on lower(u.email) = t.email where u.id = auth.uid()) $$;
revoke all on function public.pirata_pode_testar() from public, anon;
grant execute on function public.pirata_pode_testar() to authenticated;
