-- Run after SECURITY-AND-MESSAGING-MIGRATION-v25.8.sql in the EXISTING Supabase project.
-- The original base migration has already been applied. Do NOT rerun the base migration.
-- This ensures the private evidence bucket supports the image and video formats
-- accepted by the application. Images are compressed to <= 8 MB; videos are
-- limited by the app to 20 MB. The bucket limit is therefore set to 20 MB.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'hse-evidence',
  'hse-evidence',
  false,
  20971520,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm']
)
on conflict (id) do update
set public = false,
    file_size_limit = 20971520,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm'];

select id, name, public, file_size_limit
from storage.buckets
where id = 'hse-evidence';


-- Private evidence access follows the record ownership model:
-- record owner + approved Office roles can read evidence; only approved users
-- can upload, and Office can upload evidence into the original record owner's folder.
drop policy if exists hse_evidence_select_authorized on storage.objects;
create policy hse_evidence_select_authorized on storage.objects
for select to authenticated
using (
  bucket_id = 'hse-evidence'
  and (
    public.is_hse_office()
    or (
      public.hse_user_approved()
      and (storage.foldername(name))[1] = auth.uid()::text
    )
  )
);

drop policy if exists hse_evidence_insert_authorized on storage.objects;
create policy hse_evidence_insert_authorized on storage.objects
for insert to authenticated
with check (
  bucket_id = 'hse-evidence'
  and public.hse_user_approved()
  and (
    public.is_hse_office()
    or (storage.foldername(name))[1] = auth.uid()::text
  )
);

drop policy if exists hse_evidence_update_authorized on storage.objects;
create policy hse_evidence_update_authorized on storage.objects
for update to authenticated
using (
  bucket_id = 'hse-evidence'
  and public.hse_user_approved()
  and (
    public.is_hse_office()
    or (storage.foldername(name))[1] = auth.uid()::text
  )
)
with check (
  bucket_id = 'hse-evidence'
  and public.hse_user_approved()
  and (
    public.is_hse_office()
    or (storage.foldername(name))[1] = auth.uid()::text
  )
);

drop policy if exists hse_evidence_delete_authorized on storage.objects;
create policy hse_evidence_delete_authorized on storage.objects
for delete to authenticated
using (
  bucket_id = 'hse-evidence'
  and public.hse_user_approved()
  and (
    public.is_hse_office()
    or (storage.foldername(name))[1] = auth.uid()::text
  )
);


-- Review all storage.objects policies after setup. Existing permissive policies
-- can combine with these policies and broaden access through PostgreSQL's OR rules.
select policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'storage' and tablename = 'objects'
order by policyname;
