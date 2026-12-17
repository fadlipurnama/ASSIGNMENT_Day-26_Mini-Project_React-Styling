# Laporan Web Performance

## Ringkasan Hasil

Audit membandingkan tiga run before dan tiga run after pada `http://localhost:4173/`, memakai Lighthouse 13.6.0, Chromium 159, emulasi desktop, dan custom throttling.

| Median | Before | After | Hasil |
| --- | ---: | ---: | --- |
| Performance | 95 | 94 | Turun 1 poin |
| FCP | 0,5 s | 0,9 s | Lebih lambat 0,4 s |
| LCP | 1,5 s | 1,3 s | Membaik 0,2 s |
| Speed Index | 0,6 s | 1,3 s | Lebih lambat 0,7 s |
| TBT / CLS | 0 ms / 0 | 0 ms / 0 | Tetap |
| Estimasi peluang penghematan gambar | 911 KiB | 143 KiB | Turun 768 KiB (~84%) |

**Kesimpulan:** optimasi gambar menunjukkan hasil baik pada estimasi pengiriman gambar dan median LCP, tetapi skor Performance keseluruhan tidak naik. FCP dan Speed Index memburuk, sehingga hasil before/after dinilai campuran. Angka image delivery adalah estimasi Lighthouse, bukan ukuran transfer aktual.

## Perubahan yang Dilakukan

- **Hero (`HeroSection.jsx`):** menggunakan WebP terpisah untuk desktop dan mobile melalui `<picture>`, dengan PNG sebagai fallback; menambahkan dimensi, `fetchPriority="high"`, dan `decoding="async"`.
- **Logo (`Header.jsx`, `Footer.jsx`):** mengganti sumber logo light/dark ke file WebP.
- **Gambar benefit (`BenefitSection.jsx`):** menerapkan lazy loading, asynchronous decoding, serta dimensi eksplisit.
- **Gambar course card (`CourseCard.jsx`, `CourseImage.jsx`):** menerapkan lazy loading, dimensi 640 × 360, dan asynchronous decoding. Default komponen tetap eager untuk penggunaan gambar course di konteks lain.
- **Aset WebP yang ditambahkan:** `hero-desktop.webp`, `hero-mobile.webp`, `logo-lightmode.webp`, dan `logo-darkmode.webp`.

## Bukti Visual Skor

<table>
  <thead>
    <tr><th>Before</th><th>After</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><img src="./evidence/performance/before/before-lighthouse-1.png" alt="Before screenshot 1, Performance 75" width="360"></td>
      <td><img src="./evidence/performance/after/after-lighthouse-1.png" alt="After screenshot 1, Performance 95" width="360"></td>
    </tr>
    <tr>
      <td><img src="./evidence/performance/before/before-lighthouse-2.png" alt="Before screenshot 2, Performance 95" width="360"></td>
      <td><img src="./evidence/performance/after/after-lighthouse-2.png" alt="After screenshot 2, Performance 95" width="360"></td>
    </tr>
    <tr>
      <td><img src="./evidence/performance/before/before-lighthouse-3.png" alt="Before screenshot 3, Performance 96" width="360"></td>
      <td><img src="./evidence/performance/after/after-lighthouse-3.png" alt="After screenshot 3, Performance 94" width="360"></td>
    </tr>
  </tbody>
</table>

**Catatan evidence:** screenshot `after-lighthouse-1.png` menunjukkan skor 95, sedangkan `after-performance-1.pdf` mencatat 93. Karena keduanya tidak cocok, tabel metrik di bawah memakai nilai dari PDF; screenshot ditampilkan sebagai bukti visual dan tidak dianggap pasti sebagai pasangan run PDF bernomor sama.

## Hasil Setiap Run

Semua waktu pada tabel adalah detik, kecuali TBT dan estimasi render-blocking yang dinyatakan dalam milidetik. Estimasi image delivery dinyatakan dalam KiB. Nama run tertaut ke laporan PDF sumber.

| Kondisi / Run | Waktu PDF | Performance | FCP (s) | LCP (s) | Speed Index (s) | TBT (ms) | CLS | Estimasi image delivery (KiB) | Estimasi render-blocking (ms) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Before 1](./evidence/performance/before/before-performance-1.pdf) | 10:43 PM | 75 | 1,0 | 2,5 | 14,3 | 0 | 0 | 911 | 200 |
| [Before 2](./evidence/performance/before/before-performance-2.pdf) | 10:49 PM | 95 | 0,5 | 1,5 | 0,5 | 0 | 0 | 911 | 270 |
| [Before 3](./evidence/performance/before/before-performance-3.pdf) | 10:50 PM | 96 | 0,4 | 1,4 | 0,6 | 0 | 0 | 911 | 240 |
| [After 1](./evidence/performance/after/after-performance-1.pdf) | 11:56 PM | 93 | 0,9 | 1,6 | 1,3 | 0 | 0 | 143 | 570 |
| [After 2](./evidence/performance/after/after-performance-2.pdf) | 11:58 PM | 95 | 0,9 | 1,3 | 1,3 | 0 | 0 | 143 | 560 |
| [After 3](./evidence/performance/after/after-performance-3.pdf) | 11:59 PM | 94 | 1,0 | 1,3 | 1,3 | 0 | 0 | 143 | 580 |

