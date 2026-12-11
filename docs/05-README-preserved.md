# FSM Simulator — Stage 05

Status: **Approved (with limitations)** — technical readiness Ready with Limitations. Core JavaScript ESM, tanpa frontend atau deployment.

## Menjalankan sekarang (tanpa dependency)
Gunakan Node 22 (minimal 22.12), ekstrak ZIP, buka terminal di folder `fsm-simulator`.

```sh
node --version
npm run test:native
npm run demo
npm run benchmark
```

## Stack resmi
Vitest, Vite, Cytoscape.js dan Playwright tetap dipertahankan. Entri `*` di package.json hanya placeholder resolusi, bukan versi terverifikasi atau konfigurasi rilis. Jangan langsung menginstal placeholder ini untuk rilis. Registry tidak dapat diakses dalam lingkungan pengerjaan maupun saat finalisasi 9 Desember 2026. Sebelum instalasi resmi, periksa metadata versi, engines, lisensi dan audit; pin versi kompatibel secara eksak, kemudian `npm install` untuk menghasilkan lockfile asli. Jalankan `npm test`, kemudian `npm ci` dan `npm test` pada clone bersih. Jangan gunakan npm ci sebelum lockfile tersedia. Tidak ada perintah dev/build karena entry frontend belum dibuat.

Dokumentasi: [core engine](docs/core-engine.md), [test report](docs/test-report.md), [handover](docs/05-Project-Handover.md), [master](docs/05-Core-Engine-Master.md). Log aktual di `docs/evidence/`; regresi terbaru native 99/99 Passed (86 baseline + 13 tambahan), Vitest Blocked. Manifest hash source/test/config/desain tersedia di `docs/evidence/final-baseline-sha256.txt`. Tidak ada perubahan source, tests, atau konfigurasi saat finalisasi. Tahap 06 belum dimulai. Dokumen UI/UX Tahap 04 v1.2 Approved disertakan utuh di `docs/design/stage04/`. Dua dokumen asli teknis Tahap 03 tidak ditemukan di sesi ini; ringkasan rekonsiliasi dalam Master Tahap 04 tersedia.


Revisi dokumentasi v1.1 (10 Desember 2026): [revision log](docs/05-Revision-Log-v1.1.md). Jalankan `node tests/performance/stage04-core-benchmark.js` untuk benchmark Node-only dengan 5 warmups + 30 repetitions per dataset. Semua 30 file terlindungi tetap identik; 13 tests ditambahkan tanpa mengubah kode produksi. Tidak ada full app acceptance pass.
