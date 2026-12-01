# Portofolio Pribadi — Muhammad Shabran

Aplikasi web portofolio editorial interaktif dan dwibahasa (**Bahasa Indonesia & Bahasa Inggris**) untuk **Muhammad Shabran** (Mahasiswa Sarjana Terapan D4 Teknik Informatika — Politeknik Negeri Malang). Dibangun dengan **Next.js (App Router)**, **TypeScript (`strict: true`)**, **Tailwind CSS**, dan **Lucide Icons**, siap langsung di-push ke GitHub dan di-deploy ke **Vercel**.

---

## Fitur Utama

- **Desain Editorial Crimson & Warm Paper**: Tipografi tegas (*Oswald*, *Plus Jakarta Sans*, dan *Playfair Display* italic) dengan kontras tinggi dan struktur *recruiter-friendly*.
- **Dukungan Dwibahasa Instan (`ID | EN`)**: Mengubah seluruh teks halaman, poin pencapaian, modal detail proyek, dan form kontak secara langsung tanpa *reload* (default: Bahasa Indonesia).
- **Etalase Proyek + Modal Detail Interaktif**: Menampilkan proyek **Roastmate** (Flutter + Machine Learning / Computer Vision + SQLite) dan **Magangin** (`https://magangin-site.web.id` — Full-Stack Web + SKPL/UML).
- **Pusat CV Cerdas (`ID` & `EN`)**: Mendukung pratinjau dan unduh PDF resmi dari `/public/cv/`, serta menyediakan *fallback* pratinjau CV ATS yang dapat dicetak/disimpan sebagai PDF jika file PDF belum diunggah.
- **Kontak Cepat + Copy-to-Clipboard**: Tombol salin sekali klik untuk lokasi, nomor WhatsApp, email, GitHub, LinkedIn, serta formulir pesan interaktif dengan validasi.

---

## 1. Menjalankan Proyek Secara Lokal

Pastikan Anda sudah menginstal **Node.js** (disarankan v20+ / v22+) dan **npm**.

```bash
# 1. Instal seluruh dependensi
npm install

# 2. Jalankan server pengembangan lokal
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk memeriksa kualitas kode sebelum *commit* atau *deploy*:

```bash
# Cek ESLint
npm run lint

# Cek TypeScript & build produksi
npm run build
```

---

## 2. Lokasi Menempatkan Aset Asli (`/public`)

Struktur aset statis berada di folder `public/`:

### A. Foto Profil & Pratinjau Proyek (`/public/images/`)
- `public/images/porto_profile.png` — Foto profil utama pada bagian Hero (`profile.profileImage` di `src/data/portfolio.ts`).
- `public/images/porto_roasrmate.png` — Pratinjau proyek Roastmate (`previewImage` pada proyek `roastmate` di `src/data/portfolio.ts`).
- `public/images/porto_magangin.png` — Pratinjau proyek Magangin (`previewImage` pada proyek `magangin` di `src/data/portfolio.ts`).

### B. File PDF CV Resmi (`/public/cv/`)
Letakkan file CV PDF Anda pada path berikut agar fitur **Lihat / Unduh CV** langsung mengarah ke file resmi:
- `public/cv/CV_Muhammad_Shabran_ID.pdf` *(CV Bahasa Indonesia)*
- `public/cv/CV_Muhammad_Shabran_EN.pdf` *(CV Bahasa Inggris)*

> **Catatan:** Selama file PDF belum diletakkan di folder `public/cv/`, tombol CV pada website tetap berfungsi aman dengan menampilkan panduan upload serta pratinjau CV ATS-friendly yang dapat dicetak/disimpan sebagai PDF.

### C. Mengisi IPK (Opsional)
Buka `src/data/portfolio.ts` pada bagian `education.gpa` dan isi nilainya bila ingin ditampilkan, misalnya:
```ts
gpa: "3.85 / 4.00",
```

---

## 3. Langkah Push ke GitHub

Jika proyek belum terhubung ke repositori GitHub:

```bash
# Inisialisasi git (jika belum ada)
git init

# Pastikan branch utama bernama main
git branch -M main

# Tambahkan seluruh file dan buat commit pertama
git add .
git commit -m "feat: initial production-ready editorial portfolio for Muhammad Shabran"

# Hubungkan ke repositori GitHub Anda (ganti URL sesuai repo Anda)
git remote add origin https://github.com/ebon77/portofolio.git

# Push ke GitHub
git push -u origin main
```

---

## 4. Langkah Deploy ke Vercel & Penggunaan untuk Lamaran Magang

1. Buka [https://vercel.com](https://vercel.com) dan login menggunakan akun GitHub Anda.
2. Klik **Add New... → Project**.
3. Pilih repositori GitHub portofolio Anda (`ebon77/portofolio`), lalu klik **Import**.
4. Pengaturan *Framework Preset* akan otomatis terdeteksi sebagai **Next.js** (Build Command: `npm run build`, Output Directory: `.next`). Biarkan default, lalu klik **Deploy**.
5. Setelah proses *build* selesai (~1 menit), Anda akan mendapatkan URL publik seperti:
   `https://muhammad-shabran.vercel.app` (atau nama domain `.vercel.app` pilihan Anda).

### Cara Memanfaatkan Link untuk Lamaran Internship:
- **Tautan Portofolio Utama**: Cantumkan `https://nama-domain-anda.vercel.app` di bagian header CV, profil LinkedIn, bio GitHub, dan kolom *Portfolio Website* pada form lamaran magang.
- **Tautan Langsung File CV PDF**: Setelah mengunggah PDF ke `public/cv/` dan melakukan `git push`, file CV Anda otomatis dapat diakses langsung lewat URL:
  - `https://nama-domain-anda.vercel.app/cv/CV_Muhammad_Shabran_ID.pdf`
  - `https://nama-domain-anda.vercel.app/cv/CV_Muhammad_Shabran_EN.pdf`
  Link langsung ini sangat praktis disematkan pada email lamaran maupun portofolio digital.
