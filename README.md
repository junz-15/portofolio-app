# Portofolio Fazli (Next.js + Supabase + Vercel)

Web portofolio dengan halaman admin tersembunyi. Semua teks dan gambar bisa diubah langsung dari web,
tanpa menyentuh kode. Masuk admin: **ketuk logo F di pojok atas 2 kali**, lalu masukkan PIN 4 angka.

Semua layanan di bawah punya paket gratis. Waktu pasang sekitar 20 menit.

## Yang kamu butuhkan

- Akun GitHub (https://github.com)
- Akun Supabase (https://supabase.com), login pakai GitHub
- Akun Vercel (https://vercel.com), login pakai GitHub

## Langkah 1: Siapkan database di Supabase

1. Di Supabase klik **New project**. Isi nama bebas, buat password database (simpan), pilih region terdekat (misalnya Singapore), lalu **Create**.
2. Tunggu project siap. Buka **SQL Editor > New query**, tempel seluruh isi file `supabase-schema.sql`, klik **Run**.
   Ini membuat tabel isi web dan tempat penyimpanan gambar.
3. Ambil dua nilai yang dibutuhkan:
   - **Project URL**: tombol **Connect** di bagian atas dashboard, atau Project Settings.
   - **Secret key**: **Project Settings > API Keys**, tab **Publishable and secret API keys**, salin yang berawalan `sb_secret_`.
     Kalau project lamamu hanya punya kunci lama, tombol "Create new API keys" ada di halaman yang sama.
     Kunci `service_role` lama juga bisa dipakai (isi ke `SUPABASE_SECRET_KEY`).
   - Kunci rahasia ini jangan pernah ditaruh di GitHub, chat, atau screenshot.

## Langkah 2: Taruh kode di GitHub

Cara termudah lewat web:
1. Di GitHub klik **New repository**, beri nama (misalnya `portofolio`), pilih **Private**, lalu **Create**.
2. Klik **uploading an existing file**, seret SEMUA isi folder proyek ini (kecuali `node_modules` dan `.next` kalau ada), lalu **Commit changes**.

Atau lewat terminal:
```bash
git init
git add .
git commit -m "Portofolio pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/portofolio.git
git push -u origin main
```

## Langkah 3: Pasang di Vercel

1. Di Vercel klik **Add New > Project**, pilih repo `portofolio`, klik **Import**.
2. Framework otomatis terbaca **Next.js**. Buka bagian **Environment Variables** dan isi 4 nilai ini:

   | Nama | Isi |
   |---|---|
   | `SUPABASE_URL` | Project URL dari Langkah 1 |
   | `SUPABASE_SECRET_KEY` | kunci `sb_secret_...` dari Langkah 1 |
   | `ADMIN_PIN` | PIN pilihanmu, 4 angka (jangan 1234 atau 0000) |
   | `SESSION_SECRET` | teks acak panjang, minimal 16 karakter. Buat dengan `openssl rand -base64 32` atau pakai pembuat password di HP |

3. Klik **Deploy**. Setelah selesai kamu dapat alamat `https://nama-proyek.vercel.app`.
4. Alamat sendiri (domain): Vercel > Settings > Domains.

## Langkah 4: Coba

1. Buka alamat webnya. Tampil dengan isi contoh.
2. Ketuk logo **F** 2 kali cepat, masukkan PIN, panel admin terbuka.
3. Isi tab Profil, Foto, Proyek, Sertifikat, Kemampuan, Kontak, dan CV (unggah PDF maks. 4 MB, tombol Unduh CV muncul otomatis). Perubahan langsung tersimpan dan tampil ke semua pengunjung.

## Mengganti PIN

Vercel > proyek > Settings > Environment Variables > ubah `ADMIN_PIN` > **Redeploy** dari tab Deployments.

## Jalan di komputer sendiri

```bash
npm install
cp .env.example .env.local   # lalu isi nilainya
npm run dev                  # buka http://localhost:3000
```
Tanpa `SUPABASE_URL` dan kunci rahasia, web tetap jalan dengan isi contoh dan perubahan hanya tersimpan di memori
(unggah gambar tidak aktif). Cocok untuk melihat-lihat saja.

## Cara kerja keamanan (dan batasnya)

- PIN **dicek di server**, bukan di halaman. PIN tidak terlihat di kode, di sumber halaman, ataupun di GitHub (hanya ada di pengaturan Vercel).
- Salah 5 kali, web terkunci 15 menit. Kalau terulang: 1 jam, lalu 24 jam. Kunci berlaku untuk seluruh web, bukan per perangkat, jadi ganti IP tidak membantu penebak.
- Setelah masuk, kamu dapat sesi 2 jam (cookie HttpOnly). Semua rute admin membalas 404 kalau tidak ada sesi.
- Kunci rahasia Supabase hanya dipakai di server. Tabel dikunci (RLS), jadi kunci publik tidak bisa membaca atau menulis.
- Isi yang disimpan divalidasi: panjang dibatasi, gambar harus berupa alamat https hasil unggah, dan CV harus alamat https berakhiran .pdf.

Batas yang perlu kamu tahu:
- **PIN 4 angka itu lemah.** Hanya 10.000 kemungkinan. Pengamannya adalah kunci bertahap di atas. Kalau mau lebih kuat, ganti 4 jadi 6 di `lib/auth.js` (pola `\d{4}`), `app/api/admin/login/route.js`, dan `PIN_LEN` di `components/logic.js`.
- **Orang iseng bisa mengunci kamu keluar.** Dengan sengaja salah 5 kali, penebak bisa memicu kunci 15 menit atau lebih. Untuk membukanya sekarang: Supabase > Table Editor > tabel `content` > hapus baris `auth_state`.
- Ketuk logo 2 kali hanya menyembunyikan, bukan mengamankan. Siapa pun yang tahu triknya bisa melihat keypad. Yang menjaga adalah PIN dan kunci server.
- Gambar yang kamu unggah bisa dilihat siapa saja yang tahu alamat gambarnya (itu memang gunanya, supaya tampil di web).
- Project Supabase gratis bisa dijeda kalau lama tidak aktif. Kalau web kosong, buka dashboard Supabase dan lanjutkan project.

## Struktur singkat

Proyek ini Next.js (App Router) + React murni.

- `app/page.jsx`: server membaca isi web dari database lalu merender `<Portfolio />`.
- `components/Portfolio.jsx`: menyusun semua bagian halaman dan menyambungkan admin.
- `components/sections/`: satu komponen per bagian halaman (`Navbar`, `Hero`, `About`, `Projects` + `ProjectCard`, `Skills`, `Certificates`, `Contact`, `Footer`).
- `components/admin/`: `PinPad` (papan PIN), `AdminPanel` (panel edit) beserta `FieldInput`, `ItemRow`, `AdminBadge`. Daftar tab dan isian ada di `fields.js`.
- `hooks/useContent.js`: isi web di browser + simpan otomatis ke database.
- `hooks/useAdminSession.js`: ketuk logo 2x, PIN, masuk/keluar.
- `lib/format.js`: pengolah teks kecil (baris, daftar, tautan sosial). `lib/clientUpload.js`: unggah gambar/PDF dari browser.
- `lib/defaults.js`: isi contoh awal. `lib/validate.js`, `lib/store.js`, `lib/auth.js`: sisi server.
- `app/api/admin/*`: login PIN, sesi, simpan isi, unggah file.
- `app/globals.css`: animasi dan gaya global (navbar kaca, kartu, dan lain-lain).
- `supabase-schema.sql`: tabel dan penyimpanan file.

Gaya tiap elemen sengaja ditulis inline (`style={{...}}`) karena CSS global bergantung pada aturan itu.
Kalau mau memindahkannya ke CSS Modules atau Tailwind, lakukan per komponen dan cek tampilannya satu per satu.
