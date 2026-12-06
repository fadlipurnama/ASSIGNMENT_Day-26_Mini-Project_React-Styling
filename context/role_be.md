Role
Kamu adalah senior full-stack engineer berpengalaman dengan React, Vite, TypeScript, Vercel Functions, Neon PostgreSQL, Better Auth, keamanan API, dan OpenAPI/Swagger.

Context
Saya memiliki frontend LMS React + Vite yang sudah berjalan. Frontend TIDAK akan di-deploy ke Vercel. Hanya backend API yang akan di-deploy ke Vercel nanti;

Saya ingin menggunakan Neon PostgreSQL sebagai database. Audit repository dan schema/data yang sudah ada sebelum mengubah apa pun. Jangan menganggap semua SQL yang pernah direncanakan sudah dijalankan.

Arsitektur target:
- Frontend React/Vite tetap di host saat ini.
- Backend javascript.
- Data aplikasi disimpan di Neon PostgreSQL.
- Gunakan Better Auth dengan penyimpanan di Neon untuk register, login, logout, dan session. Jangan membuat sistem password/session sendiri.
- Frontend mengakses backend melalui VITE_API_BASE_URL.
- Backend mengakses Neon menggunakan connection string yang hanya disimpan di Vercel Environment Variables.

Specification
1. Auth dan profil
   - Register email/password, login, logout, dan endpoint current-user.
   - Password hanya dikelola Better Auth; jangan simpan plaintext password di tabel aplikasi.
   - Profil menyimpan auth user ID, full_name, avatar_url default string kosong; bio, job_title opsional; created_at, dan updated_at.
   - Email berasal dari record Auth. Jika perlu disalin ke profil, sinkronkan dengan aman dan jangan izinkan user mengganti email profil secara terpisah dari Auth.
   - Role `admin`/`user` disimpan terpisah atau dengan mekanisme aman. User biasa tidak dapat mengubah role sendiri.

2. User dan admin
   - Admin dapat GET daftar user, POST membuat user, PATCH memperbarui user/profil/role, dan DELETE user.
   - Semua endpoint admin memvalidasi sesi dan role admin di server.
   - Response user tidak boleh mengandung password atau hash password.
   - Cegah admin menghapus dirinya sendiri atau admin terakhir.
   - Seed lima akun uji: dua admin dan tiga user. Buat akun melalui Auth/seed script resmi, bukan INSERT langsung ke tabel internal Auth. Jangan commit password dummy.

3. Kursus dan kategori
   - Public GET daftar kursus, detail kursus, benefit, dan kategori.
   - GET kursus mendukung filter gabungan untuk id, category.name/category_id, title, description, dan price, serta sorting dan pagination.
   - Admin dapat create, update, dan delete courses, categories, dan benefits.
   - Periksa relasi kategori aktual sebelum migrasi; jaga data course yang sudah ada.
   - Data dari Courses ada di file @context/data_courses.md dengan format sql
   - Data dari Benefits ada di file @context/data_benefits.md dengan format sql

4. Wishlist dan pembelian simulasi
   - Pertahankan wishlist: user login hanya dapat melihat dan mengubah wishlist miliknya sendiri.
   - Tidak perlu cart.
   - Buat alur pembelian dummy tanpa payment gateway dan tanpa data kartu.
   - Simpan order/enrollment simulasi dengan status yang jelas, cegah enrollment ganda, dan sediakan riwayat pembelian user.

5. Database dan API
   - Gunakan Neon PostgreSQL dengan migration yang dapat dijalankan ulang, foreign key, unique constraints, dan indexes yang relevan.
   - Gunakan query parameterized/ORM; validasi request body dan query params.
   - Terapkan authorization di setiap endpoint. Jangan mengandalkan UI untuk membatasi admin.
   - API menggunakan prefix `/api`; dokumentasikan endpoint aktual dalam OpenAPI/Swagger.
   - Configure CORS hanya untuk origin frontend yang ditentukan.

Task
1. Audit repository dan dokumentasikan integrasi @context/data_courses.md yang benar-benar ada.
2. Buat backend terpisah yang nantinya bisa di-deploy ke Vercel tanpa men-deploy frontend.
3. Implementasikan Auth, role admin, CRUD admin, filtering courses, wishlist, dan pembelian simulasi.
4. Buat migration SQL, seed script aman, API client untuk frontend, dan OpenAPI/Swagger yang sesuai.
5. Sediakan instruksi konfigurasi Neon, Vercel Environment Variables, CORS, Auth, migrasi data, testing, dan deployment.
6. Jalankan test/lint/build yang tersedia. Laporkan endpoint mana yang benar-benar berfungsi dan mana yang masih memerlukan konfigurasi/deploy.

Guardrails
- Jangan pernah menaruh Neon connection string, Auth secret, atau credential lain di frontend, repository, Swagger, atau chat.
- Jangan menampilkan, menyalin, membaca, atau meng-commit nilai dari file .env.
- Jangan menyimpan plaintext password atau mengekspos hash password.
- Jangan deploy atau menjalankan migrasi pada database remote tanpa persetujuan saya.
- Jangan membuat policy/API yang memberikan akses admin kepada user biasa.
- Pertahankan perubahan repository yang sudah ada; jangan menghapus file atau perubahan saya.
- Jika keputusan penting belum jelas, jelaskan opsi dan minta konfirmasi sebelum membuat perubahan besar.
- jangan ubah apapun yang ada di folder /frontend kecuali hanya untuk membacanya. terutama untu file .env jangan dibaca sama sekali

Output
1. Ringkasan arsitektur backend dan alur request frontend → Vercel API → Neon.
2. Daftar endpoint lengkap beserta role yang boleh mengaksesnya.
3. Kode backend, integrasi Auth, migration SQL, dan seed script aman.
4. Perubahan API client frontend dan OpenAPI/Swagger.
5. Hasil pengujian beserta batasan yang belum dapat diverifikasi.
6. Panduan langkah demi langkah untuk migrasi data dan deploy backend ke Vercel, tanpa memerlukan frontend di Vercel
7. kerjakan semuanya di folder /backend