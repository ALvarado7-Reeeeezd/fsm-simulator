# UI/UX Design Specification

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Catatan historis persetujuan v1.1: Persetujuan pengguna: 9 Desember 2026, 21.19 WIB (Asia/Jakarta). Seluruh 15/15 kelompok review dan 22/22 UDR (UDR-001–022) disetujui; 0 ditolak, 0 belum disetujui, tanpa catatan revisi. Readiness teknis tetap Ready with Limitations. Revisi v1.1 hanya administratif: tidak mengubah spesifikasi, aset visual, SRS/ADR, prioritas, ID, AC/TC, scope atau hasil audit. 0 CR. Tahap 05–10 tetap Pending; Tahap 05 dan implementasi hanya dimulai setelah instruksi eksplisit berikutnya.

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

## A. Tujuan dan prinsip
Workspace pembelajaran yang menyandingkan definisi formal, diagram dan snapshot. PDF halaman 1 adalah sumber kewajiban; SRS memisahkan 21 Explicit, 17 Derived, 10 Proposed. Tidak mengadopsi tampilan referensi identik. Target: bisa membuat mesin, menguji, menjelaskan hasil, memperbaiki error tanpa berpindah halaman. Keterbatasan: mahasiswa, tanpa backend, native HTML/CSS/JS, Cytoscape.js dan resource bounds. Correctness lebih tinggi dari estetika.
| Prinsip | Penerapan |
| --- | --- |
| Clarity | Panel bernomor, label kontrol kontrak, status dan posisi eksplisit. |
| Learnability | Panduan lima header, contoh teks manual, hint alfabet dan δ. |
| Consistency | Urutan kontrol tetap, token semantik, status dari snapshot. |
| Visibility | i/n, berikutnya, himpunan aktif, status dan error terlihat. |
| Error prevention | Manual DFA/NFA, guard disabled dan controller, tidak auto downgrade. |
| Recovery | Diagnostik lokasi, Create ulang, Retry Graph, Reset menjaga input. |
| Accessibility | Semantic HTML, fokus, status teks, graf ekuivalen. |
| Responsive | Satu halaman; dua kolom lebar, stack sempit, tombol wrap. |
| Cognitive load | Tidak ada menu kompleks, regex atau fitur opsional yang mengalihkan. |
| Completeness | Semua FR-001–031 terwakili; publikasi/deploy merupakan gate rilis. |
## B/C. Research dan proto-persona
Desk research: SRS §D dan 02-UI-UX-Benchmarking.md mendukung pembelajaran, grouping create/simulate/graph dan petunjuk. Tidak ada screenshot referensi, wawancara, survei, viewport test atau runtime reference; 55 REF-TC Blocked. Pain point berikut hipotesis, bukan hasil observasi.
| Proto-persona | Goal / pengetahuan | Pain point (hipotesis) | Perilaku asumsi | Fitur / implikasi |
| --- | --- | --- | --- | --- |
| Mahasiswa pemula | Memahami tupel dan mengikuti trace; dasar teori | Salah header, bingung NFA dan final prefix | Membaca guide, mengikuti langkah satu-satu | Guide inline, diagnostik spesifik, label aktif, Start/Forward |
| Mahasiswa mahir | Menguji mesin dengan cepat; paham δ | Graf padat, kontrol lambat, ingin reproduksi | Menempel teks, Run All dan Backward | Editor luas, fit/zoom, history, status numerik |
| Dosen evaluator | Verifikasi fitur dan teori; mahir | Status palsu, notasi salah, tombol tersembunyi | Uji fixture dan mutasi, cek deploy | Notasi graf tepat, status eksplisit, kontrol tetap, traceability |
| Pembelajar mandiri | Eksplorasi tanpa bantuan dosen; bervariasi | Bingung format dan error, layar kecil | Membuka panduan dan mencoba ulang | Disclosure, stack responsif, error recovery |
## D. User journey dan task analysis
| Stage | User Goal | User Action | System Response | Potential Pain Point | Design Solution |
| --- | --- | --- | --- | --- | --- |
| Orientasi | Paham tujuan | Buka workspace | Editor kosong, DFA default, graf kosong | Tidak tahu mulai | 01/02/03, prompt Create |
| DFA | Definisikan mesin total | Pilih DFA, isi 5 section, Create | Validasi dan graf | DFA parsial | Pesan pasangan yang hilang, tidak downgrade |
| NFA | Definisikan branching | Pilih NFA, isi B, Create | Graf semua edge | Mengira satu cabang | Guide multiple destination dan ∅ |
| Guide | Belajar format | Buka Panduan sintaks | Lima header, contoh, aturan | Takut syntax | Disclosure inline, tanpa auto-load |
| Perbaikan | Koreksi definisi | Baca lokasi error, edit, Create | Graf lama dibuang, validasi ulang | Hasil lama membingungkan | Dirty feedback, error persisten |
| String | Uji input | Ketik string atau kosong | Validasi alfabet | Spasi tersembunyi | Raw no trim, token index |
| Start | Mulai sesi | Start | Posisi 0, initial aktif; kosong langsung final | Mengira simbol pertama dibaca | Posisi 0/n, next symbol |
| Forward | Lihat satu langkah | Step Forward | Snapshot berikut; highlight semua | Final prefix disangka diterima | RUNNING hingga n |
| Backward | Telusuri riwayat | Step Backward | Snapshot sebelumnya, posisi turun | Mengira inverse δ | Hint riwayat, tanpa relayout |
| Run All | Selesaikan sisa | Run All | Final dan history utuh | Mengira tidak bisa mundur | Backward tetap aktif |
| Interpretasi | Pahami hasil | Baca status dan active set | ACCEPTED/REJECTED jika i=n | Error disangka ditolak | Status jenis berbeda, alasan final |
| Ulang | Coba input sama | Reset lalu Start | Input/graf tetap, snapshot baru | Takut kehilangan data | Reset bukan clear editor |
| Edit | Ubah model / string | Edit teks/tipe/string | Invalidasi sesuai jenis | Hasil stale | Clear hasil seketika |
| Mobile | Baca graf/operasikan | Scroll, pinch, pan, Fit | Graf tetap visual, tombol wrap | Kontrol jauh | Urutan graph→sim, tanpa page overflow |
| Gangguan graf | Pulihkan | Retry Graph | Render revision sama | Mengira ditolak | Pesan graf terpisah, matematika tetap |
## E. IA dan F. user flows
Single page, header merek dan judul; main: 01 Definisi mesin (type, textarea, guide, Create, diagnostics); 02 Diagram transisi (toolbar, canvas, legend, disclosure daftar state dan transisi); 03 Simulasi string (input, kontrol, progress, state aktif, status). Guide dan text equivalent native details/summary, tidak membuka halaman/dialog. Dokumentasi rilis di README; tidak ada tautan repo palsu sebelum repo tersedia. DOM mengikuti 01→02→03.
```mermaid
flowchart TD
 A[Buka workspace] --> B[Pilih DFA atau NFA]
 B --> C[Isi 5 section / baca guide]
 C --> D[Create Automaton]
 D --> E{Parser dan validator valid?}
 E -->|tidak| F[Diagnostik lokasi; graf kosong]
 F --> C
 E -->|ya| G[Render graf dan validasi string]
 G --> H{Graf siap?}
 H -->|tidak| R[Graph error; Retry Graph]
 R --> G
 H -->|ya| I{String valid?}
 I -->|tidak| J[INPUT ERROR; edit string]
 J --> I
 I -->|ya| K[READY: Start]
 K --> L[Snapshot posisi 0]
 L --> M{i=n?}
 M -->|ya| N[ACCEPTED atau REJECTED]
 M -->|tidak| O[RUNNING]
 O -->|Forward 1| M
 O -->|Run All sisa| N
 O -->|Backward i>0| P[Snapshot sebelumnya]
 N -->|Backward i>0| P
 P --> M
 O -->|Reset| K
 N -->|Reset| K
```
```mermaid
flowchart LR
 S[Sesi/ready] -->|EDIT_DEFINITION / CHANGE_TYPE| D[Dirty: hapus model, sesi, graf]
 D --> C[Create ulang]
 S -->|EDIT_STRING| T[Hapus sesi, graf tetap; revalidasi token]
 S -->|Graph failure| E[Snapshot tetap; nonaktifkan kontrol kecuali Reset jika sesi ada]
 E -->|RETRY_GRAPH| G[Render model sama; apply snapshot]
 E -->|RESET| H[Tanpa sesi; graf tetap error sampai retry]
```
Flow DFA dan NFA berbeda pada validator: DFA total satu tujuan/pair; NFA set dan pasangan absen ∅. Backward dari final i>0 kembali ke RUNNING, dari i=0 tidak boleh; forward dan Run All hanya i<n; Start hanya READY tanpa sesi, graph ready. Diagram Mermaid belum dirender; kontrak tekstual kanonik. Lihat interaction doc untuk edge cases.
## G/H. Visual direction & identity
| Konsep | Kelebihan | Trade-off | Verdict |
| --- | --- | --- | --- |
| A Modern Educational Tool | Terang, mudah belajar, ringan | Potensi ruang graf kalah dari konten panduan | Adopsi clarity |
| B Professional Developer Workspace | Efisien bagi mahir, dense editor | Cognitive load pemula dan mobile lebih tinggi | Adopsi workspace |
| C Interactive Automata Laboratory | Graf dan kontrol satu area, pembelajaran langkah, hierarki kuat | Perlu koordinasi grid dan responsive | Rekomendasi: C, light theme |
Evaluasi kualitatif: C memberi keterbacaan, discoverability, responsivitas dan kualitas portofolio yang baik tanpa framework; B lebih padat, A lebih edukatif tetapi kurang graf-sentris. Accessibility bergantung token, teks, keyboard bukan tema saja. Tidak ada dark toggle, gradient, glassmorphism, sidebar atau marketing hero. Logo original dua lingkaran dan panah, nama FSM Simulator; tagline opsional “Teori Bahasa dan Otomata / Workspace”. Tone profesional edukatif Indonesia dengan istilah Inggris kontrak. Simbol Q, Σ, δ, q₀, F, ∅, ε dalam guide; tidak diinput jika grammar melarang.
## I/J/S. Layout dan responsive
Alternatif three-panel satu baris terlalu sempit untuk graf pada 1280, dua kolom sama lebar menyia-nyiakan graf, graf dan editor berdampingan + simulasi full width memisahkan kontrol dari graf. Pilih editor kiri 352 px; graf dan simulator bertumpuk kanan; stack semua pada <1024 px. Tidak ada sticky yang menutup fokus atau graf; page scroll alami. DOM dan visual order konsisten.
| Spec | Desktop ≥1024 (1280) | Tablet 600–1023 (768) | Mobile 360–599 (360) |
| --- | --- | --- | --- |
| Header | 64 tinggi; merek + konteks | 64; konteks jika muat | 64; hanya merek |
| Workspace | max 1440; margin 24; gap 16; grid 352 + minmax(0,1fr); pada 1280: 352+864 | margin 24; satu kolom 720 | margin 16; satu kolom 328 |
| Panel | padding 16; radius 12; top 20 setelah header | sama | sama |
| Editor | textarea 320×330; panel min 594, tumbuh jika feedback/guide | 688×330 | 296×330, native scroll; dapat resize vertikal |
| Graf | panel 864×350 target; canvas 832×196; resize dapat memperbesar | 720×350; canvas 688×196 | 328×362; canvas 296×190; hint gestur baris terpisah |
| Simulation | panel min 302; kontrol satu row 76/76/142/136/90; gap 8 | sama; wrap jika perlu | min 414; Start/Reset, Backward/Forward dua kolom 144, Run All full |
| Progress | satu baris posisi/tokens/status; wrap; active set di bawah | sama | status di baris sendiri; wrap; tekstual next/consumed |
| Scroll | page vertical, textarea internal, graph pan/zoom; guide/diagnostic expand | sama | tanpa page overflow; tokens internal scroll, guide wrap |
Pada width 600–700 toolbar/kontrol flex-wrap berdasarkan min-content, bukan disembunyikan. Untuk <360, gunakan margin 12 dan kontrol satu kolom jika label tidak muat. Teks error dan 64-char state label word-break; `min-width:0` pada grid item; input, textarea, text equivalent max-width 100%. Aturan produksi: tinggi min bukan fixed clipping; graf min 190–196px dan dapat diperbesar dengan viewport lebih tinggi/fit. Guide terbuka menambah tinggi panel; diagnostik tidak memaksa scroll graf. Di mobile setelah Create pengguna scroll normal ke graf, tidak auto-jump; status/error inline. Pada saat step tidak ada auto-scroll halaman, hanya scroll token berikut ke view internal jika perlu.

