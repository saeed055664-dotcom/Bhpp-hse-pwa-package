-- Run once in the EXISTING BHPP-CGGC-HSE Supabase SQL Editor.
-- The main v24.8.1 migration has already been applied. Do NOT rerun it.
-- This only ensures the private evidence bucket exists for image uploads.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'hse-evidence',
  'hse-evidence',
  false,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = false;

select id, name, public, file_size_limit
from storage.buckets
where id = 'hse-evidence';
