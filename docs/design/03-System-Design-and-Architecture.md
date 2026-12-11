# System Design and Architecture

**FSM Simulator | v1.1 | Approved (with limitations) | 9 Desember 2026**

Baseline: SRS v1.1 — Approved; Reference Analysis v1.1 — Approved (with limitations). Keputusan desain Tahap 03 Approved (9 Desember 2026); verifikasi teknis tetap terbatas; tidak ada implementasi atau hasil uji aplikasi.

## A. Executive summary
Solusi: aplikasi statis browser, dibangun dengan Vite, JavaScript ES Modules dan CSS standar; Cytoscape.js hanya adapter visual. Tidak ada server aplikasi, akun, database, PDA, TM, regex/generator acak atau ε-NFA. Prioritas correctness → completeness → testability → reliability → simplicity → maintainability → usability → performance → deployability: core murni dan validasi mendahului graf; satu sumber status dan batas sumber daya; alat build tidak menjadi runtime backend. Wajib PDF: textarea lima komponen, DFA/NFA, graf state lingkaran/final ganda/panah awal/transisi berlabel/interaktif, string, lima kontrol, warna aktif dan hasil akhir, GitHub + host publik.

## B. Source review matrix
PDF lokal diperiksa melalui ekstraksi dan render halaman 1. Dokumen tahap sebelumnya dibaca dari sumber project; register dihitung secara struktural. Hierarki: PDF > SRS Approved > temuan referensi > teori formal > dokumentasi resmi > usulan. Tidak ditemukan konflik yang memerlukan CR. Tidak mengklaim kesetaraan runtime referensi.
| Sumber | Versi | Status | Akses | Informasi | Relevansi | Batas |
| --- | --- | --- | --- | --- | --- | --- |
| 01-Master-Requirements-Checklist.md | v1.1 | Approved | Tersedia | Prioritas dan gate | Constraint | Bukan bukti implementasi |
| 01-Project-Handover.md | v1.1 | Approved | Tersedia | Semantik dan persetujuan | Constraint | Bukan bukti implementasi |
| 01-Requirement-Audit.md | v1.1 | Approved | Tersedia | Audit baseline, bukan QA | Constraint | Bukan bukti implementasi |
| 01-Requirements-Traceability-Matrix.md | v1.1 | Approved | Tersedia | 48 pemetaan dan 20 SR | Constraint | Bukan bukti implementasi |
| 01-SRS.md | v1.1 | Approved | Tersedia | Definisi, BR, AC/TC, fixture dan TBD | Constraint | Bukan bukti implementasi |
| 02-FSM-Input-Format-Analysis.md | v1.1 | Approved (with limitations) | Tersedia | Sintaks kandidat, fixture, tipe | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Feature-Adoption-and-Decision-Register.md | v1.1 | Approved (with limitations) | Tersedia | Strategi 5/9/10/2, TBD | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Project-Handover.md | v1.1 | Approved (with limitations) | Tersedia | Constraints lanjutan | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Reference-Analysis-Audit.md | v1.1 | Approved (with limitations) | Tersedia | Batas bukti dan audit | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Reference-Application-Analysis.md | v1.1 | Approved (with limitations) | Tersedia | Profil, batas observasi | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Reference-Feature-Inventory.md | v1.1 | Approved (with limitations) | Tersedia | 26 fitur, 29 komponen | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Reference-Test-Report.md | v1.1 | Approved (with limitations) | Tersedia | 55 blocked, 14 evidence | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Requirement-Coverage-and-Gap-Analysis.md | v1.1 | Approved (with limitations) | Tersedia | 16 gap dan coverage | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-Simulation-Behavior-Analysis.md | v1.1 | Approved (with limitations) | Tersedia | Oracle dan lifecycle | Masukan desain | Runtime/source reference belum diverifikasi |
| 02-UI-UX-Benchmarking.md | v1.1 | Approved (with limitations) | Tersedia | Heuristik, viewport usulan | Masukan desain | Runtime/source reference belum diverifikasi |
| TUGAS PROJECT.pdf | Tidak dinyatakan | Sumber primer | Tersedia | Wajib akademis, halaman 1 | Constraint | Tidak menetapkan stack/grammar/deadline |
| FSM-SIMULATOR-Website-contoh-atau-acuan.txt | Tidak dinyatakan | Rujukan | Tersedia | URL resmi | Masukan desain | URL saja |
| Project Instructions | — | Aktif | Tersedia | SDLC, kualitas, modularitas, scope | Constraint proses | Tidak menentukan versi library |