### Wireframe dan high-fidelity
Aset SVG vektor + PNG render statis. Board responsif dan desktop state board adalah montage PNG; file individual sumber presisi. Mockup menggunakan state/fixture yang sama seperti manifest; bukan screenshot aplikasi atau Figma editable. Ukuran editor dan font sesuai token; syntax guide tertutup, diagnostic/graph text dapat expand. Semua tombol tampil sebagai referensi, tidak interaktif. UI target bisa berbeda sedikit dalam native font stack.
| Screen | Viewport | Fixture / input | Posisi | Active states | Status | Enabled (lain disabled) | Aset |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S01 | 1280 | A / kosong | — | — | — | — | [HF-S01-1280.svg](assets/HF-S01-1280.svg) |
| S01 | 1280 | A / kosong | — | — | — | — | [WF-S01-1280.svg](assets/WF-S01-1280.svg) |
| S02 | 1280 | A / 01 | 0 | — | READY | Start | [HF-S02-1280.svg](assets/HF-S02-1280.svg) |
| S02 | 1280 | A / 01 | 0 | — | READY | Start | [WF-S02-1280.svg](assets/WF-S02-1280.svg) |
| S03 | 1280 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset, Step Backward, Step Forward, Run All | [HF-S03-1280.svg](assets/HF-S03-1280.svg) |
| S03 | 1280 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset, Step Backward, Step Forward, Run All | [WF-S03-1280.svg](assets/WF-S03-1280.svg) |
| S04 | 1280 | A / 01 | 2 | ['q1'] | ACCEPTED | Reset, Step Backward | [HF-S04-1280.svg](assets/HF-S04-1280.svg) |
| S04 | 1280 | A / 01 | 2 | ['q1'] | ACCEPTED | Reset, Step Backward | [WF-S04-1280.svg](assets/WF-S04-1280.svg) |
| S05 | 1280 | A / 10 | 2 | ['q0'] | REJECTED | Reset, Step Backward | [HF-S05-1280.svg](assets/HF-S05-1280.svg) |
| S05 | 1280 | A / 10 | 2 | ['q0'] | REJECTED | Reset, Step Backward | [WF-S05-1280.svg](assets/WF-S05-1280.svg) |
| S06 | 1280 | A / 01 | — | — | — | — | [HF-S06-1280.svg](assets/HF-S06-1280.svg) |
| S06 | 1280 | A / 01 | — | — | — | — | [WF-S06-1280.svg](assets/WF-S06-1280.svg) |
| S07 | 1280 | A / 2 | — | — | INPUT ERROR | — | [HF-S07-1280.svg](assets/HF-S07-1280.svg) |
| S07 | 1280 | A / 2 | — | — | INPUT ERROR | — | [WF-S07-1280.svg](assets/WF-S07-1280.svg) |
| S08 | 1280 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset | [HF-S08-1280.svg](assets/HF-S08-1280.svg) |
| S08 | 1280 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset | [WF-S08-1280.svg](assets/WF-S08-1280.svg) |
| S09 | 1280 | B / ba | 1 | [] | RUNNING | Reset, Step Backward, Step Forward, Run All | [HF-S09-1280.svg](assets/HF-S09-1280.svg) |
| S10 | 1280 | A / 10 | 1 | ['q1'] | RUNNING | Reset, Step Backward, Step Forward, Run All | [HF-S10-1280.svg](assets/HF-S10-1280.svg) |
| S11 | 1280 | A+ / kosong | 0 | ['q0'] | ACCEPTED | Reset | [HF-S11-1280.svg](assets/HF-S11-1280.svg) |
| S12 | 1280 | B / abb | 0 | ['s'] | RUNNING | Reset, Step Forward, Run All | [HF-S12-1280.svg](assets/HF-S12-1280.svg) |
| S13 | 1280 | A / 01 | — | — | — | — | [HF-S13-1280.svg](assets/HF-S13-1280.svg) |
| S14 | 1280 | B / ba | 2 | [] | REJECTED | Reset, Step Backward | [HF-S14-1280.svg](assets/HF-S14-1280.svg) |
| S03 | 360 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset, Step Backward, Step Forward, Run All | [HF-S03-360.svg](assets/HF-S03-360.svg) |
| S03 | 360 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset, Step Backward, Step Forward, Run All | [WF-S03-360.svg](assets/WF-S03-360.svg) |
| S03 | 768 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset, Step Backward, Step Forward, Run All | [HF-S03-768.svg](assets/HF-S03-768.svg) |
| S03 | 768 | B / abb | 1 | ['s', 'f'] | RUNNING | Reset, Step Backward, Step Forward, Run All | [WF-S03-768.svg](assets/WF-S03-768.svg) |
S11 A+ kosong (bukan A) menjelaskan initial sekaligus final. S13 dirty, S14 NFA reject melengkapi storyboard. Wireframe S01–S08 desktop dan S03 pada tablet/mobile; HF juga mencakup S09–S14. Seluruh kontrol tetap terpisah. S08 graph error dengan snapshot RUNNING i=1, Reset aktif, Retry Graph; text equivalent tetap tersedia. Guide, diagnostics, empty state, dan text equivalent adalah komponen expanding, bukan halaman baru.
## T. Accessibility
Landmark header/main/sections, satu h1, h2 per panel, fieldset+legend dan radio native, textarea/input label dan aria-describedby. Button native dengan disabled dari selector, focus-visible 2px + offset 2; jangan pakai aria-disabled saja untuk guard. Tab: type→editor→guide→Create→diagnostics (jika tindakan fokus opsional)→zoom−/+ /Fit→text disclosure→string→Start→Reset→Backward→Forward→Run All. Status live region polite atomik untuk posisi/state/status, tidak membaca 2000 karakter setiap step. Error persisten dengan role alert hanya perubahan diagnostik penting saat Create; input error inline aria-invalid; tidak mengalihkan fokus tiap step. Jika kontrol yang fokus menjadi disabled, pertahankan fokus bila browser memungkinkan; jika hilang, pindah ke aksi relevan terdekat (Backward/Reset pada final, Start pada Reset) sekali saja, bukan per-step otomatis. Text alternative: Q, Σ, q₀, F, daftar δ dengan source/symbol/target(s), pasangan NFA kosong dijelaskan, initial/final status, active set. Accessible zoom/fit native; pan/drag gestures visual-only, alternatif teks menyediakan informasi ekuivalen tanpa keyboard drag. Target sentuh 44×44 CSS px (usulan), kontras inherited 4.5 normal/3 bermakna. Reduced motion: disable transisi, tidak autoplay. Pengujian actual pending. Tidak menyatakan WCAG compliance.
## Technical boundary and implementation handoff (Stage 03 aligned)

