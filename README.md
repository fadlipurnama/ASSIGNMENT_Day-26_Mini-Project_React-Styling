# Assignment React Styling — Mini Project LMS

Frontend LMS untuk mini project FWD #13. Aplikasi dibuat dengan React, menampilkan katalog kursus, dan menggunakan REST API untuk memuat data kursus serta autentikasi pengguna.

**Pembuat:** Muhammad Fadli Purnama — FWD #13

**URL deployment frontend:** https://lms-educode-dibimbing.netlify.app/

## Fitur

- Halaman utama dengan kursus unggulan dan manfaat belajar.
- Katalog kursus dengan pencarian, filter kategori, dan pagination.
- Halaman detail kursus dengan kurikulum, ulasan, dan ringkasan kursus.
- Registrasi, login, profil pengguna, dan logout.
- State loading, error, dan empty state untuk data dari API.
- Layout responsif untuk desktop dan mobile.

## Tech Stack & Styling Setup

- **React 19** untuk membangun antarmuka.
- **Vite** untuk development server dan production build.
- **Tailwind CSS v4** dengan plugin `@tailwindcss/vite`.
- **CSS variables** untuk warna dan token tema, didefinisikan di `src/index.css`.
- **Atomic Design** untuk mengelompokkan komponen ke dalam `atoms`, `molecules`, dan `organisms`.
- **React Router DOM** untuk routing halaman.
- **TanStack Query** dan **Axios** untuk pengambilan serta pengelolaan data API.
- **React Hook Form** dan **Zod** untuk form dan validasi.
- **Base UI**, komponen bergaya shadcn/ui, dan **Lucide React** untuk UI serta ikon.

Komponen UI dasar diletakkan di `src/components/atoms`; komponen gabungan di `molecules`; dan bagian halaman di `organisms`. CSS global, import Tailwind, serta design tokens berada di `src/index.css`.

## API

Frontend menggunakan API LMS yang dibuat untuk project ini.

**Frontend**

- **URL:** https://lms-educode-dibimbing.netlify.app/
- **Hosting:** Netlify Free tier
- **Teknologi:** React, Vite, dan Tailwind CSS v4

**Backend**

- **Base URL:** https://lms-backend-assignment-day-30.vercel.app
- **Dokumentasi Swagger:** https://lms-backend-assignment-day-30.vercel.app/api-docs
- **Database backend:** Neon
- **Deployment backend:** Vercel Free tier

| Method | Endpoint | Kegunaan |
| --- | --- | --- |
| `GET` | `/api/benefits` | Data manfaat pada halaman utama |
| `GET` | `/api/courses` | Katalog, pencarian, filter, dan pagination |
| `GET` | `/api/courses/:slug` | Detail kursus |
| `GET` | `/api/categories` | Daftar kategori |
| `POST` | `/api/auth/sign-up/email` | Registrasi |
| `POST` | `/api/auth/sign-in/email` | Login |
| `POST` | `/api/auth/sign-out` | Logout |
| `GET` | `/api/me` | Profil pengguna yang sedang login |

Request katalog menggunakan parameter seperti `page`, `limit`, `sort`, `search`, dan `category_id`. Token autentikasi disimpan di `localStorage` dan dikirim sebagai Bearer token oleh Axios.

## Menjalankan Secara Lokal

Prasyarat: Node.js dan npm.

Pengerjaan Assignment Day 30 berada di branch `feat/assignment-day30/fetch-api` pada repository Assignment Day 26:

```bash
git clone --branch feat/assignment-day30/fetch-api https://github.com/fadlipurnama/ASSIGNMENT_Day-26_Mini-Project_React-Styling.git
cd ASSIGNMENT_Day-26_Mini-Project_React-Styling
npm install
```

Jika repository sudah di-clone, pindah ke branch tersebut:

```bash
git fetch origin feat/assignment-day30/fetch-api
git checkout --track origin/feat/assignment-day30/fetch-api
```

Buat file `.env` di root project dan isi base URL API:

```env
VITE_API_BASE_URL=https://lms-backend-assignment-day-30.vercel.app
```

Jalankan development server:

```bash
npm run dev
```

Vite dikonfigurasi untuk menggunakan port `5173` dan tidak berpindah port jika port tersebut sedang digunakan. Buka `http://localhost:5173`.

Script lain yang tersedia:

```bash
npm run lint
npm run build
npm run preview
```

## Deployment Frontend

Frontend telah di-deploy di Netlify: https://lms-educode-dibimbing.netlify.app/. Assignment deployment mengharuskan website dapat diakses publik dan tetap terhubung ke backend online.

Build production dibuat dengan:

```bash
npm run build
```

Output build Vite berada di folder `dist`. Pastikan environment variable `VITE_API_BASE_URL` dikonfigurasi pada platform deployment dan nilainya mengarah ke API online, bukan `localhost`.

File `public/_redirects` berisi aturan `/* /index.html 200`. Aturan Netlify ini mengarahkan request route frontend ke `index.html` dengan status HTTP 200, sehingga React Router dapat menangani URL seperti `/courses` saat halaman dibuka langsung atau di-refresh.

## Struktur Folder

```text
.
├── context/                  # Dokumen requirement dan referensi project
├── public/
│   ├── _redirects            # Fallback Netlify untuk routing aplikasi satu halaman
│   └── assets/images/        # Gambar, logo, dan aset statis
├── src/
│   ├── components/
│   │   ├── atoms/            # Komponen UI dasar
│   │   ├── molecules/        # Komponen gabungan, termasuk benefit/ dan course/
│   │   └── organisms/        # Bagian halaman, termasuk landing-page/ dan course-detail/
│   ├── hooks/                # Custom hooks dan query data
│   ├── layouts/              # Layout utama dan autentikasi
│   ├── lib/                  # API client, schema, dan utility
│   ├── pages/                # Halaman aplikasi
│   ├── services/             # Integrasi endpoint API
│   ├── App.jsx               # Deklarasi route
│   ├── index.css             # Tailwind dan token/style global
│   └── main.jsx              # Entry point React dan provider
├── components.json           # Konfigurasi komponen UI
├── eslint.config.js          # Konfigurasi ESLint
├── package.json              # Dependency dan script project
├── package-lock.json         # Lockfile npm
└── vite.config.js            # Konfigurasi Vite dan plugin
```

## Catatan Penggunaan AI

AI digunakan sebagai alat bantu diskusi, penjelasan konsep, eksplorasi solusi, dan dokumentasi, termasuk penyusunan README ini. Beberapa perubahan kode juga dibuat dengan bantuan AI atas arahan pembuat project. Penggunaan AI tidak menggantikan proses belajar; kode dan hasilnya tetap perlu dipahami, ditinjau, serta diverifikasi oleh pembuat project.
