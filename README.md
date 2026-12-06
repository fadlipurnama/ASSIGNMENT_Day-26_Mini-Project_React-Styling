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
.
├── public/
│   ├── assets/images/
│   │   ├── benefits.png              # Ilustrasi bagian manfaat
│   │   ├── hero.png                  # Ilustrasi hero halaman utama
│   │   ├── logo-darkmode.png         # Logo untuk tampilan gelap
│   │   └── logo-lightmode.png        # Logo untuk tampilan terang
│   └── favicon.png                   # Ikon tab browser
├── src/
│   ├── components/
│   │   ├── atoms/                    # Komponen UI dasar yang dapat digunakan ulang
│   │   │   ├── badge.jsx             # Label/status kecil
│   │   │   ├── breadcrumb.jsx        # Primitive navigasi breadcrumb
│   │   │   ├── button.jsx            # Tombol dengan variasi tampilan
│   │   │   ├── card.jsx              # Primitive card
│   │   │   ├── dialog.jsx            # Primitive dialog/modal
│   │   │   ├── dynamic-icon.jsx      # Registry ikon berdasarkan nama
│   │   │   ├── input.jsx             # Input dasar
│   │   │   └── pagination.jsx        # Primitive pagination
│   │   ├── molecules/
│   │   │   ├── BreadcrumbNav.jsx     # Breadcrumb untuk halaman
│   │   │   ├── CollectionStatusView.jsx # Loading, error, empty, dan data state
│   │   │   ├── FormField.jsx         # Label, input, dan pesan validasi
│   │   │   ├── NavMenu.jsx           # Navigasi utama dan aksi autentikasi
│   │   │   ├── PasswordInput.jsx     # Input password dengan toggle visibilitas
│   │   │   ├── UserProfile.jsx       # Profil ringkas dan menu logout
│   │   │   ├── benefit/
│   │   │   │   └── BenefitCard.jsx   # Kartu manfaat belajar
│   │   │   └── course/
│   │   │       ├── CourseCard.jsx    # Kartu kursus
│   │   │       ├── CourseCardSkeleton.jsx # Placeholder saat kursus dimuat
│   │   │       ├── CourseCategoryFilter.jsx # Kontrol filter kategori
│   │   │       ├── CourseDialog.jsx  # Dialog informasi kursus
│   │   │       └── CourseSummaryCard.jsx # Ringkasan kursus pada halaman detail
│   │   └── organisms/
│   │       ├── AuthForm.jsx          # Form autentikasi bersama
│   │       ├── Footer.jsx            # Footer aplikasi
│   │       ├── Header.jsx            # Header dan navigasi aplikasi
│   │       ├── LoginForm.jsx         # Form login
│   │       ├── RegisterForm.jsx      # Form registrasi
│   │       ├── ScrollToTop.jsx       # Reset scroll saat route berubah
│   │       ├── course-detail/
│   │       │   ├── CourseCurriculum.jsx # Kurikulum kursus
│   │       │   ├── CourseDetailError.jsx # Error/not-found detail kursus
│   │       │   ├── CourseDetailHero.jsx # Hero dan informasi utama kursus
│   │       │   ├── CourseDetailSkeleton.jsx # Placeholder detail saat loading
│   │       │   └── CourseReviews.jsx # Ulasan kursus
│   │       ├── courses-page/
│   │       │   ├── CourseListSection.jsx # Daftar kursus dan pagination
│   │       │   └── CoursesBannerSection.jsx # Judul, breadcrumb, search, dan filter
│   │       └── landing-page/
│   │           ├── BenefitSection.jsx # Bagian manfaat dari API
│   │           ├── FeaturedSection.jsx # Bagian kursus unggulan
│   │           └── HeroSection.jsx   # Hero halaman utama
│   ├── hooks/
│   │   ├── useCourseDetail.js        # Query detail kursus
│   │   ├── useCoursesCatalog.js      # State filter, search, pagination, dan query katalog
│   │   ├── useCurrentProfile.js      # Query profil pengguna saat ini
│   │   └── useFeaturedCourses.js     # Query kursus unggulan
│   ├── layouts/
│   │   ├── AuthLayout.jsx            # Layout halaman login dan registrasi
│   │   └── MainLayout.jsx            # Layout utama dengan header dan footer
│   ├── lib/
│   │   ├── api-client.js             # Instance Axios
│   │   ├── auth-schemas.js           # Schema validasi Zod untuk autentikasi
│   │   ├── formatPrice.js            # Formatter harga kursus
│   │   └── utils.js                  # Utility bersama
│   ├── pages/
│   │   ├── CourseDetailPage.jsx      # Halaman detail kursus
│   │   ├── CoursesPage.jsx           # Halaman katalog kursus
│   │   ├── HomePage.jsx              # Halaman utama
│   │   ├── LoginPage.jsx             # Halaman login dan alur submit
│   │   ├── NotFoundPage.jsx          # Halaman route tidak ditemukan
│   │   └── RegisterPage.jsx          # Halaman registrasi dan alur submit
│   ├── services/
│   │   ├── auth-service.js           # Request register, login, profil, dan logout
│   │   └── lms-service.js            # Request data kursus, kategori, dan manfaat
│   ├── App.jsx                       # Deklarasi route aplikasi
│   ├── index.css                     # Tailwind dan token/style global
│   └── main.jsx                      # Entry point React dan konfigurasi provider
├── context/                          # Dokumen requirement dan referensi project
│   ├── data_benefits_supabase.md     # Referensi data benefit
│   ├── data_courses_supabase.md      # Referensi data course
│   ├── generator-readme-prompt.md    # Prompt referensi pembuatan README
│   ├── [FWD 13] Mini Project Full Stack Web Development - React.docx # Dokumen requirement
│   ├── Mini Project Full Stack Web Development - Styling React.docx # Dokumen assignment styling
│   ├── requirement.md                # Requirement project
│   └── role_be.md                    # Catatan peran/konteks backend
├── components.json                   # Konfigurasi komponen UI
├── eslint.config.js                  # Konfigurasi ESLint
├── index.html                        # Dokumen HTML utama Vite
├── jsconfig.json                     # Konfigurasi path alias JavaScript
├── .gitignore                        # Aturan file yang tidak dilacak Git
├── README.md                         # Dokumentasi project
├── package.json                      # Dependency dan script project
├── package-lock.json                 # Lockfile versi dependency npm
└── vite.config.js                    # Konfigurasi Vite dan plugin
```

## Repository

Project ini menggunakan repository Assignment Day 26 yang sudah ada karena arahan mentor adalah melanjutkan pengerjaan di branch baru, bukan membuat repository baru. Pengerjaan Assignment Day 30 berada di branch:

[`feat/assignment-day30/fetch-api`](https://github.com/fadlipurnama/ASSIGNMENT_Day-26_Mini-Project_React-Styling/tree/feat/assignment-day30/fetch-api)

Repository: https://github.com/fadlipurnama/ASSIGNMENT_Day-26_Mini-Project_React-Styling

## Catatan Penggunaan AI

AI digunakan sebagai pendamping belajar, penelusuran masalah, dan bantuan implementasi kode ketika diminta. Ringkasan aktivitas dalam sesi Copilot CLI ini:

- Pengguna menjelaskan bahwa API backend buatan sendiri dibuat dengan bantuan AI dan telah mendapat persetujuan mentor; API tersebut kemudian digunakan sebagai sumber data aplikasi frontend.
- Mendiskusikan cara mengonsumsi API, menyimpan konfigurasi base URL, membagi tanggung jawab antara `services` dan `lib`, serta menggunakan penamaan file yang konsisten.
- Meminta bantuan membangun katalog kursus dengan breadcrumb, filter kategori, pencarian dan pagination dari API, serta menangani loading, error, dan empty state.
- Meminta review dan pemecahan komponen katalog agar lebih mudah dirawat dengan Atomic Design, termasuk pembuatan halaman detail kursus dan perbaikan import komponen.
- Mengembangkan alur autentikasi: validasi form, login/register, pengambilan profil, tampilan menu profil, logout, dan status loading/disabled. Sesi juga mencatat investigasi kendala autentikasi dan keputusan penggunaan Bearer token dari `localStorage`.
- Meminta penjelasan cara mereset posisi scroll saat berpindah route dan membandingkan implementasi dengan dokumen requirement assignment.
- Meminta pembaruan README untuk menjelaskan API buatan sendiri, dokumentasi Swagger, database Neon, deployment Vercel Free tier, library, fitur tambahan, branch Assignment Day 30, serta langkah menjalankan project pada port `5173`.

Pengguna memberi arahan ruang lingkup, meminta penjelasan atas perubahan, menguji hasil dan melaporkan error untuk ditindaklanjuti. AI membantu sebagian proses analisis, penulisan, dan perubahan kode; karena itu penggunaan AI dicatat secara terbuka dan implementasi tetap perlu dipahami serta dapat dijelaskan oleh pembuat project. Ringkasan ini merujuk pada transkrip sesi `copilot-session-assignment30-5d091f85-8b28-4635-a9ee-a1b8e13c2c5e.md`.
