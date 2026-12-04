[README.md](https://github.com/user-attachments/files/35847648/README.md)
# JALUR - Produksi Manufactur

Aplikasi web untuk manajemen stok, project, RAP, belanja, timeline, absensi, dokumen (SOP, Form QC, Surat Jalan, Pengambilan Barang), dan investasi.

- **Front-end:** HTML/CSS/JavaScript statis, di-host di **Vercel** (otomatis terbit dari GitHub).
- **Backend:** **Supabase** (login, penyimpanan data, dan penyimpanan file/foto).
- **Peran:** `admin` (bisa mengubah data) dan `staff` (hanya melihat dan mencetak).

## Struktur folder

```
JALUR/
├─ index.html              Halaman utama + layar login + urutan pemuatan script
├─ absen.html              Halaman absen HP (tanpa login, lewat fungsi Supabase)
├─ diagnosa.html           Cek berkas, konfigurasi, dan koneksi ke server
├─ vercel.json             Pengaturan Vercel
├─ css/style.css           Seluruh tampilan
├─ img/                    Logo dan ikon
├─ supabase/               Skrip SQL untuk menyiapkan database
│   ├─ setup.sql           Tabel data, profil/peran, keamanan (jalankan pertama)
│   ├─ absen.sql           Fungsi absen HP
│   ├─ foto-material.sql   Penyimpanan foto material
│   ├─ data-master.sql     Penyimpanan foto KTP (menu Data), khusus admin
│   └─ gambar-kerja.sql    Penyimpanan gambar kerja (Daftar Project)
└─ js/
    ├─ config.js           URL dan kunci Supabase (kunci publishable saja)
    ├─ supabase.js         Membuat koneksi: window.db
    ├─ vendor/supabase.js  Library supabase-js (salinan lokal, cadangan CDN ada di index.html)
    ├─ app.js              INTI: ikon, daftar menu, data (S), fungsi bantu, nav/render/go, CRUD umum
    ├─ menu/               SATU FILE PER MENU (lihat tabel di bawah)
    ├─ mulai.js            Membuka halaman pertama. Harus dimuat paling akhir
    ├─ auth.js             Login, peran admin/staff, simpan dan muat data dari Supabase
    ├─ penawaran.js        Unggah PDF penawaran di Daftar Project
    ├─ gambar-kerja.js     Unggah, lihat, simpan, cetak gambar kerja (PDF/JPG/PNG/WEBP) di Daftar Project
    ├─ foto-material.js    Foto material (menu Material dan cetak Belanja)
    └─ _arsip/             Kode versi lama, tidak dimuat (cadangan saja)
```

## Isi folder `js/menu/`

| File | Menu di aplikasi |
|---|---|
| `dashboard.js` | Dashboard |
| `input-barang.js` | Input Barang (mesin form stok, dipakai juga oleh Output Barang) |
| `output-barang.js` | Output Barang (dan pendaftaran form Input/Output) |
| `data-stok.js` | Data Stok |
| `absensi.js` | Absensi Harian |
| `timeline.js` | Timeline |
| `daftar-project.js` | Daftar Project |
| `rap-awal.js` | RAP Awal (termasuk Input Tambahan) |
| `rap-final.js` | RAP Final |
| `belanja.js` | Belanja (termasuk Material Tambahan) |
| `material.js` | Material (mesin Data Master, dipakai juga oleh Jasa, Oprasional, Investasi) |
| `jasa.js` | Jasa |
| `oprasional.js` | Oprasional |
| `data.js` | Data (Suplayer, PIC, Tukang; PIC dan Tukang wajib lengkap termasuk KTP) |
| `sop.js` | SOP |
| `qc.js` | Form QC |
| `pengambilan-barang.js` | Form Pengambilan Barang |
| `surat-jalan.js` | Surat Jalan |
| `investasi.js` | Investasi |

## Urutan pemuatan script (di `index.html`)

Semua file `js/` berbagi satu lingkup global, jadi **urutannya penting**:

1. `config.js`, library supabase, `supabase.js`
2. `app.js` (inti)
3. File di `menu/`. Aturan urutan: `input-barang` sebelum `output-barang`, `timeline` sebelum `surat-jalan` dan `sop`, `material` sebelum `jasa`, `oprasional`, dan `investasi`
4. `mulai.js`
5. `auth.js`, `penawaran.js`, `gambar-kerja.js` (setelah `penawaran.js`), `foto-material.js`

### Menambah menu baru

1. Tambahkan menu di daftar `MENU` pada `js/app.js`.
2. Buat file baru di `js/menu/` berisi fungsi tampilan dan pengatur klik/ketik untuk menu itu. Ikuti pola file menu yang sudah ada.
3. Daftarkan di fungsi `render()` pada `js/app.js`.
4. Tambahkan satu baris `<script>` untuk file itu di `index.html`, **sebelum** `js/mulai.js`.

## Cara kerja data

- Seluruh data aplikasi disimpan sebagai satu baris JSON di tabel `public.app_state` (kolom `data`, `id = 1`).
- Admin: perubahan disimpan otomatis ke Supabase beberapa detik setelah diedit.
- Staff: hanya bisa membaca dan mencetak. Kolom isian dan tombol ubah dikunci.
- Peran disimpan di tabel `public.profiles`. Login memakai username, yang diubah menjadi `username@jalur.local` di Supabase.
- File disimpan di Supabase Storage (bucket privat `penawaran` dan `material`), dibuka lewat tautan sementara.

## Pemasangan dari awal

1. **Supabase:** buat project, lalu buka SQL Editor dan jalankan berurutan `supabase/setup.sql`, `supabase/absen.sql`, `supabase/foto-material.sql`, `supabase/data-master.sql`, dan `supabase/gambar-kerja.sql`.
2. **Pengguna:** tambahkan pengguna di Authentication → Users dengan email `username@jalur.local`, lalu isi peran (`admin` atau `staff`) di tabel `profiles`.
3. **Konfigurasi:** isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` (kunci *publishable/anon* saja) di `js/config.js`. Jangan pernah menaruh kunci `service_role` di sini.
4. **Library:** simpan file `supabase.js` dari `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js` ke `js/vendor/supabase.js`.
5. **Deploy:** hubungkan repo ini ke Vercel. Setiap commit ke `main` terbit otomatis. Setelah Vercel berstatus *Ready*, buka aplikasi dan tekan **Ctrl+Shift+R**.

## Menambah staff atau pengguna baru

1. Supabase → Authentication → Users → **Add user** dengan email `username@jalur.local` dan sandi.
2. Tambahkan baris di tabel `profiles` dengan username yang sama dan peran `staff` atau `admin`.
3. Masuk di aplikasi hanya dengan **username** (tanpa `@jalur.local`).

## Kalau ada masalah

- **Layar putih atau tidak bisa login:** buka `diagnosa.html` dan lihat bagian yang gagal. Di aplikasi, tekan F12 lalu buka tab Console dan Network.
- **Perubahan tidak muncul setelah deploy:** tunggu Vercel berstatus Ready, lalu tekan Ctrl+Shift+R.
- **Error `404` untuk file di `js/menu/`:** ada file menu yang belum terunggah ke GitHub.
- **Absen HP tidak jalan:** pastikan `supabase/absen.sql` sudah dijalankan.
- **Gambar kerja gagal diunggah:** pastikan `supabase/gambar-kerja.sql` sudah dijalankan dan Anda masuk sebagai admin.
- **Foto KTP gagal diunggah:** pastikan `supabase/data-master.sql` sudah dijalankan dan Anda masuk sebagai admin.
- **Foto material tidak muncul:** pastikan `supabase/foto-material.sql` sudah dijalankan.