This UI specification consumes, but does not redefine, the approved Stage 03 contracts:
- Machine type is explicit user metadata (DFA/NFA); the UI must not infer or downgrade the selected type.
- The definition editor uses the exact five required headers and the approved grammar. It must preserve raw input; it must not silently trim names, normalize case, or accept epsilon transitions.
- The graph is a disposable view of a validated model. State IDs in the renderer are generated IDs; the initial-arrow anchor is visual-only and is not a member of Q. All Q states, including isolated/unreachable states, remain visible.
- Snapshot position, activeStates and status come from the simulation/controller selectors. The UI must not independently calculate δ, acceptance, or status. ACCEPTED/REJECTED appears only at the end of the input; INPUT ERROR is a separate validation condition.
- Graph failure is orthogonal to mathematical state: retain the valid model/snapshot, show Retry Graph, disable simulation controls while the graph is unavailable, and allow Reset only when a session exists.
- Cytoscape.js remains the approved renderer choice (ADR-004). The exact package version/license is not pinned by Stage 03 yet. Viz.js is only a conditional fallback after a reproducible failed spike and impact review; no fallback is activated in this design revision.
- UI security uses native text rendering and safe text APIs; no user-provided markup, `innerHTML`, `eval`, or `new Function`.

The UI/UX artifacts remain static specifications and SVG/PNG storyboards. They are not evidence that the parser, controller, Cytoscape renderer, keyboard interactions, browser layout, or accessibility behavior has been implemented or passed.

