-- BHPP-CGGC HSE additive security + user metadata + office broadcast migration
-- Run ONCE in Supabase SQL Editor after the existing base schema.
-- No existing records are deleted or rewritten.

alter table public.profiles
  add column if not exists approval_status text not null default 'pending',
  add column if not exists assigned_site_ids text[] not null default '{}',
  add column if not exists phone text,
  add column if not exists avatar_url text;

-- Preserve access for the existing root Admin when this column is first added.
update public.profiles set approval_status = 'approved'
where role = 'admin' and approval_status = 'pending';

alter table public.profiles
  drop constraint if exists profiles_approval_status_check;
alter table public.profiles
  add constraint profiles_approval_status_check
  check (approval_status in ('pending','approved','rejected','disabled'));

create or replace function public.is_hse_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin' and p.approval_status = 'approved');
$$;

create or replace function public.is_hse_office()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p
    where p.id = auth.uid()
      and p.role in ('admin','hse_manager','office_user')
      and p.approval_status = 'approved');
$$;

create or replace function public.hse_user_approved()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p
    where p.id = auth.uid() and p.approval_status = 'approved'
      and p.role in ('admin','hse_manager','office_user','site_officer','reporter'));
$$;

create or replace function public.hse_user_has_site(p_site_id text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p
    where p.id = auth.uid() and p.approval_status = 'approved'
      and p_site_id = any(coalesce(p.assigned_site_ids, '{}'::text[])));
$$;

-- Profiles: users read their own profile; approved office users can see directory;
-- only root Admin can change role, approval, assigned sites and profile metadata.
drop policy if exists profiles_read_own on public.profiles;
drop policy if exists profiles_update_admin on public.profiles;
drop policy if exists profiles_read_self_or_office on public.profiles;
drop policy if exists profiles_update_root_admin on public.profiles;
create policy profiles_read_self_or_office on public.profiles
for select to authenticated
using (id = auth.uid() or public.is_hse_office());
create policy profiles_update_root_admin on public.profiles
for update to authenticated
using (public.is_hse_admin()) with check (public.is_hse_admin());

-- HSE records: office sees all. Site users see records they created in assigned sites.
-- A site user cannot insert/update another user's record or another site's record.
drop policy if exists hse_records_select_authorized on public.hse_records;
drop policy if exists hse_records_insert_staff on public.hse_records;
drop policy if exists hse_records_update_staff on public.hse_records;
drop policy if exists hse_records_delete_admin on public.hse_records;
create policy hse_records_select_site_scoped on public.hse_records
for select to authenticated
using (
  public.is_hse_office()
  or (public.hse_user_approved()
      and created_by = auth.uid()
      and public.hse_user_has_site(coalesce(site_id, record->>'siteId', record->>'site_id')))
);
create policy hse_records_insert_site_scoped on public.hse_records
for insert to authenticated
with check (
  public.hse_user_approved()
  and created_by = auth.uid()
  and (public.is_hse_office()
       or public.hse_user_has_site(coalesce(site_id, record->>'siteId', record->>'site_id')))
);
create policy hse_records_update_site_scoped on public.hse_records
for update to authenticated
using (
  public.is_hse_office()
  or (public.hse_user_approved()
      and created_by = auth.uid()
      and public.hse_user_has_site(coalesce(site_id, record->>'siteId', record->>'site_id')))
)
with check (
  public.is_hse_office()
  or (public.hse_user_approved()
      and created_by = auth.uid()
      and public.hse_user_has_site(coalesce(site_id, record->>'siteId', record->>'site_id')))
);
create policy hse_records_delete_root_admin on public.hse_records
for delete to authenticated using (public.is_hse_admin());

-- Office announcements / broadcasts. No client-side service-role key is used.
create table if not exists public.hse_messages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  target_all boolean not null default false,
  target_site_ids text[] not null default '{}',
  target_user_ids uuid[] not null default '{}',
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);
alter table public.hse_messages enable row level security;
drop policy if exists hse_messages_read_targeted on public.hse_messages;
drop policy if exists hse_messages_insert_office on public.hse_messages;
create policy hse_messages_read_targeted on public.hse_messages
for select to authenticated
using (
  public.is_hse_office()
  or (public.hse_user_approved() and (
    target_all
    or auth.uid() = any(target_user_ids)
    or exists (select 1 from public.profiles p
      where p.id = auth.uid()
        and coalesce(p.assigned_site_ids, '{}'::text[]) && target_site_ids)
  ))
);
create policy hse_messages_insert_office on public.hse_messages
for insert to authenticated
with check (public.is_hse_office() and created_by = auth.uid());

create table if not exists public.hse_message_reads (
  message_id uuid not null references public.hse_messages(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (message_id, user_id)
);
alter table public.hse_message_reads enable row level security;
drop policy if exists hse_message_reads_select_self_or_office on public.hse_message_reads;
drop policy if exists hse_message_reads_insert_self on public.hse_message_reads;
create policy hse_message_reads_select_self_or_office on public.hse_message_reads
for select to authenticated using (user_id = auth.uid() or public.is_hse_office());
create policy hse_message_reads_insert_self on public.hse_message_reads
for insert to authenticated with check (user_id = auth.uid() and public.hse_user_approved());

create index if not exists hse_messages_created_at_idx on public.hse_messages(created_at desc);
create index if not exists hse_message_reads_user_idx on public.hse_message_reads(user_id, read_at desc);

-- IMPORTANT: this migration does not enable SMS/phone OTP or push notifications.
-- Configure a supported SMS provider and push service separately before advertising those features.

-- Preserve the original report owner and site when Office users process a report.
-- Office roles may reply/update action details, but must not reassign ownership or
-- move a record into another site's data scope. Only the root Admin may do so.
create or replace function public.guard_hse_record_identity()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
declare
  old_owner text;
  new_owner text;
  old_site text;
  new_site text;
begin
  if public.is_hse_admin() then
    return new;
  end if;

  old_owner := coalesce(old.created_by::text, old.record->>'createdBy', old.record->>'created_by');
  new_owner := coalesce(new.created_by::text, new.record->>'createdBy', new.record->>'created_by');
  old_site := coalesce(old.site_id, old.record->>'siteId', old.record->>'site_id');
  new_site := coalesce(new.site_id, new.record->>'siteId', new.record->>'site_id');

  if old_owner is distinct from new_owner then
    raise exception 'HSE record ownership can only be changed by the root Admin';
  end if;
  if old_site is distinct from new_site then
    raise exception 'HSE record site assignment can only be changed by the root Admin';
  end if;
  return new;
end;
$$;

drop trigger if exists hse_records_guard_identity on public.hse_records;
create trigger hse_records_guard_identity
before update on public.hse_records
for each row execute function public.guard_hse_record_identity();