Register terverifikasi: 20 SR, 34 FR, 14 NFR, 16 BR, 10 US, 10 UC, 48 AC/TC; 38 Must, 7 Should, 2 Could, 1 Won’t. Tahap 02: 26 fitur, 29 komponen, 14 evidence, 55 REF-TC Blocked/0 Executed, 16 gap, 0 CR; Adopt 5, Improve 9, Defer 10, Exclude 2. Gap tidak sama dengan bug. Lihat matriks desain untuk mitigasi.

## D. Context dan high-level architecture
```mermaid
flowchart LR
 U[Mahasiswa atau dosen] --> B[Browser FSM Simulator]
 H[Static host] -->|HTML CSS JS| B
 R[GitHub repository] -->|CI build| H
 B -->|Diagram dan status| U
```
Host hanya menyajikan aset; tidak menerima definisi/string untuk simulasi. Paket dependency diperoleh saat build. Tidak memerlukan request ke API eksternal setelah aset dimuat.

```mermaid
flowchart TD
 U[User] --> V[ui/view.js editor dan controls]
 V --> C[app/controller.js]
 C --> P[core/parser.js]
 C --> M[core/validator.js]
 M --> F[Validated MachineModel]
 C --> T[core/tokenizer.js]
 C --> S[core/simulation.js]
 F --> S
 S --> H[Session history internal]
 C --> A[graph/adapter.js]
 F --> A
 C --> G[graph/renderer.js]
 A --> G
 H -->|snapshot read only| C
 C -->|view model| V
```
Diagram aliran data (panah data, bukan seluruhnya import): controller memegang model dan sesi, UI memancarkan event. Core tidak mengenal DOM, CSS, framework atau Cytoscape. Adapter murni mengubah model menjadi graph data; renderer menyimpan posisi/pan/zoom saja. UI tidak menghitung acceptance.

### Component diagram (port boundaries)
```mermaid
flowchart LR
 subgraph Presentation
  V[view.js]
  S[selectors.js]
 end
 subgraph Application
  C[controller.js]
 end
 subgraph Domain
  P[parser.js]
  K[validator.js]
  M[model.js]
  T[tokenizer.js]
  E[simulation.js]
 end
 subgraph Visualization
  A[adapter.js]
  R[renderer.js]
 end
 V -->|AppEvent| C
 C --> P & K & T & E
 K --> M
 C --> S
 C --> A & R
 S -->|ViewState| V
 A -->|GraphData| R
```
Batas komponen menunjukkan koordinasi runtime; diagram dependency import terpisah pada dokumen kontrak. Controller menerima port renderer dan view melalui main, bukan mengimpor DOM.

## E. Data flow dan ownership
```mermaid
flowchart TD
 D[Raw draft dan machine type] --> P[Parse sections dan lines]
 P --> V{Semantic validation}
 V -->|invalid| E[Diagnostic tanpa model aktif]
 V -->|valid| M[Immutable model revision]
 M --> G[Graph data]
 I[Raw string] --> T[Tokenize and validate]
 M --> T
 T -->|valid| S[Start snapshot 0]
 S --> F[Forward union atau singleton]
 F --> H[History cursor]
 H --> O[Snapshot dan status]
 G --> R[Renderer]
 O --> R
 O --> U[UI view]
 X[Edit atau Reset] -->|invalidate atau clear| H
```
| Data | Owner | Consumer | Lifetime |
|---|---|---|---|
| Raw definition, selected type, raw string | controller | UI, parser/tokenizer | hingga edit berikut |
| Parsed data + spans | parser result sementara | validator | transaksi Create |
| Validated model + revision | controller; immutable by ownership | simulation, adapter | sampai edit definisi/tipe |
| Tokens + input revision | controller; immutable | simulation | sampai edit |
| Session/history | simulation.js; controller sole writer via contracts | selector/renderer snapshot | Start sampai Reset/edit |
| Graph data | adapter output disposable | renderer | satu model revision |
| Layout/zoom/pan | renderer | graph only | sampai model berubah |
| UI view state | selector output | view | setiap commit |

