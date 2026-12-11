-- Jalankan sekali di Supabase: SQL Editor > New query > tempel semua > Run.

-- 1) Tabel isi web: tiap baris = satu bagian (site, projects, certs) dan status kunci PIN.
create table if not exists public.content (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

-- RLS dinyalakan dan SENGAJA tanpa policy: kunci publik (publishable/anon) tidak bisa
-- membaca atau menulis apa pun. Hanya server kita (kunci rahasia) yang bisa mengakses.
alter table public.content enable row level security;

-- 2) Penyimpanan gambar: bucket publik "portfolio" (siapa pun boleh MELIHAT gambarnya,
-- hanya server kita yang bisa MENGUNGGAH). Dibatasi 4 MB dan hanya JPG/PNG/WebP.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio', 'portfolio', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