## Fixture resmi (data desain, bukan mesin hardcoded)
A — DFA bahasa string biner berakhir 1:
```text
#states
q0
q1
#initial
q0
#accepting
q1
#alphabet
0
1
#transitions
q0:0>q0
q0:1>q1
q1:0>q0
q1:1>q1
```
B — NFA bahasa a⁺b*:
```text
#states
s
f
#initial
s
#accepting
f
#alphabet
a
b
#transitions
s:a>s,f
f:b>f
```
A+ = A dengan F={q0,q1}. B+group = B dengan tambahan `s:b>f`; B+U = B ditambah state u tanpa transisi. Variasi hanya untuk demonstrasi notasi, tidak mengubah baseline fixture A/B. A 01: {q0}→{q0}→{q1} ACCEPTED; A 10: {q0}→{q1}→{q0} REJECTED; A kosong REJECTED, A+ kosong ACCEPTED; A 2 INPUT ERROR tanpa sesi. B abb: {s}→{s,f}→{f}→{f} ACCEPTED; B ab: {s}→{s,f}→{f} ACCEPTED; B ba: {s}→∅→∅ REJECTED pada posisi 2, B kosong REJECTED; B c INPUT ERROR.

## Revision note v1.2 — 10 Desember 2026

Revisi v1.2 melengkapi akses sumber Tahap 03 dengan 03-Technology-Stack-and-ADR.md dan 03-Testing-Security-and-Performance-Architecture.md; memperbarui source inventory, audit UX-AUD-030, pemetaan ADR dan test, target QA/performance, serta handover. Seluruh ID, prioritas, requirement, scope, UDR-001–022, keputusan visual dan aset v1.1 dipertahankan. Catatan v1.1 tetap merupakan rekaman persetujuan historis; v1.2 disetujui pengguna pada 10 Desember 2026 dengan status Approved (with limitations). Tidak ada implementasi, pengujian aplikasi, user study, graph spike pass, benchmark, atau deployment yang diklaim.

## Final approval v1.2 — 10 Desember 2026

Persetujuan pengguna: “Oke. Saya Approve ini”. Revisi rekonsiliasi Tahap 03 disahkan sebagai baseline Tahap 04 v1.2 **Approved (with limitations)**. Finalisasi ini administratif; versi tetap v1.2, seluruh keputusan UDR-001–022 dan ADR-001–019, requirement, ID, prioritas, grammar, model, algoritma, kontrak, lifecycle, scope dan aset tidak berubah. Readiness tetap **Ready with Limitations**. UX-AUD-030 ditutup hanya untuk kelengkapan akses sumber; bukti runtime/QA tetap terbuka. Arsip bukti terpisah `03-Verification-Evidence.zip` belum tersedia untuk pemeriksaan ulang; hasil matematis dan graph spike terdahulu tetap berstatus sebagaimana terdokumentasi, bukan hasil uji baru. Tidak ada Change Request atau implementasi baru. Tahap 05–10 tetap Pending; persetujuan ini bukan instruksi memulai Tahap 05.
