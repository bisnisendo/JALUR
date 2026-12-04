-- Gambar kerja (menu Daftar Project). Jalankan sekali di Supabase → SQL Editor.
-- Bucket privat: file PDF atau gambar, maks. 20 MB. Hanya admin yang boleh mengunggah/mengubah/menghapus,
-- semua pengguna yang sudah login (admin & staff) boleh melihat.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gambar-kerja', 'gambar-kerja', false, 20971520, array['application/pdf','image/jpeg','image/png','image/webp'])
on conflict (id) do update
  set public = false, file_size_limit = 20971520,
      allowed_mime_types = array['application/pdf','image/jpeg','image/png','image/webp'];

drop policy if exists "gambar_kerja_select" on storage.objects;
create policy "gambar_kerja_select" on storage.objects
  for select to authenticated using (bucket_id = 'gambar-kerja');

drop policy if exists "gambar_kerja_insert" on storage.objects;
create policy "gambar_kerja_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'gambar-kerja' and public.is_admin());

drop policy if exists "gambar_kerja_update" on storage.objects;
create policy "gambar_kerja_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'gambar-kerja' and public.is_admin())
  with check (bucket_id = 'gambar-kerja' and public.is_admin());

drop policy if exists "gambar_kerja_delete" on storage.objects;
create policy "gambar_kerja_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'gambar-kerja' and public.is_admin());
