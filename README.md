# EduCode - Mini Project React REST API

Aplikasi frontend LMS sederhana yang dibangun dengan React dan terhubung ke API LMS buatan sendiri. Aplikasi menyediakan katalog kursus, detail kursus, autentikasi, dan tampilan responsif.

## Pembuat

Muhammad Fadli Purnama - FWD #13

## Fitur

- Menampilkan kursus unggulan di halaman utama.
- Menampilkan katalog kursus dengan pencarian dan filter kategori.
- Menggunakan pagination server-side pada halaman katalog.
- Menampilkan detail kursus, kurikulum, ulasan, dan ringkasan kursus.
- Register, login, pengecekan profil, dan logout.
- Menampilkan state loading, error, dan empty state pada data API.
- Menyesuaikan layout untuk desktop dan mobile.
- Mengarahkan pengguna yang sudah login menjauhi halaman login dan register.

Katalog kursus dapat diakses tanpa login. Saat ini aplikasi berfokus pada data kursus, bukan halaman daftar dan detail siswa.

## Fitur Tambahan

- Pencarian kursus dan filter berdasarkan kategori.
- Bagian kursus unggulan dan manfaat belajar di halaman utama.
- Detail kursus menampilkan kurikulum, ulasan, dan ringkasan informasi.
- Menu profil dengan informasi akun dan aksi logout.
- Validasi form, tombol untuk menampilkan/menyembunyikan password, serta status loading dan error.
- Skeleton saat data dimuat, empty state saat data tidak ditemukan, dan aksi untuk mencoba kembali ketika request gagal.
- Scroll halaman kembali ke atas saat berpindah route.

## API

Sesuai persetujuan mentor, project ini menggunakan API LMS buatan sendiri sebagai pengganti DummyJSON. API tersebut menyediakan data kursus yang dibutuhkan aplikasi.

Dokumentasi Swagger: https://lms-backend-assignment-day-30.vercel.app/api-docs

Backend API di-deploy menggunakan Vercel Free tier, dan database project menggunakan Neon.

Endpoint yang digunakan frontend:

| Method | Endpoint | Kegunaan |
| --- | --- | --- |
| `GET` | `/api/benefits` | Data manfaat pada halaman utama |
| `GET` | `/api/courses` | Katalog kursus, pencarian, filter, dan pagination |
| `GET` | `/api/courses/:slug` | Detail kursus |
| `GET` | `/api/categories` | Daftar kategori |
| `POST` | `/api/auth/sign-up/email` | Register |
| `POST` | `/api/auth/sign-in/email` | Login |
| `POST` | `/api/auth/sign-out` | Logout |
| `GET` | `/api/me` | Profil pengguna yang sedang login |

Katalog mengirim parameter seperti `page`, `limit`, `sort`, `search`, dan `category_id` sesuai kebutuhan filter dan pagination. Token login disimpan di `localStorage` dan dikirim sebagai Bearer token oleh Axios.

## Library yang Digunakan

Daftar berikut merangkum library dari `package.json` yang digunakan oleh project.

- **Aplikasi:** React, React DOM, React Router DOM
- **Data dan API:** TanStack React Query, Axios
- **Form dan validasi:** React Hook Form, `@hookform/resolvers`, Zod
- **Styling:** Tailwind CSS, `@tailwindcss/vite`, `tw-animate-css`
- **UI dan ikon:** Base UI, shadcn, Lucide React
- **Utility UI:** `class-variance-authority`, `cn`
- **Font:** `@fontsource-variable/geist`
- **Build dan development:** Vite, `@vitejs/plugin-react`
- **Linting dan pemeriksaan:** ESLint, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `@types/react`, `@types/react-dom`

Komponen diorganisasi menggunakan pendekatan Atomic Design.

## Menjalankan Secara Lokal

Prasyarat: Node.js dan npm.

1. Clone repository langsung pada branch Assignment Day 30:

  ```bash
  git clone --branch feat/assignment-day30/fetch-api https://github.com/fadlipurnama/ASSIGNMENT_Day-26_Mini-Project_React-Styling.git 
  cd ASSIGNMENT_Day-26_Mini-Project_React-Styling
   ```

   Jika repository sudah pernah di-clone, ambil dan pindah ke branch Assignment Day 30:

   ```bash
   git fetch origin feat/assignment-day30/fetch-api
   git checkout --track origin/feat/assignment-day30/fetch-api
   ```

   Jika branch tersebut sudah ada secara lokal, cukup jalankan `git checkout feat/assignment-day30/fetch-api`.

2. Install dependency:

   ```bash
   npm install
   ```

3. Buat file `.env` di root project dan isi URL API:

   ```env
   VITE_API_BASE_URL=https://lms-backend-assignment-day-30.vercel.app
   ```

4. Jalankan aplikasi pada port `5173`:

   ```bash
   npm run dev -- --port 5173 --strictPort
   ```

Frontend perlu dijalankan pada `http://localhost:5173` agar origin-nya sesuai dengan konfigurasi CORS API. Opsi `--strictPort` membuat Vite berhenti dengan error jika port `5173` sedang digunakan, alih-alih berpindah ke port lain.

Perintah lain:

```bash
npm run lint
npm run build
npm run preview
```

## Struktur Project

```text
src/
├── components/
│   ├── atoms/
│   ├── molecules/
│   └── organisms/
├── hooks/       # Custom hooks dan query data
├── layouts/     # Layout utama dan autentikasi
├── lib/         # API client, schema validasi, dan utility
├── pages/       # Halaman aplikasi
├── services/    # Integrasi endpoint API
├── App.jsx      # Routing
└── main.jsx     # Entry point dan provider aplikasi
```

## Repository

Project ini menggunakan repository Assignment Day 26 yang sudah ada karena arahan mentor adalah melanjutkan pengerjaan di branch baru, bukan membuat repository baru. Pengerjaan Assignment Day 30 berada di branch:

[`feat/assignment-day30/fetch-api`](https://github.com/fadlipurnama/ASSIGNMENT_Day-26_Mini-Project_React-Styling/tree/feat/assignment-day30/fetch-api)

Repository: https://github.com/fadlipurnama/ASSIGNMENT_Day-26_Mini-Project_React-Styling

## Catatan Penggunaan AI

API buatan sendiri dikembangkan menggunakan AI. AI juga digunakan sebagai alat bantu dalam pembuatan dokumentasi serta proses belajar dan eksplorasi implementasi frontend. Penggunaan AI dicatat secara transparan sesuai proses pengerjaan project.
