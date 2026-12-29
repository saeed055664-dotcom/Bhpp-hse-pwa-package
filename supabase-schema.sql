-- Run this once in Supabase Dashboard → SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'site_officer'
    check (role in ('admin','hse_manager','office_user','site_officer','reporter')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create table if not exists public.hse_records (
  id text primary key,
  record jsonb not null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.hse_records enable row level security;

create or replace function public.is_hse_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('admin','hse_manager','office_user','site_officer')
  );
$$;

create or replace function public.is_hse_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('admin','hse_manager')
  );
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    'reporter'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

drop policy if exists "profiles_read_own" on public.profiles;
create policy "profiles_read_own" on public.profiles
for select using (id = auth.uid() or public.is_hse_admin());

drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin" on public.profiles
for update using (public.is_hse_admin()) with check (public.is_hse_admin());

drop policy if exists "hse_records_select_authorized" on public.hse_records;
create policy "hse_records_select_authorized" on public.hse_records
for select using (public.is_hse_staff());

drop policy if exists "hse_records_insert_staff" on public.hse_records;
create policy "hse_records_insert_staff" on public.hse_records
for insert with check (public.is_hse_staff());

drop policy if exists "hse_records_update_staff" on public.hse_records;
create policy "hse_records_update_staff" on public.hse_records
for update using (public.is_hse_staff()) with check (public.is_hse_staff());

drop policy if exists "hse_records_delete_admin" on public.hse_records;
create policy "hse_records_delete_admin" on public.hse_records
for delete using (public.is_hse_admin());

create index if not exists hse_records_updated_at_idx on public.hse_records(updated_at desc);
