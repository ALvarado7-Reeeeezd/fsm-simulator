# FSM Simulator

**Aplikasi pembelajaran Deterministic Finite Automaton (DFA) dan Nondeterministic Finite Automaton (NFA)**  
Mata Kuliah: Teori Bahasa dan Otomata  
Versi source: `0.7.0`  
Status dokumentasi: **Draft untuk review Tahap 09**  
Status project: Tahap 01–08 disetujui pemilik project; QA Tahap 08 diterima dengan keterbatasan yang dicatat.

FSM Simulator adalah aplikasi web sisi-klien untuk menuliskan definisi mesin hingga lima komponen, memvalidasi DFA/NFA tanpa transisi epsilon, memvisualisasikan graf transisi, dan menjalankan simulasi string secara bertahap.

## Fitur utama

- Editor teks untuk lima komponen FSM: `Q`, `Σ`, `δ`, `q₀`, dan `F`.
- Pemilihan tipe mesin secara eksplisit: DFA atau NFA.
- Parsing dan validasi sintaksis serta semantik definisi.
- Validasi DFA total dan deterministik; tidak membuat sink state otomatis.
- Dukungan NFA tanpa epsilon dengan himpunan state aktif.
- Diagram state, final state, panah awal, edge berarah, label, dan self-loop.
- Penanda visual untuk seluruh state aktif.
- Input string dengan validasi alfabet.
- Simulasi `Start`, `Step Forward`, `Step Backward`, `Run All`, dan `Reset`.
- Posisi pembacaan, simbol yang telah/belum dibaca, state aktif, serta status hasil.
- Kontrol graf `Zoom in`, `Zoom out`, dan `Fit`, serta interaksi kanvas yang disediakan renderer.

## Teknologi

| Teknologi | Versi pada package lock | Peran |
|---|---:|---|
| JavaScript ES Modules | — | Implementasi aplikasi |
| HTML5 dan CSS | — | Struktur dan tampilan |
| Node.js | `>=22.12 <23` | Runtime tooling |
| Cytoscape.js | `3.35.0` | Visualisasi graf |
| Vite | `8.4.2` | Development server dan build |
| Vitest | `5.1.2` | Unit/integration test runner |
| Playwright Test | `1.65.2` | Browser E2E test runner |

## Menjalankan aplikasi

Prasyarat: Node.js versi `>=22.12 <23` dan npm.

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal. Aplikasi berjalan di browser; tidak memerlukan server aplikasi, akun, atau database.

## Perintah project

```bash
npm run dev          # Menjalankan development server
npm run test:native  # Menjalankan native Node test suite
npm test             # Menjalankan Vitest
npm run demo         # Menjalankan contoh DFA/NFA
npm run benchmark    # Mengukur jalur komputasi Core FSM
npm run build        # Membuat production bundle
npm run preview      # Menyajikan hasil build secara lokal
npm run test:e2e     # Menjalankan Playwright Test
```

Perintah di atas adalah instruksi penggunaan. Hasil eksekusi QA aktual dan batasannya dijelaskan pada [laporan QA](docs/testing-and-qa-report.md).

## Dokumentasi

Mulai dari [Indeks Dokumentasi](docs/index.md).

| Dokumen | Isi |
|---|---|
| [Panduan Pengguna](docs/user-guide.md) | Cara membuat mesin dan menjalankan simulasi |
| [Instalasi dan Menjalankan](docs/installation-guide.md) | Prasyarat, instalasi, development, build, dan test |
| [Format Input dan Grammar](docs/input-format-and-grammar.md) | Lima section, sintaks transisi, validasi, dan batas input |
| [Teori FSM dan Algoritma](docs/fsm-theory-and-algorithms.md) | Definisi formal, transisi DFA/NFA, acceptance, dan contoh trace |
| [Arsitektur Sistem](docs/system-architecture.md) | Lapisan Core, App, Graph, UI, dan aliran data |
| [Panduan Developer](docs/developer-guide.md) | Struktur source, kontrak modul, dan praktik pengembangan |
| [Testing dan QA](docs/testing-and-qa-report.md) | Hasil aktual Tahap 08 dan keterbatasan pengujian |
| [Requirements Traceability](docs/requirements-traceability.md) | Hubungan baseline requirement, source, dan evidence |
| [Known Limitations](docs/known-limitations.md) | Batasan yang masih perlu diketahui |
| [Referensi](docs/references.md) | Dokumen baseline dan dependency pihak ketiga |

Dokumen desain dan persetujuan tahap sebelumnya tetap disimpan di `docs/design/` dan tidak digantikan oleh dokumen ringkasan ini.

## Struktur source

```text
src/
├── main.js
├── core/
│   ├── limits.js
│   ├── model.js
│   ├── parser.js
│   ├── validator.js
│   ├── tokenizer.js
│   └── simulation.js
├── app/
│   ├── controller.js
│   └── selectors.js
├── graph/
│   ├── adapter.js
│   └── renderer.js
└── ui/
    ├── view.js
    └── styles.css
```

## Scope dan batasan

Rilis ini mendukung DFA dan NFA **tanpa epsilon-transisi**. ε-NFA, PDA, Turing Machine, akun, autentikasi, database pengguna, dan kolaborasi real-time berada di luar scope rilis ini. Format definisi bersifat eksplisit dan berbasis lima header; lihat [grammar](docs/input-format-and-grammar.md).

QA Tahap 08 disetujui untuk cakupan terfokus dengan keterbatasan. Native suite 155/155 lulus dan pemeriksaan browser terfokus lulus pada skenario yang dicatat. Clean dependency install, eksekusi ulang Vitest, fresh Vite build, dan official Node Playwright E2E belum berhasil dijalankan pada environment pemeriksaan terakhir. Karena itu dokumentasi ini **tidak** menyatakan seluruh 48 test case atau seluruh 38 requirement Must telah lulus.

## GitHub, deployment, dan lisensi

Push repository dan deployment publik merupakan Tahap 10 dan belum dilakukan pada baseline ini. Belum ada URL publik atau commit release yang dapat dicantumkan. Lisensi project sendiri belum ditetapkan; jangan menambahkan `LICENSE` tanpa keputusan pemilik project. Inventaris dependency langsung tersedia di `THIRD_PARTY_NOTICES.md` dan belum merupakan audit lisensi transitive lengkap.

## Status dokumen

Dokumen ini disusun pada Tahap 09 sebagai draft untuk review. Setelah diperiksa dan disetujui, versi final dapat dipakai sebagai dokumentasi repository dan/atau bahan Word akademik.
