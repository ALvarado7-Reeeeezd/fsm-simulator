# Requirements Traceability

## 1. Baseline

Dokumen requirement otoritatif adalah `design/01-SRS.md` v1.1 Approved dan `design/01-Requirements-Traceability-Matrix.md`. ID requirement, acceptance criteria, dan planned test case dipertahankan tanpa perubahan.

Register baseline mencakup:
- 20 butir sumber pada PDF tugas.
- 34 Functional Requirements (`FR-001`–`FR-034`).
- 14 Non-Functional Requirements (`NFR-001`–`NFR-014`).
- 16 Business Rules (`BR-001`–`BR-016`).
- 10 User Stories (`US`).
- 10 Use Cases (`UC`).
- 48 Acceptance Criteria (`AC-001`–`AC-048`).
- 48 planned test IDs (`TC-001`–`TC-048`).

Prioritas register: 38 Must, 7 Should, 2 Could, dan 1 Won't/deferred pada rilis awal. ε-NFA tetap deferred.

## 2. Peta implementasi tingkat modul

| Kelompok kebutuhan | Area source utama | Bukti yang relevan |
|---|---|---|
| Definisi, parsing, dan validasi | `src/core/parser.js`, `validator.js`, `model.js`, `limits.js` | Native tests, demo, browser invalid-definition checks |
| Tokenisasi dan validasi string | `src/core/tokenizer.js` | Native tests, illegal input browser scenario |
| Transisi dan simulasi | `src/core/simulation.js` | Native tests, DFA/NFA browser traces, Backward/Run All/Reset |
| Kontrol aplikasi dan status | `src/app/controller.js`, `selectors.js` | Native tests dan browser smoke |
| Graph data mapping | `src/graph/adapter.js` | Native tests dan graph integration checks |
| Graph rendering | `src/graph/renderer.js` | Chromium production-bundle smoke, screenshot samples; visual criteria parsial |
| DOM dan interaksi pengguna | `src/ui/view.js`, `src/ui/styles.css`, `index.html` | Static audit dan browser smoke |
| Dokumentasi | `README.md`, `docs/` | Review dokumentasi Tahap 09 |

Pemetaan rinci per ID tetap berada pada RTM baseline dan dokumen traceability Tahap 06/07. Tabel ini ringkasan navigasi, bukan pengganti RTM.

## 3. Status requirement dan test

Semua ID requirement/AC/TC tetap ada pada baseline. Status verifikasi tidak disimpulkan dari keberadaan kode saja.

- Native regression: 155 test lulus.
- Browser production-bundle smoke: 13 check lulus, ditambah pemeriksaan console dan zoom yang dilaporkan.
- Beberapa visual acceptance AC-012–015 dan AC-024 memiliki evidence parsial.
- Dependency-backed Vitest/build/official E2E terblokir pada environment QA terakhir.
- Seluruh 48 TC dan seluruh 38 Must tidak diklaim telah dieksekusi/lulus.

Untuk hasil aktual, lihat [Testing dan QA Report](testing-and-qa-report.md). Untuk definisi setiap ID dan hubungan requirement–AC–TC, gunakan `design/01-SRS.md` dan `design/01-Requirements-Traceability-Matrix.md`.

## 4. Aturan pemeliharaan

1. Jangan mengganti atau menggunakan ulang ID requirement/AC/TC.
2. Perubahan scope harus dicatat sebagai Change Request dan disetujui sebelum implementasi.
3. Setiap klaim Passed harus mempunyai expected result, actual result, environment, dan evidence.
4. `Blocked` dan `Not Run` tidak boleh diubah menjadi Passed karena alasan administratif.
5. Ketika source berubah setelah baseline, perbarui pemetaan dan jalankan regression yang sesuai.
