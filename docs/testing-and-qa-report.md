# Testing dan QA Report — Tahap 08

## 1. Status dan interpretasi

Tahap 08 disetujui pemilik project untuk ruang lingkup QA terfokus dengan keterbatasan yang dicatat. Status teknis laporan: **Focused QA Completed with Limitations**.

Persetujuan ini tidak berarti seluruh test case `TC-001` sampai `TC-048`, seluruh 38 requirement Must, seluruh browser, atau seluruh kriteria visual telah lulus. Dokumen ini membedakan hasil yang benar-benar dieksekusi dari pemeriksaan yang terblokir atau ditunda.

## 2. Baseline dan lingkungan

- Baseline pembanding: `fsm-simulator-stage-07-runtime-audited2-approved.zip`.
- Candidate source: `fsm-simulator-stage-08.zip`.
- OS pemeriksaan: Linux x86_64.
- Node.js: `v22.16.0`.
- npm: `10.9.2`.
- Chromium: `144.0.7559.96`.
- Python: `3.13.5`.
- Python Playwright: `1.57.0`.

Archive integrity dan source comparison dicatat pada evidence QA. Empat puluh lima file produksi bersama pada source Stage 07/08 yang dibandingkan identik; `package-lock.json` juga identik. Browser smoke memakai production bundle yang sudah tersedia dari Stage 07 Approved, bukan fresh Vite build Stage 08.

## 3. Ringkasan hasil aktual

| Pemeriksaan | Hasil | Interpretasi |
|---|---|---|
| ZIP integrity/path audit | Passed | Kedua arsip valid; tidak ditemukan unsafe path |
| `npm run test:native` | 155 passed, 0 failed, 0 skipped | Native regression suite lulus |
| JavaScript syntax check | Passed | `node --check` pada JS `src/` dan `tests/` exit code 0 |
| Static audit | Passed | Pemeriksaan statis; bukan browser/security/accessibility certification |
| `npm run demo` | Passed | DFA `01` accepted; NFA `ab` accepted; NFA `ba` rejected |
| `npm run benchmark` | Executed | Pengukuran Core, tidak memiliki threshold formal pass/fail |
| Browser production-bundle smoke | 13 checks passed | Custom Chromium/Playwright Python harness |
| Cytoscape console warning check | Passed pada fixture DFA/NFA | Tidak ada pesan selector/wheel warning yang diamati |
| Zoom visual effect | Passed pada skenario teruji | Zoom-in mengubah 2.946 pixel pada perbandingan screenshot viewport graf |
| `npm ci` | Blocked | Timeout 240 detik; registry DNS `EAI_AGAIN` |
| `npm test` (Vitest) | Blocked | `vitest: not found` setelah dependency install tidak lengkap |
| `npm run build` | Blocked | `vite: not found` setelah dependency install tidak lengkap |
| Official Node `npm run test:e2e` | Blocked / Not Run | Package Playwright Test tidak tersedia; tidak ada test E2E resmi yang dieksekusi |

## 4. Cakupan browser smoke yang lulus

1. Production bundle berhasil bootstrap pada harness Chromium.
2. DFA `01`: Start, Forward, Backward, Run All, Reset; hasil akhir ACCEPTED.
3. NFA `ab`: branching `{s,f}` dipertahankan, kemudian `{f}`, ACCEPTED.
4. NFA `ba`: active set menjadi `∅`, tetap RUNNING sebelum input habis, kemudian REJECTED.
5. One-state initial-final DFA dengan input kosong diterima pada posisi 0/0.
6. DFA dengan transition table tidak lengkap ditolak dan Start nonaktif.
7. Simbol ilegal `x` menghasilkan diagnostik `INPUT_SYMBOL`; Start nonaktif.
8. Edit string membatalkan session tetapi mempertahankan graf; edit definisi membatalkan graph/session; run valid berikutnya dapat dilakukan.
9. Nama state berbentuk markup tidak membuat elemen `img` atau `script` terinjeksi pada skenario yang diuji.
10. Canvas alignment pada viewport 360, 427, 768, dan 1280 px: offset canvas 0 px dan tidak ada horizontal page overflow.
11. Fit dan Zoom dipanggil; zoom-in menimbulkan perubahan pixel yang terlihat.
12. Tidak ada JavaScript console error atau uncaught page error pada smoke scenarios.
13. Tidak ada Cytoscape invalid-selector atau wheel-sensitivity warning pada fixture DFA dan NFA.

