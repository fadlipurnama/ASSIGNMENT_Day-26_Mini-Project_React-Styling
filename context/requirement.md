 Yang Perlu Disiapkan Sebelum Mengerjakan
  
  1. Akun & Service Eksternal
  
  Neon PostgreSQL
  - Daftar di neon.tech (https://neon.tech) jika belum punya akun
  - Buat project baru (misalnya lms-backend)
  - Simpan connection string (format: postgresql://user:pass@host/dbname?sslmode=require)
  - Jangan bagikan string ini ke siapapun; nanti dimasukkan ke Vercel env, bukan ke repo
  
  Vercel
  - Daftar / login di vercel.com (https://vercel.com)
  - Siapkan akun yang terhubung ke GitHub/GitLab/Bitbucket tempat repo ini disimpan
  
  ─────────────────────────────────────────────────────────────────────────────────────────
  
  2. Repositori & Git
  
  - Pastikan repo sudah di-push ke GitHub/GitLab/Bitbucket
  - Folder /backend sudah ada (kosong saat ini) — itu yang akan diisi
  - Pastikan .gitignore di root sudah mengabaikan .env dan node_modules
  
  ─────────────────────────────────────────────────────────────────────────────────────────
  
  3. Tools Lokal
  
  ┌──────────────┬─────────────────────────────────────┐
  │ Tool         │ Kegunaan                            │
  ├──────────────┼─────────────────────────────────────┤
  │ Node.js ≥ 18                 │ Menjalankan backend JS secara lokal       │
  ├──────────────────────────────┼───────────────────────────────────────────┤
  │ npm / pnpm                   │ Package manager                           │
  ├──────────────────────────────┼───────────────────────────────────────────┤
  │ Vercel CLI (npm i -g vercel) │ Deploy dan tes fungsi Vercel secara lokal │
  ├──────────────────────────────┼───────────────────────────────────────────┤
  │ psql atau DBeaver (opsional) │ Verifikasi data di Neon secara manual     │
  └──────────────────────────────┴───────────────────────────────────────────┘
  
  ─────────────────────────────────────────────────────────────────────────────────────────
  
  4. Konfirmasi Teknis yang Perlu Kamu Jawab
  
  Sebelum saya mulai kode, jawab beberapa poin ini agar tidak salah arah:
  
  1. Frontend URL produksi — apa origin yang akan dipakai? (misal https://lms.example.com
  atau masih localhost:5173?) Ini untuk konfigurasi CORS.
  2. Framework backend — apakah ada preferensi? Opsinya:
    - Hono (ringan, cocok untuk Vercel Edge/Serverless)
    - Express (familiar, banyak referensi)
    - Kalau tidak ada preferensi, saya akan pakai Hono karena lebih cocok untuk Vercel
  Functions
  
  3. ORM atau raw SQL — pakai Drizzle ORM (TypeScript-friendly, cocok Neon) atau raw SQL
  dengan postgres.js?
  4. TypeScript — backend pakai TS atau JS biasa?
  5. Data courses yang ada — apakah SQL di context/data_courses.md sudah pernah dijalankan
  ke database, atau belum sama sekali?
  
  ─────────────────────────────────────────────────────────────────────────────────────────
  
  5. File yang Sudah Ada (Perlu Kamu Cek)
  
  Saya lihat di frontend ada supabase-key.txt dan .env yang mereferensikan Supabase. Ini
  penting:
  
  - Apakah frontend saat ini sudah terhubung ke Supabase, atau belum aktif?
  - Apakah ada data di Supabase yang perlu dimigrasikan ke Neon, atau database masih
  kosong?
  
  ─────────────────────────────────────────────────────────────────────────────────────────
  
  Setelah kamu menjawab 5 poin konfirmasi di atas dan menyiapkan Neon connection string +
  akun Vercel, saya bisa langsung mulai mengerjakan seluruh backend dari nol.
 
▸ Credits: turn 0.24 • session 0.24 | Time: 16s
