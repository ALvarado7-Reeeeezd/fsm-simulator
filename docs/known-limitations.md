# Known Limitations

Dokumen ini mencatat batasan yang diketahui pada baseline source `0.7.0` dan hasil QA Tahap 08. Batasan bukan berarti semua fitur inti gagal; status berikut menjelaskan area yang belum diverifikasi penuh.

## 1. Cakupan bahasa formal

- Hanya DFA dan NFA tanpa epsilon-transition yang didukung.
- ε-NFA, PDA, Turing Machine, regex engine, dan konversi/minimisasi automata bukan bagian rilis ini.
- State name dan alphabet symbol dibatasi pada grammar ASCII yang didokumentasikan.
- Simbol alfabet adalah satu karakter ASCII alfanumerik; multi-character token tidak didukung.
- Tidak ada comment atau escaping dalam format definisi.

## 2. QA dan kompatibilitas

- Clean dependency installation pada environment pemeriksaan terakhir terblokir oleh DNS/akses npm registry (`EAI_AGAIN`).
- Vitest dan fresh Vite build tidak berhasil dieksekusi pada environment tersebut.
- Official Node Playwright E2E tidak berhasil dijalankan pada environment tersebut.
- Browser smoke yang lulus menggunakan production bundle Stage 07 yang sudah tersedia dan source production Stage 07/08 yang dibandingkan identik pada 45 file bersama; ini bukan fresh Stage 08 build.
- Firefox dan Edge belum diuji pada QA terfokus.
- Audit keyboard/screen reader belum lengkap; tidak ada klaim WCAG conformance.
- Full dynamic security test dan transitive dependency license audit belum lengkap.

## 3. Graph acceptance

AC-012, AC-013, AC-014, AC-015, dan AC-024 memiliki bukti visual/interaction sample-level. Geometri seluruh edge, reverse curve, grouped label, pan/drag/touch, resize, dan seluruh kombinasi active state belum diverifikasi menyeluruh.

DEF-08-001 dan DEF-08-002 ditutup untuk cakupan Chromium/fixture yang diuji. Penutupan ini tidak otomatis berlaku pada semua browser dan semua graph fixture.

## 4. Performance

Benchmark yang tersedia mengukur jalur komputasi Core FSM. Benchmark tersebut bukan pengukuran rendering Cytoscape atau respons UI menyeluruh. SRS AC-036 belum memiliki ambang performance formal yang disetujui.

## 5. Release dan deployment

- Belum ada repository URL publik, release commit SHA, atau deployment URL.
- GitHub Actions / GitHub Pages / Vercel / Netlify belum dijalankan pada Tahap 09.
- `vite.config.js` saat ini menggunakan `base: './'`; konfigurasi final untuk host dan base path harus diperiksa pada Tahap 10.
- Lisensi project sendiri belum ditetapkan.
- `THIRD_PARTY_NOTICES.md` hanya mencatat dependency langsung, bukan audit lengkap seluruh dependency transitive.

## 6. Interpretasi status

Tahap 08 disetujui untuk scope QA terfokus dengan limitations. Jangan menafsirkan persetujuan tersebut sebagai kelulusan seluruh 48 TC, seluruh 38 Must, seluruh browser, accessibility, security, atau performance acceptance.