Harness browser menggunakan production HTML/CSS/JS bundle yang telah ada, dimuat melalui inline page fixture untuk menghindari pembatasan navigasi lokal pada environment. Ini bukan fresh Vite build dan bukan official Node Playwright Test runner.

## 5. Pengukuran benchmark Core

| Fixture | Median | P95 |
|---|---:|---:|
| Small | 0.239 ms | 0.711 ms |
| Medium | 6.314 ms | 9.225 ms |
| Near-limit | 411.216 ms | 419.774 ms |

Angka tersebut adalah pengukuran jalur Core FSM pada environment yang dicatat. SRS AC-036 belum menetapkan threshold formal; angka ini bukan klaim lulus performance acceptance dan bukan ukuran waktu render graf.

## 6. Defect dan disposition

| ID | Disposition terbaru | Catatan |
|---|---|---|
| DEF-08-001 — canvas offset | Closed untuk viewport Chromium yang diuji | Offset 0 px pada 360/427/768/1280 px; browser lain belum diuji |
| DEF-08-002 — invalid Cytoscape boolean selectors | Closed untuk fixture DFA/NFA yang diuji | Tidak ada selector warning pada runtime smoke |
| CHG-08-001 — custom wheelSensitivity dihapus | Perilaku zoom diverifikasi pada Chromium teruji | Cross-browser/touch belum diuji |
| BLK-08-001 — clean dependency install | Open, environment blocker | Registry npm tidak dapat diakses; Vitest/build/official E2E terblokir |
| BLK-08-002 — detail visual graf | Accepted limitation | Bukti visual sampel tersedia; tidak seluruh geometri/edge case |
| BLK-08-003 — exhaustive QA | Deferred | 48 TC, cross-browser, screen reader, full dynamic security, dan graph stress belum dijalankan |

## 7. Visual acceptance dengan evidence parsial

Kriteria berikut hanya memiliki evidence sample-level; jangan menandainya sebagai fully Passed:

- **AC-012:** state dan final double ring tampak pada contoh, belum semua fixture/geometri.
- **AC-013:** initial arrow terlihat pada sampel, endpoint/anchor geometry belum diperiksa menyeluruh.
- **AC-014:** label transisi dan loop tampak pada sampel; grouped labels, reverse curves, dan seluruh arah belum diperiksa menyeluruh.
- **AC-015:** zoom/fit dicoba; pointer pan/drag, touch, dan resize belum diverifikasi lengkap.
- **AC-024:** highlight terlihat untuk `{s,f}` dan tidak ada highlight untuk `∅`; seluruh kombinasi belum diperiksa.

## 8. Pengujian yang belum dilakukan atau belum lengkap

- Clean dependency install yang berhasil pada environment pemeriksaan terakhir.
- Fresh Vitest run dan fresh Vite production build.
- Official Node Playwright E2E suite (8 test terdeteksi pada test discovery terdahulu, 0 dieksekusi pada run yang terblokir).
- Firefox dan Edge.
- Audit keyboard/screen reader dan accessibility menyeluruh. Static contrast check bukan bukti WCAG conformance.
- Full dynamic DOM/XSS security suite dan complete transitive license audit.
- Dense graph rendering performance mendekati batas 100 state.
- Eksekusi seluruh TC-001–TC-048 dan evidence mapping seluruh 38 Must.
- Threshold performance formal untuk AC-036.

## 9. Evidence

Arsip `evidence/stage08/08-QA-Evidence.zip` berisi log native, syntax, static audit, demo, benchmark, kegagalan instalasi dependency, output browser smoke, metadata archive comparison, dan screenshot. Screenshot pengguna yang relevan juga disertakan di `evidence/stage08/user-screenshots/`.

## 10. Kesimpulan

QA prioritas untuk ruang lingkup yang disepakati telah selesai dan disetujui dengan limitations. Tidak ditemukan regresi algoritma inti atau defect aplikasi severity tinggi pada pemeriksaan yang berhasil dijalankan. Dua defect graph ditutup hanya dalam cakupan Chromium/fixture yang diuji. Dependency-backed test/build/E2E, cross-browser, accessibility, security, graph stress, dan exhaustive requirement coverage tetap menjadi keterbatasan yang harus dibawa ke tahap berikutnya.

Jangan menyebut hasil ini sebagai full 38-Must pass, 48-TC pass, cross-browser pass, WCAG pass, security certification, atau performance acceptance.