## S. Integration and failure policy
Controller serializes events di event loop; setiap aksi menghasilkan candidate lalu commit satu kali. Edit definisi/tipe menaikkan modelRevision, menghapus active model, session dan graf; draft tetap ada, tidak memakai last-good secara diam-diam. Create mempublikasikan hanya model yang lolos; input string divalidasi ulang. Edit string menaikkan inputRevision, membatalkan session dan highlight, mempertahankan graf model valid. Start hanya setelah Create sukses dan string valid serta graf siap; kontrol sesi diblokir bila graf gagal sampai retry. Error renderer tidak mengubah hasil matematika yang sudah dikomit; UI menunjukkan snapshot sah plus pesan graf tidak tersedia. Retry dari model dan snapshot yang sama; modelRevision dan renderEpoch menolak callback stale. Run All bounded sinkron, render sekali di akhir; jika benchmark gagal, ADR ditinjau sebelum implementasi worker/chunking. Tidak ada copy mutable status di UI.

## X. Deployment architecture
```mermaid
flowchart LR
 A[Developer clean clone] --> B[npm ci dan test]
 B --> C[Vite build dist]
 C --> D[GitHub Actions Pages artifact]
 D --> E[GitHub Pages]
 E --> F[Browser publik]
```
Satu repository GitHub, main dilindungi CI jika tersedia, branch fitur dan commit kecil. Node 22 LTS patch yang memenuhi minimal 22.12 (verifikasi saat setup), npm lockfile; npm ci, npm run dev, npm test, npm run test:e2e, npm run build, npm run preview. Vite base `/nama-repo/` untuk project Pages, `/` untuk root/custom domain; aset import/relative, tidak hardcode path root. Build dist, Actions upload/deploy setelah test; permissions contents read, pages write, id-token write pada job deploy, environment github-pages. Tidak ada secret di bundle/env; release metadata commit SHA di build, tag dan README tautan; verifikasi URL bersih, console/network, fixture A/B dan commit yang sama. Rollback dengan revert commit atau rebuild tag yang diketahui baik. Alternatif Netlify/Vercel dengan dist, base `/`, source GitHub. Tidak ada deploy aktual. Lisensi project ditetapkan pemilik; third-party notices dan atribusi referensi tetap disimpan.

## Risks and references
Risiko: notasi canvas, layout padat, input besar, snapshot alias, stale callbacks, kompatibilitas package dan path deploy. Gate terpisah untuk graph spike, core oracle, QA browser, deployment. Detail otoritatif: [03-Technology-Stack-and-ADR.md](03-Technology-Stack-and-ADR.md); [03-Project-Structure-and-Module-Contracts.md](03-Project-Structure-and-Module-Contracts.md); [03-FSM-Data-Model-and-Input-Grammar.md](03-FSM-Data-Model-and-Input-Grammar.md); [03-FSM-Algorithms-and-Simulation-Engine.md](03-FSM-Algorithms-and-Simulation-Engine.md); [03-Graph-Visualization-and-UI-Integration.md](03-Graph-Visualization-and-UI-Integration.md); [03-Testing-Security-and-Performance-Architecture.md](03-Testing-Security-and-Performance-Architecture.md); [03-Requirements-to-Design-Traceability-Matrix.md](03-Requirements-to-Design-Traceability-Matrix.md); [03-Implementation-Roadmap-and-Design-Audit.md](03-Implementation-Roadmap-and-Design-Audit.md); [03-Project-Handover.md](03-Project-Handover.md).


## Catatan persetujuan v1.1 — 9 Desember 2026
- Pengguna menyetujui 15/15 kelompok keputusan dalam review Tahap 03, tanpa keputusan ditolak, tanpa catatan revisi. ADR-001–019 disahkan sebagai baseline teknis (Approved); status dokumen Approved (with limitations), readiness Ready with Limitations.
- Revisi administratif dari v1.0 Draft for Review: tidak ada perubahan desain substantif, scope, ID requirement/AC/TC, prioritas, grammar, algoritma atau kontrak. SRS v1.1 tetap Approved; Tahap 02 tetap Approved (with limitations); 0 CR.
- Persetujuan desain bukan bukti implementasi, kelulusan AC/TC, atau verifikasi runtime. 635 perbandingan matematis adalah bukti yang diwarisi; graph spike tetap Blocked, 55 REF-TC tetap Blocked, dependency/lisensi aktual, render Mermaid, benchmark, QA browser dan deployment tetap belum terverifikasi.
- Fallback Viz.js bersyarat jika notasi Cytoscape.js gagal diverifikasi; wajib tetap memenuhi seluruh AC terkait graf, termasuk interaksi langsung. Tidak mengaktifkan fallback tanpa bukti dan review dampak.
- Tahap 03 selesai secara administratif. Tahap 04/05 dan implementasi belum dimulai; lanjut hanya atas instruksi pengguna berikutnya.