## Perbandingan Median

| Metrik | Before | After | Perubahan | Interpretasi |
| --- | ---: | ---: | ---: | --- |
| Skor Performance | 95 | 94 | -1 poin | Sedikit lebih rendah; tidak menunjukkan kenaikan skor keseluruhan |
| FCP | 0,5 s | 0,9 s | +0,4 s | Memburuk pada median |
| LCP | 1,5 s | 1,3 s | -0,2 s | Membaik pada median |
| Speed Index | 0,6 s | 1,3 s | +0,7 s | Memburuk pada median |
| TBT | 0 ms | 0 ms | Tetap | Tidak ada perubahan pada hasil sampel |
| CLS | 0 | 0 | Tetap | Tidak ada perubahan pada hasil sampel |
| Estimasi peluang penghematan image delivery | 911 KiB | 143 KiB | -768 KiB (~84%) | Peluang penghematan yang terdeteksi Lighthouse jauh berkurang; bukan ukuran transfer aktual |
| Median estimasi peluang penghematan render-blocking | 240 ms | 570 ms | +330 ms | Peluang yang ditandai Lighthouse meningkat; bukan berarti waktu muat aktual bertambah sebesar itu |

Median Performance dihitung dari 75, 95, 96 untuk before dan 93, 95, 94 untuk after. Median lebih mewakili tiga run daripada memilih skor tertinggi, tetapi jumlah sampel tetap terbatas.

## Penjelasan Hasil dan Dampak

- **Run before tidak konsisten:** run pertama mendapat skor 75 dengan LCP 2,5 s dan Speed Index 14,3 s; run kedua dan ketiga mendapat 95 dan 96 dengan LCP 1,5/1,4 s dan Speed Index 0,5/0,6 s. Ini menjelaskan mengapa skor antar-run berbeda. PDF tidak menyertakan trace, waterfall, beban CPU, atau status cache, jadi penyebab spesifik tidak dapat dipastikan. Cache TanStack Query di aplikasi hanya berada di memori; pengaruh cache HTTP browser tidak dapat dipastikan dari evidence.
- **Optimasi gambar:** semua PDF before memperkirakan penghematan image delivery 911 KiB; semua PDF after memperkirakan 143 KiB. Penurunan estimasi ini konsisten dengan perubahan gambar yang dilakukan. Median LCP juga membaik 0,2 s. Namun, estimasi Lighthouse bukan ukuran transfer aktual; byte yang dihemat belum diukur dalam laporan ini.
- **Hasil keseluruhan campuran:** median FCP dan Speed Index memburuk, sementara skor Performance turun satu poin. Jadi bukti mendukung perbaikan pada temuan pengiriman gambar dan LCP, bukan klaim bahwa performa keseluruhan naik.
- **Render-blocking:** median estimasi peluang penghematan berubah dari 240 ms menjadi 570 ms. Ini peluang yang ditandai audit, bukan bukti bahwa waktu muat aktual bertambah 330 ms.
- **Temuan yang tersisa:** laporan after masih menandai `Image elements do not have explicit width and height`, `Reduce unused JavaScript` sekitar 171 KiB, dan `Minify JavaScript` sekitar 7 KiB.
- **Kategori lain:** Accessibility 96, Best Practices 73, dan SEO 83 tetap sama. Temuan yang tercatat mencakup masalah kontras, third-party cookies, browser errors/issues, source map yang hilang, meta description yang hilang, dan `robots.txt` tidak valid dengan 14 error.

## Kesimpulan

Optimasi gambar berhasil mengurangi peluang penghematan gambar yang masih terdeteksi Lighthouse dan memperbaiki median LCP. Namun, skor Performance median turun satu poin dan metrik FCP serta Speed Index memburuk. Karena itu, hasil dilaporkan sebagai **perbaikan pada aspek gambar, bukan peningkatan menyeluruh pada performa**. Bukti terdiri dari tiga PDF per kondisi; median digunakan agar kesimpulan tidak bergantung pada satu run yang ekstrem.
