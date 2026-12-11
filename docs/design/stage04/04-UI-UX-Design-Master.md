# FSM Simulator — UI/UX Design Master

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

Dokumen mandiri untuk konteks tahap 05–07. Berisi spesifikasi, token/komponen, interaksi, audit/UDR/traceability dan handover teknis; referensi aset tambahan bersifat opsional.

# UI/UX Design Specification

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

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


---

# Design System and Component Library

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

## K. Design system — Approved tokens
Original logo two nodes plus arrow. Primary action blue; secondary action neutral outline. Active amber separate from success green. Error red is shared pigment, but label, region and icon distinguish INPUT ERROR vs REJECTED vs definition/graph error. Semantic tokens for errors use warning for graph unavailable/resource context; unexpected uses error. READY neutral, RUNNING blue. Consumed muted surface with “Dibaca”, next outline+text “Berikutnya”, unconsumed white. No global color status based on active final.
| Token | HEX | Role |
| --- | --- | --- |
| color-background | #F1F5F9 | bg |
| color-surface | #FFFFFF | surface |
| color-text-primary | #0F172A | text |
| color-text-secondary | #334155 | secondary |
| color-text-muted | #475569 | muted |
| color-border-subtle | #CBD5E1 | border |
| color-border-control | #64748B | outline |
| color-action-primary | #1D4ED8 | primary |
| color-action-hover | #1E40AF | hover |
| color-status-running-bg / color-current-symbol | #DBEAFE | selected |
| color-status-accepted | #166534 | success |
| color-status-accepted-bg | #DCFCE7 | successbg |
| color-status-rejected / color-error | #991B1B | error |
| color-error-bg | #FEE2E2 | errorbg |
| color-warning | #92400E | warning |
| color-warning-bg | #FEF3C7 | warningbg |
| color-graph-active | #FDE68A | active |
| color-graph-active-outline | #92400E | activeborder |
| color-focus | #2563EB | focus |
| color-disabled-bg / color-consumed-bg | #E2E8F0 | disabled |
| color-disabled-text | #475569 | disabledtext |
| color-graph-canvas | #F8FAFC | canvas |
CSS naming handoff only: prefix `--` for custom properties; aliases separated above are independent semantic names with same value. Accent = current/selected blue #DBEAFE, secondary = #334155. Warning = #92400E on #FEF3C7. Graph active = #FDE68A / #92400E. Border subtle decorative only; interactive field boundary uses outline #64748B.
| Token / style | Value |
| --- | --- |
| font-body | system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif |
| font-mono | ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace |
| h1 | 20/28px 600; design board display 24/32 |
| h2 | 18/26px 600 |
| body | 14/20px 400 |
| label/button | 14/20px 600 |
| helper/legend | 12–13/18px 400 |
| status | 12/18px 600 |
| editor/string/token | 14/20px 400; mono |
| space-1/2/3/4/6/8 | 4/8/12/16/24/32 px |
| radius-sm/md/lg | 4/6/12 px |
| border | 1px controls/panels; graph 2px; focus2px offset2 |
| elevation | none by default; optional 0 1px 2px rgba(15,23,42,.08) only panel separation |
| icons | original simple line 16–20 px, stroke 2; labels remain; minus/plus/arrow/play/reset, status check/cross/! |
| motion | hover color 120ms ease-out optional, pressed darken; no graph animation; reduced motion none |
Default controls: white, outline; hover selected pale or darker primary; pressed no position shift; focus ring #2563EB 2px offset 2 with surface gap; disabled bg #E2E8F0 text #475569 and no activation, no hover. Error controls outline #991B1B + text error; selected type has radio dot and border, no color-only. Create primary always except transient busy reentrancy; Start primary READY and Step Forward primary RUNNING; other actions secondary. No faux loading: synchronous calls render once, busy lock only if needed per controller/actual graph render. For low-fi monochrome board, no color semantics intended. Actual fonts are system; SVG uses DejaVu fallback rendered at target sizes.
## L. Component library
Shared anatomy: label + content + feedback; padding 16 panels, 8–12 internal. All buttons radius6, surfaces radius12, text input/textarea radius6; text color primary unless semantic. Secondary text muted; focus as above, error text red, status palettes; layout fluid, wrap on mobile. Per-component specifics and planned verification below; verification is planned unless static evidence stated.
| ID | Name | Anatomy | Size/type | Variants/state | Reads | Emits | Requirement | Accessibility/responsive + verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UI-001 | Header | Logo, h1, context | 64h; 20/28 600 | static | identity | — | NFR-001 | landmark/h1; context hidden small; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-002 | Machine type selector | fieldset, legend, DFA/NFA radio | 80×44; gap8 | selected/hover/focus | selectedType | CHANGE_TYPE | FR-003/004/030 | radio arrow navigation, DFA default; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-003 | Definition editor | label, textarea, hint | width100%, 330h, 14/20 mono | default/focus/error | raw definition | EDIT_DEFINITION | FR-001/002/005–011 | native textarea; preserve whitespace; no line gutter; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-004 | Syntax guide | details, summary, grammar, text fixture | summary min44; body14/20 | open/closed/focus | static guide | local disclosure | NFR-001/013 | native details; no auto fill; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-005 | Primary button | text + optional icon | 44h, 14/20 600, pad12 | hover/pressed/focus/disabled | control availability | CREATE / START / FORWARD | FR-005/018/019/020 | native button; Create full width; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-006 | Secondary button | text | 44h pad12 | hover/pressed/focus/disabled | controls | RESET / BACKWARD / RUN_ALL / RETRY_GRAPH | FR-021/022/023/031 | native; outline; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-007 | Icon button | minus/plus with accessible name | 44×44 | hover/pressed/focus/disabled | graph ready | renderer visual only | FR-015 | title + aria-label; Fit text; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-008 | Simulation control group | five separate controls | 44h gap8; wrap | derived flags | ControlState | START / RESET / BACKWARD / FORWARD / RUN_ALL | FR-018–023/031 | fixed order, mobile grid; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-009 | String input | label, input, helper, error | 44h 100%, mono14/20 | default/focus/error | raw string, token diagnostic | EDIT_STRING | FR-016/017/028 | no trim/autocorrect; empty actual value; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-010 | Validation message | icon + persistent text | 14/20, gap8 | valid/dirty/invalid | model state, diagnostic | — | FR-005–011/030 | role alert on Create error; text wrap; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-011 | Diagnostic list | summary + location + message | 14/20; gap8; list | syntax/semantic/type/resource | diagnostics | — | FR-006–011 | line/col when present, no invented positions; cap per baseline; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-012 | Graph viewport | canvas / placeholder / error | min196 desktop,190 mobile | none/ready/error | GraphData, snapshot | renderer interactions only | FR-012–015/024 | name/description + text equivalent; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-013 | Graph toolbar | zoom−/+ and Fit | 44h gap8 | ready/disabled | graph readiness | renderer visual only | FR-015 | native controls keyboard, no custom AppEvent; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-014 | Graph legend | circle/double/arrow/active label | 12–13/18; wrap | static while valid | notation | — | FR-012–014/024 | text + symbols; no color only; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-015 | Graph state indicator | circle + name + optional active label | 60 diameter; ring gap6 | inactive/final/initial/active combinations | node, snapshot | drag visual only | FR-012/013/024 | active text elsewhere; no semantics change; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-016 | Status indicator | text label + explanation | min28h, 12/18 600 | READY/RUNNING/ACCEPTED/REJECTED/input error | derived status | — | FR-026–031 | live region status; never stale; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-017 | String progress tracker | i/n, tokens, consumed/next text | 24×28 token gap6; mono14 | none/current/consumed/unconsumed/end/empty | valid tokens + position | — | FR-025/028 | accessible summary; scroll internal; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-018 | Active state display | ordered set or ∅ or — | 14/20; wrap | none/single/multiple/empty | snapshot | — | FR-019/020/024/029 | readable set, not color alone; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-019 | Empty state | heading + next action hint | canvas center,16/24 | initial/dirty/invalid | model absent | — | FR-001/011/030 | no old graph; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-020 | Error state | inline issue + retry if graph | 14/20; persistent | definition/input/resource/graph/unexpected | diagnostics, graph status | RETRY_GRAPH if relevant | FR-011/017/031 NFR-003 | role alert; no toast only; check keyboard/viewport + applicable AC/TC in trace matrix |
| UI-021 | Help disclosure / graph text | summary + model tuple/transitions | 44 summary; 14/20 body | open/closed | model or static info | local disclosure | FR-002/015 NFR-008 | available even graph error; no invalid graph text; check keyboard/viewport + applicable AC/TC in trace matrix |
## M. Definition editor
Native textarea no third-party editor, syntax highlighting or synchronized gutter (cost/risk accessibility); diagnostics show line/column when available. CSS wrap off for formal text inside textarea, scroll horizontally internally for long lines; no page overflow; spellcheck=false, autocapitalize=off, autocomplete=off where supported. Preserve CRLF behavior per grammar; no auto-format. Placeholder “Tulis #states, #initial, …” not a valid machine, guide gives complete A and B examples to type manually. Set 330px min-height, resizable vertically; Create even if empty. Error list immediately after Create: “DFA belum lengkap: transisi dari q1 untuk simbol 1 belum didefinisikan.” No invented line if missing pair. For syntax errors report 1-based original line/col. Initial state exactly one. Text displays user input as textContent, never HTML.
## N. Graph styling target
Canvas #F8FAFC, optional subtle dot pattern #CBD5E1 (decorative); graph real nodes circle 60×60 at zoom1, fill white, stroke #475569 2px; labels mono 15/20 600, center. For names up to 64 char: keep circle, display abbreviated name only when necessary with explicit ellipsis; full name and stable unique ID in text equivalent; if ambiguous use unique shortened identifiers or fit text size with review, never silently conflate nodes. Target minimum gap center 100 px, for 2 nodes ~190, fit padding 24; circle layout Q order (approved), spacing/layout spike pending. Final ring border-style double total ~6px, inner radius 24, outer30; active fill amber and dark amber outline 2–3px, keep ring. Active non-color: text list always, optional “AKTIF” outside node label if collision allows; mockup shows label. Initial arrow 2px line + triangle, no visible aux circle; anchor follows initial node drag. All transitions arrow at target with 2px stroke #475569 and clear triangle ~10–12px. Loop bezier separate above node; reverse edges on separate curves; group symbols in alphabet declaration order with comma + space, no loss; no synthetic sink. Edge label plain mono14, text background canvas when overlaps, no markup. Unreachable states shown, even isolated. Initial+final ring plus arrow. Wheel/pinch zoom, drag background pan, drag real node visual only, Fit explicit, zoom ± relative step proposed factor 1.2 with bounds 0.25–3 (verify renderer). ResizeObserver resize without resetting zoom each step; graph layout only on model change, not snapshot. On graph error show Retry Graph, text equivalent retained; highlight none because canvas unavailable, snapshot still textual. No graph editor. Exact double-ring, loop, label and gestures gated on actual Cytoscape spike. Stage 03 alignment: Cytoscape.js remains ADR-004 selection; GraphData is projected from the validated model, generated node/edge IDs are renderer-only, and aux0/initial-arrow anchor is not a mathematical state. Graph updates consume the same revision/snapshot as the UI, do not relayout on Forward/Backward, and must preserve the final ring when a node is active. The previously attempted spike is Blocked, not passed or failed; exact package version and transitive licenses remain unverified. Viz.js must not be activated without a reproducible failed spike and impact review. Board: [Graph notation](assets/BOARD-Graph-Notation.svg). Design system/component board: [Tokens](assets/BOARD-Design-System-Components.svg).


---

# Interaction, UI States and Microcopy

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

## O/P. Simulation controls and string progress
Urutan visual dan DOM: Start, Reset, Step Backward, Step Forward, Run All. Start primary saat READY; Forward primary saat RUNNING. Reset secondary non-destructive terhadap input. Semua tombol diberi label tetap. Run All bukan autoplay; bounded synchronous hingga akhir, render sekali, history tetap. Status snapshot hanya dari selector; tidak dihitung kembali di UI. Jangan auto Start setelah Create. Invalid guard tidak mengubah data, bahkan dispatch langsung. Pada CREATE ulang ketika model valid, revalidasi dan hapus sesi sebelumnya (kontrak 03).
String native single-line input, autocapitalize/autocorrect off, tidak trim, kosong aktual `""`, placeholder “Kosong = ε”. Token valid satu ASCII alnum sesuai alfabet; error menunjukkan indeks token 1-based. Progress memakai i/n, consumed count, simbol berikut (j=i bila i<n), styling consumed muted, next outline biru, unconsumed putih; saat akhir tidak ada next. Teks eksplisit “Dibaca: i · Berikutnya: x”. Untuk string panjang sampai 2.000 code points, strip token scroll-x internal; setiap chip 24×28, gap6, fokus tidak pindah; hanya scroll internal agar current terlihat. Jangan scroll halaman atau membuat 2000 tab stop. Accessible summary berisi i/n dan next, detail consumed/unconsumed bisa dibaca pada strip dan disclosure tanpa live announcement seluruh string; input tetap dapat diedit. No valid model/string → progress —, tanpa snapshot valid → 0/n dan aktif —. Empty input 0/0, tampil ε (kosong) di progress, tidak mengisi ε aktual. B abb positions: 0/3 next a {s}; 1/3 consumed a next b {s,f}; 2/3 consumed ab next b {f}; 3/3 consumed abb no next {f}, ACCEPTED. Sebelum akhir semua RUNNING termasuk jika ∅.
## Q. Control availability matrix (warisan 03)
Y enabled, N disabled; urutan kolom sama dengan matriks 03, urutan visual berbeda seperti di atas. Type, editor, string, Create selalu tersedia termasuk definisi kosong; graph controls hanya graph READY. Jika graph sedang render, gunakan guard readiness, bukan progress palsu. Reset tanpa sesi no-op bila dipanggil secara internal. Reset saat graph error tetap menghapus sesi saja dan tidak memperbaiki renderer. Error graph bisa terjadi pada final; status matematika final dipertahankan dengan banner terpisah.
| Kondisi | Start | Forward | Backward | Run All | Reset |
| --- | --- | --- | --- | --- | --- |
| Initial / dirty / invalid definition | N | N | N | N | N |
| Valid model, invalid string | N | N | N | N | N |
| READY, graph ready | Y | N | N | N | N |
| RUNNING i=0 | N | Y | N | Y | Y |
| RUNNING 0<i<n | N | Y | Y | Y | Y |
| Final i=n>0 | N | N | Y | N | Y |
| Final n=0 | N | N | N | N | Y |
| Reset selesai, valid + graph ready | Y | N | N | N | N |
| Graph error no session | N | N | N | N | N |
| Graph error session exists | N | N | N | N | Y |
UI state matrix: kondisi visual bukan enum baru. Multiple/empty active adalah variasi snapshot. Matriks ini direkonsiliasi langsung dengan 03-Graph-Visualization-and-UI-Integration.md v1.1: Start hanya saat model dan string valid serta graph READY; Forward/Run All hanya saat i<n; Backward hanya saat i>0; Reset hanya bila session ada. Retry Graph adalah aksi recovery terpisah, bukan tombol simulasi kelima. Graph error tanpa session menonaktifkan seluruh kontrol simulasi; graph error dengan session mempertahankan status/snapshot tekstual dan hanya Reset tetap aktif dari lima kontrol. String kosong diputuskan segera pada Start dengan posisi 0/0; belum ada session berarti belum ada active snapshot. Tidak ada status ACCEPTED/REJECTED pada prefix sebelum n. Tombol enabled/disabled simulasi mengikuti tabel di atas untuk setiap baris; recovery tidak mengesampingkan guard. Graph error overrides controls; resource/technical error memakai keadaan committed aktual.
| Kondisi | Editor | Graf | Highlight | Posisi | Active text | Status/presentation | Feedback | Recovery/active action | Mockup | Req |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Initial | blank / default DFA | empty | none | — | — | Belum ada mesin | Create hint | Create | S01 | FR-001/030/031 |
| Dirty | draft changed | clear | none | — | — | Definisi berubah | Create ulang | Create | S13 | FR-030/031 |
| Invalid definition | draft preserved | clear | none | — | — | Definisi tidak valid | diagnostics | edit & Create | S06 | FR-005–011/031 |
| Valid + invalid input | valid | ready | none | — | — | INPUT ERROR | token error | edit string | S07 | FR-017/030/031 |
| READY | valid | ready | none | 0/n | — | READY | no error | Start | S02 | FR-018/025/031 |
| RUNNING i=0 | valid | ready | q₀ | 0/n | {q₀} | RUNNING | no error | Forward / Run All / Reset | S12 | FR-018/024/025 |
| RUNNING i>0 | valid | ready | all A | i/n | A | RUNNING | no error | Forward / Backward / Run All / Reset | S03/S10 | FR-019–025 |
| RUNNING A=∅ | valid | ready | none | i/n | ∅ | RUNNING | info no state | Forward / Backward / Run All / Reset | S09 | FR-029 |
| Final accepted | valid | ready | all A | n/n | A | ACCEPTED | final reason | Backward if n>0 / Reset | S04/S11 | FR-026/028 |
| Final rejected | valid | ready | all A or none | n/n | A or ∅ | REJECTED | final reason | Backward if n>0 / Reset | S05/S14 | FR-027/029 |
| Reset | valid | ready | none | 0/n | — | READY | input kept | Start | S02 | FR-022/025 |
| Graph error no session | valid | unavailable | none | 0/n if valid input | — | no session; graph unavailable | graph error | Retry Graph / edit | S08 variant | FR-015/031 NFR-003 |
| Graph error session | valid | unavailable | none on canvas | i/n | A from snapshot | snapshot status unchanged | graph error | Retry Graph / Reset / edit | S08 | FR-024/031 NFR-003 |
| Resource limit | draft or string preserved | clear if definition edit; else keep valid graph | none for invalidated session | — | — | definition error / INPUT ERROR | limit detail | reduce input & retry | S06/S07 variants | FR-011/017 NFR-002 |
| Unexpected error | preserve appropriate data | depending on failure | last committed valid snapshot only | last committed if valid | same snapshot | technical error separate | persistent safe message | retry appropriate action / Reset if session | S08 variant | NFR-003 |
## R/U. Status, diagnostics dan microcopy
Bahasa: Indonesia untuk panduan, pesan, judul panel; English fixed labels untuk DFA/NFA, Create Automaton, Start, Reset, Step Forward, Step Backward, Run All, READY/RUNNING/ACCEPTED/REJECTED/INPUT ERROR, Retry Graph. Tidak mencampur terjemahan kontrol secara berubah-ubah. Error menggunakan teks persisten dan ikon !; status akhir teks besar/label, hijau check untuk accepted, merah cross untuk rejected, input error red ! di input, bukan hasil; graph error banner warning/neutral dan tindakan retry. Semua simbol/label dapat terbaca tanpa warna.
| Context | Microcopy / behavior |
| --- | --- |
| Header | FSM Simulator — Teori Bahasa dan Otomata / Workspace |
| Type | Tipe mesin · DFA: tepat satu tujuan setiap pasangan state–simbol. NFA: boleh beberapa tujuan atau tidak ada. |
| Editor | Definisi FSM · Tulis #states, #initial, … |
| Guide title | Panduan sintaks (5 bagian) |
| Guide body | Gunakan lima header huruf kecil tepat sekali; urutan bebas; satu anggota per baris. State ASCII huruf/angka/underscore ≤64. Alfabet satu huruf/angka ASCII. Case-sensitive. `asal:simbol>tujuan1,tujuan2`. Spasi sekitar operator boleh. Baris kosong boleh. Tidak ada komentar/escaping. NFA pasangan absen = ∅. RHS kosong tidak valid. ε-transisi tidak didukung. |
| Guide empty | Bagian #accepting, #alphabet dan #transitions boleh kosong jika sah; Q tidak kosong; initial tepat satu. DFA total, NFA boleh kosong. Lihat fixture A/B di guide. |
| Create | Create Automaton · Validasi definisi dan gambar diagram. |
| Validation OK | ✓ Definisi valid · DFA/NFA |
| Dirty | Definisi berubah. Buat ulang mesin untuk melanjutkan. |
| Missing header | Bagian #alphabet belum ditemukan. Tambahkan header tersebut. |
| Syntax | Baris {line}, kolom {column}: gunakan asal:simbol>tujuan. |
| Semantic symbol | Baris {line}: simbol “2” tidak terdapat pada alfabet. |
| Initial | Bagian #initial harus memiliki tepat satu state. |
| DFA missing | DFA belum lengkap: transisi dari q1 untuk simbol 1 belum didefinisikan. |
| DFA multiple | DFA tidak boleh memiliki beberapa tujuan berbeda untuk pasangan state–simbol yang sama. |
| Epsilon | Transisi ε atau $ tidak didukung pada rilis awal. |
| Resource | Batas {resource}: maksimal {limit}. Kurangi input; tidak ada pemotongan otomatis. |
| Graph empty | Belum ada diagram. Buat definisi FSM yang valid. |
| Toolbar | Zoom out / Zoom in / Fit to screen (label accessible; minus/plus/Fit visual) |
| Gestures | Geser kanvas · Seret node · Cubit untuk zoom |
| Graph equivalent | Daftar state dan transisi · Q, Σ, q₀, F, δ; active set |
| Graph failure | Graf tidak tersedia. Model dan hasil matematika tetap tersimpan. Coba Retry Graph. |
| String label | String uji · Kosong = ε |
| String help | Satu karakter per simbol. Kosong diperbolehkan. Spasi tidak diabaikan. |
| INPUT ERROR | Simbol “{symbol}” di luar alfabet (posisi {tokenIndex}). Perbaiki string uji. |
| Whitespace | Spasi di posisi {tokenIndex} tidak termasuk alfabet. |
| READY | Mesin dan string valid. Tekan Start. |
| RUNNING | Simulasi berjalan. Hasil akhir setelah semua simbol dibaca. |
| ACCEPTED | Seluruh string dibaca; setidaknya satu state aktif termasuk F. |
| REJECTED | Seluruh string dibaca; tidak ada state aktif yang termasuk F. |
| No active snapshot | State aktif: — (belum mulai) |
| Empty active | State aktif: ∅ (tidak ada state aktif). Lanjutkan hingga akhir jika masih ada simbol. |
| Reset | Sesi dihapus. Definisi dan string tetap tersedia. |
| Edit string | String berubah. Mulai sesi baru setelah valid. |
| Unexpected | Operasi tidak dapat diselesaikan. Data yang masih valid dipertahankan; coba kembali atau Reset jika tersedia. |
| Disabled Start | Buat mesin valid, perbaiki string, atau Reset sesi terlebih dahulu (sesuai kondisi). |
| Disabled Backward | Belum ada langkah sebelumnya. |
| Disabled Forward/Run All | Belum mulai atau semua simbol sudah dibaca; cek status graf. |
| Prototype label | UI/UX Prototype — bukan aplikasi final; storyboard statis. |
Error location mengikuti Diagnostic contract code/category/message/line?/column?/section?/tokenIndex?; contoh pesan merupakan microcopy target, bukan output validator yang sudah dijalankan. Jika line/column tidak ada, tunjukkan section/pair tanpa mengarang lokasi. Tampilkan daftar capped 50 sesuai parser/validator dan ringkasan jika ada lebih banyak; jangan hilangkan kesalahan tanpa info. Hint error dihubungkan lewat aria-describedby, tidak toast saja. Diagnosis tidak boleh memakai HTML user.
## Event mapping (kanonik)
| AppEvent | Component | Controller action / visual output |
| --- | --- | --- |
| EDIT_DEFINITION | UI-003 | modelRevision++, model/session null, graph clear, input UNCHECKED; dirty |
| CHANGE_TYPE | UI-002 | sama seperti edit definisi, tipe terpilih tetap |
| CREATE | UI-005 | revalidate explicit, clear prior session, parse/validate; invalid → diagnostics; valid → graph epoch/render + input validation |
| EDIT_STRING | UI-009 | inputRevision++, session null, graph kept, clear active, validate if model exists |
| START | UI-008 | guard READY+graph ready; snapshot0; empty immediate final |
| FORWARD | UI-008 | guard i<n; snapshot i+1 from engine; no relayout |
| BACKWARD | UI-008 | guard i>0; restore history cursor; status previous |
| RUN_ALL | UI-008 | guard i<n; atomic remaining snapshots; final once |
| RESET | UI-008 | release session; retain raw, type, model/graph; no-op if none |
| RETRY_GRAPH | UI-020 | render same model revision, on success apply current snapshot; stale epoch ignored |
Zoom/pan/drag/Fit and native details are visual-local, not AppEvent additions. Renderer port uses approved methods; selectors derive ViewState/ControlState and do not mutate; UI renders detached values. On unexpected invariant error controller preserves last coherent commit and safe diagnostic; no partial result. Do not build duplicate status from DOM or local fixture.
## Storyboard / prototype limit
S01→S02 after valid Create; S02→S12 is conceptual (S12 uses B, so first change type+definition to B and Create); for B abb: S12→S03→ final B abb (trace fixture, use S04 only as A acceptance visual); Backward returns S03 from pos2 after two steps from final pos3; Reset returns READY. For A: S02→Start position0→Forward→S04; A10 S10→S05; invalid definition S06→edit/Create; invalid string S07→edit/Start; S08→Retry Graph→S03. S09→S14 demonstrates empty set before final. No runnable interactive prototype; SVG screen sequence is visual storyboard, no parser/engine claims. Native browser QA deferred. No production source created.


---

# UI/UX Audit and Traceability

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

## Source review dan keterbatasan akses
PDF halaman 1 diekstrak dengan pdftotext dan dirender ke PNG lalu diperiksa visual; TXT URL dan Project Instructions tersedia. Pada revisi v1.2, seluruh 25 dokumen Tahap 01–03 yang terdaftar dalam inventaris sumber tersedia dan diperiksa, termasuk 03-Technology-Stack-and-ADR.md serta 03-Testing-Security-and-Performance-Architecture.md yang sebelumnya belum tersedia. Review mencakup requirement/SRS, baseline Tahap 02, seluruh 10 dokumen Tahap 03, UI contract, grammar, algoritma, module contracts, ADR lengkap, serta arsitektur testing/security/performance. Tidak mengklaim membuka chat lain atau menjalankan aplikasi.
| Source | Access | Relevance |
| --- | --- | --- |
| 01-Master-Requirements-Checklist.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-Project-Handover.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-Requirement-Audit.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-Requirements-Traceability-Matrix.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 01-SRS.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-FSM-Input-Format-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Feature-Adoption-and-Decision-Register.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Project-Handover.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Analysis-Audit.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Application-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Feature-Inventory.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Reference-Test-Report.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Requirement-Coverage-and-Gap-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-Simulation-Behavior-Analysis.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 02-UI-UX-Benchmarking.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-FSM-Algorithms-and-Simulation-Engine.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-FSM-Data-Model-and-Input-Grammar.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Graph-Visualization-and-UI-Integration.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Implementation-Roadmap-and-Design-Audit.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Project-Handover.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Project-Structure-and-Module-Contracts.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Requirements-to-Design-Traceability-Matrix.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-System-Design-and-Architecture.md | Tersedia | baseline / prior analysis / architecture sesuai nama |
| 03-Technology-Stack-and-ADR.md | Tersedia (diterima pada revisi v1.2) | ADR-001–019, evaluasi stack, batas versi/lisensi, fallback renderer dan keputusan teknologi lengkap |
| 03-Testing-Security-and-Performance-Architecture.md | Tersedia (diterima pada revisi v1.2) | UT/IT/E2E/SEC/PERF/REL/DEP plan, dataset, batas sumber daya, target benchmark, browser/viewport dan security gates |
Temuan tambahan: file 02-Project-Handover.md memiliki judul internal yang tidak konsisten dengan isi historis; status Tahap 02 tetap ditentukan oleh isi dan dokumen audit terkait, bukan judul saja. Hierarki sumber tetap PDF > SRS approved > dokumen Tahap 03 approved > analisis Tahap 02 > usulan Tahap 04. Pemetaan ADR UDR pada v1.2 diperiksa terhadap register ADR lengkap; tanda “—” berarti keputusan visual/UI merupakan keputusan Tahap 04 tanpa ADR Tahap 03 langsung. Tidak ada CR dan tidak ada sumber Tahap 01–03 yang diedit.
## UDR — UI/UX Decision Register
| ID | Context | Alternatives | Selected | Rationale | Req | Related ADR* | Trade-off | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UDR-001 | Visual direction | A educational/B developer/C lab | C lab with clarity of A | Graph + steps close | FR-012–025 | — (UI decision Tahap 04) | More grid coordination | Task study + screen review | Approved |
| UDR-002 | Theme | Light/dark/dual | Light | High graph readability, no toggle scope | NFR-001/008 | — (UI decision Tahap 04) | No dark option | Contrast and user feedback | Approved |
| UDR-003 | Layout | Equal two/three panels/full width sim | 352px editor + graph/sim right | Graph breadth and action proximity | FR-001/012–025 NFR-007 | ADR-001/002 (static client + CSS stack constraints); ADR-019 (control separation only) | Scroll on small screens | 360/768/1280 E2E | Approved |
| UDR-004 | IA | Multi-page/modal/single | Single workspace + disclosures | No navigation overhead | NFR-001/013 | ADR-001/002 (static client context only) | Longer stacked page | Walkthrough | Approved |
| UDR-005 | Palette | Green active/blue/amber | Amber active; blue actions; green accepted/red rejected | Distinguish active vs final | FR-024/026/027 NFR-008 | ADR-011/013/014 (status, ownership and error semantics only) | Color cues need labels | Contrast + noncolor review | Approved |
| UDR-006 | Typography | Webfont/system | System + mono | Lightweight and formal syntax | NFR-001/002 | ADR-002/003 (stack constraints only) | OS differences | Viewport QA | Approved |
| UDR-007 | Spacing | Ad hoc/4pt | 4pt scale | Consistency | NFR-001/007 | — (UI decision Tahap 04) | Dense at narrow widths | Mockup and QA | Approved |
| UDR-008 | Radius | Square/large/6–12 | 6 controls,12 panels | Neutral workspace | NFR-001 | — (UI decision Tahap 04) | Subtle separation | Visual review | Approved |
| UDR-009 | Icons | Icon only/label + icon | Label first; original simple lines | Discoverability, no dependency | NFR-008 | — (UI decision Tahap 04) | Slight width overhead | Keyboard labels | Approved |
| UDR-010 | Editor | Code library/gutter/native | Native textarea + guide + diagnostics | Preserve formal input, avoid complexity | FR-001/005–011 | ADR-005/010 | No live highlighting/line gutter | TC-001/005/011 | Approved |
| UDR-011 | Graph | SVG change/Cytoscape target | Cytoscape unchanged; 60px nodes, double ring, arrows | Approved adapter and notation | FR-012–015/024 | ADR-004/015 (renderer and interaction constraints) | Visual fidelity pending spike | TC-012–015/024; UT-007; E2E-003 | Approved |
| UDR-012 | Controls | Combined/separate | Five separate; Start then Forward primary | Guard and intent | FR-018–023/031 | ADR-019 | More width, wrap | TC-018–023/031 | Approved |
| UDR-013 | Status | Toast/color/text | Persistent text + semantic region | Final iff n, visible state | FR-024–029 | ADR-011/013 | Extra space | Oracle visual checks | Approved |
| UDR-014 | Errors | Toast/modal/inline | Persistent inline diagnostics + Retry Graph | Recover without losing valid data | FR-011/017/030/031 NFR-003 | ADR-014 | Panel growth | Negative paths | Approved |
| UDR-015 | Responsive | Fixed/stack/breakpoint | 1024 split; 600/360 stack with controls wrap | Keep graph and controls visible | NFR-007 | — (UI decision Tahap 04; CSS stack from ADR-002) | Vertical scrolling | TC-041; E2E-004 | Approved |
| UDR-016 | Accessibility | Color-only/native + text | Native keyboard/focus/text equivalent | Canvas alternative and noncolor | NFR-008 | ADR-004/015 (canvas and graph interaction constraints) | No keyboard node drag needed for math; verify equivalent | TC-042; E2E-004 | Approved |
| UDR-017 | Language | English/Indonesian/hybrid | Indonesia explanation, English fixed controls | Student clarity & terminology | NFR-001/013 | — (UI decision Tahap 04) | Mixed technical vocabulary | Study comprehension | Approved |
| UDR-018 | Motion | Animated/autoplay/subtle | 120ms hover only, no simulation animation | No timing mismatch | NFR-003/008 | — (UI decision Tahap 04; no animation ADR) | Less decorative | Reduced motion QA | Approved |
| UDR-019 | Optional features | Add now/defer | FR-032/033 deferred, ε-NFA FR-034 Won’t | Must first; static guide only | FR-032–034 | ADR-004/005/006/007/011 (scope/grammar/type/simulation constraints only) | No one-click fixture/export | Scope review | Approved |
| UDR-020 | Progress | Full unbounded strip/internal scroll | i/n + next + internal token strip | Handle 2000 symbols | FR-025/028 NFR-007 | ADR-012/013/018 (history, ownership and resource limits) | Scroll in strip | Long input QA; UT-006; PERF-001 | Approved |
| UDR-021 | Graph zoom | Implicit gestures only/named controls | ± 1.2, Fit, pan/drag; text equivalent | Discoverability | FR-015 NFR-008 | ADR-004/015 | Zoom bounds tuning | Spike; E2E-003 | Approved |
| UDR-022 | Study | Assume usability/actual tasks | TBD-08 protocol before release | No fabricated evidence | NFR-001/008 | ADR-016 (test strategy context only; participant study remains TBD-08) | Recruitment effort | 5–6 participants; E2E-004 task-study context | Approved |
## UI Requirements Traceability Matrix
48 baris FR/NFR, 20 SR path terpisah. 38 Must diberi design specification/indirect gate; tidak ada claim AC/TC pass. 31 FR inti memiliki UI mapping, FR-032/033 Could deferred, FR-034 Won’t; NFR tanpa representasi langsung diberi alasan. Prioritas, ID dan AC/TC asli diambil dari RTM, bukan penomoran baru. BR-001–016, US-001–010 dan UC-001–010 tetap mengikuti SRS; tidak diubah atau ditambah. Semua UI state derived, tidak memindah perhitungan algoritme ke UI.
| UI Component ID | Requirement ID | Priority (baseline) | Design specification | UI State | Screen/Mockup | Event | AC/TC | Design Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UI-003 | FR-001 | Must | Textarea raw | all | S01 | EDIT_DEFINITION | AC-001/TC-001 | Design specified; Pending Implementation |
| UI-003/UI-021 | FR-002 | Must | 5 section → valid model text equivalent | valid | S02 | CREATE | AC-002/TC-002 | Design specified; Pending Implementation |
| UI-002/UI-010 | FR-003 | Must | manual DFA + validation | valid | S02 | CHANGE_TYPE/CREATE | AC-003/TC-003 | Design specified; Pending Implementation |
| UI-002/UI-010 | FR-004 | Must | manual NFA + validation | valid | S03 | CHANGE_TYPE/CREATE | AC-004/TC-004 | Design specified; Pending Implementation |
| UI-003/UI-010 | FR-005 | Must | parser diagnostics not computed UI | invalid | S06 | CREATE | AC-005/TC-005 | Design specified; Pending Implementation |
| UI-011 | FR-006 | Must | Q/Σ diagnostics | invalid | S06 | CREATE | AC-006/TC-006 | Design specified; Pending Implementation |
| UI-011 | FR-007 | Must | initial/final diagnostics | invalid | S06 | CREATE | AC-007/TC-007 | Design specified; Pending Implementation |
| UI-011 | FR-008 | Must | reference diagnostics | invalid | S06 | CREATE | AC-008/TC-008 | Design specified; Pending Implementation |
| UI-002/UI-011 | FR-009 | Must | DFA total error, no downgrade | invalid | S06 | CREATE | AC-009/TC-009 | Design specified; Pending Implementation |
| UI-002/UI-021 | FR-010 | Must | NFA missing pair ∅; text equivalent | valid | S03 | CREATE | AC-010/TC-010 | Design specified; Pending Implementation |
| UI-010/UI-011 | FR-011 | Must | persistent location errors | invalid | S06 | CREATE | AC-011/TC-011 | Design specified; Pending Implementation |
| UI-012/UI-015 | FR-012 | Must | ordinary/final ring | ready | S02 | CREATE | AC-012/TC-012 | Design specified; Pending Implementation |
| UI-012/UI-015 | FR-013 | Must | initial arrow | ready | S02/S11 | CREATE | AC-013/TC-013 | Design specified; Pending Implementation |
| UI-012/UI-015/UI-021 | FR-014 | Must | labeled directed edge | ready | S02/S03 | CREATE | AC-014/TC-014 | Design specified; Pending Implementation |
| UI-012/UI-013/UI-021 | FR-015 | Must | zoom/pan/drag/Fit + text | ready | S02 | renderer visual | AC-015/TC-015 | Design specified; Pending Implementation |
| UI-009 | FR-016 | Must | raw string field | all | S02 | EDIT_STRING | AC-016/TC-016 | Design specified; Pending Implementation |
| UI-009/UI-020 | FR-017 | Must | INPUT ERROR separate | invalid input | S07 | EDIT_STRING | AC-017/TC-017 | Design specified; Pending Implementation |
| UI-008/UI-017/UI-018 | FR-018 | Must | snapshot zero (empty final) | start | S12/S11 | START | AC-018/TC-018 | Design specified; Pending Implementation |
| UI-008/UI-015/UI-017 | FR-019 | Must | single DFA snapshot | running | S10 | FORWARD | AC-019/TC-019 | Design specified; Pending Implementation |
| UI-008/UI-015/UI-018 | FR-020 | Must | union active set | running | S03 | FORWARD | AC-020/TC-020 | Design specified; Pending Implementation |
| UI-008/UI-017/UI-018 | FR-021 | Must | restore prior snapshot | final/running | S03/S04 | BACKWARD | AC-021/TC-021 | Design specified; Pending Implementation |
| UI-008/UI-016 | FR-022 | Must | clear session keep input | ready | S02 | RESET | AC-022/TC-022 | Design specified; Pending Implementation |
| UI-008/UI-016/UI-017 | FR-023 | Must | remaining + Backward enabled | final | S04 | RUN_ALL | AC-023/TC-023 | Design specified; Pending Implementation |
| UI-015/UI-018 | FR-024 | Must | all active amber and textual | running/final | S03/S09 | FORWARD/BACKWARD | AC-024/TC-024 | Design specified; Pending Implementation |
| UI-017 | FR-025 | Must | i/n and next | running | S03/S10 | FORWARD/BACKWARD | AC-025/TC-025 | Design specified; Pending Implementation |
| UI-016 | FR-026 | Must | ACCEPTED only at n | final | S04 | RUN_ALL/FORWARD/START | AC-026/TC-026 | Design specified; Pending Implementation |
| UI-016 | FR-027 | Must | REJECTED only at n | final | S05/S14 | RUN_ALL/FORWARD/START | AC-027/TC-027 | Design specified; Pending Implementation |
| UI-009/UI-017/UI-016 | FR-028 | Must | empty 0/0 | final | S11 | START | AC-028/TC-028 | Design specified; Pending Implementation |
| UI-015/UI-018/UI-016 | FR-029 | Must | ∅ and RUNNING until end | running/final | S09/S14 | FORWARD | AC-029/TC-029 | Design specified; Pending Implementation |
| UI-003/UI-002/UI-009/UI-019 | FR-030 | Must | edit clears stale | dirty | S13 | EDIT_DEFINITION/CHANGE_TYPE/EDIT_STRING | AC-030/TC-030 | Design specified; Pending Implementation |
| UI-008/UI-020 | FR-031 | Must | guard exact matrix | all | S01–S14 | all guarded | AC-031/TC-031 | Design specified; Pending Implementation |
| — | FR-032 | Could | Optional examples/export deferred | N/A | — | — | AC-032/TC-032 | Could — deferred |
| — | FR-033 | Could | Optional examples/export deferred | N/A | — | — | AC-033/TC-033 | Could — deferred |
| — | FR-034 | Won’t (release awal) | ε-NFA deferred; reject unsupported transition | N/A | — | — | AC-034/TC-034 | Won’t release awal |
| UI-004/UI-021 | NFR-001 | Should | Guide, grouping | all | S01–S14 | — | AC-035/TC-035 | Design specified; Pending Implementation |
| UI-003/UI-017 | NFR-002 | Must | bounds and internal scroll; benchmark external | all | S03 | — | AC-036/TC-036 | Design specified; Pending Implementation |
| UI-020/UI-008 | NFR-003 | Must | recovery + coherent snapshot | error | S08 | RETRY_GRAPH | AC-037/TC-037 | Design specified; Pending Implementation |
| UI-015/UI-016/UI-018 | NFR-004 | Must | engine oracle shown, UI no algorithm | all | S03/S04/S09 | — | AC-038/TC-038 | Design specified; Pending Implementation |
| — | NFR-005 | Should | No direct UI; modular design + code review | N/A | — | — | AC-039/TC-039 | Indirect; Pending Implementation |
| — | NFR-006 | Should | No direct UI; ESM/ports and core tests | N/A | — | — | AC-040/TC-040 | Indirect; Pending Implementation |
| UI-001–021 | NFR-007 | Should | Responsive spec and mockups | all | S03 360/768/1280 | — | AC-041/TC-041 | Design specified; Pending Implementation |
| UI-001–021 | NFR-008 | Should | Keyboard/focus/text equivalent | all | S03 | — | AC-042/TC-042 | Design specified; Pending Implementation |
| — | NFR-009 | Must | Browser target QA; no direct component | N/A | — | — | AC-043/TC-043 | Indirect; Pending Implementation |
| — | NFR-010 | Should | Clean clone/build; no direct UI | N/A | — | — | AC-044/TC-044 | Indirect; Pending Implementation |
| UI-003/UI-011/UI-021 | NFR-011 | Must | Text only, safe input; security tests | invalid | S06 | CREATE | AC-045/TC-045 | Design specified; Pending Implementation |
| — | NFR-012 | Must | Deployment gate; no direct UI | N/A | — | — | AC-046/TC-046 | Indirect; Pending Implementation |
| UI-004/UI-021 | NFR-013 | Should | Inline guide + external README | all | S01 | — | AC-047/TC-047 | Design specified; Pending Implementation |
| — | NFR-014 | Must | GitHub publication gate; no direct UI | N/A | — | — | AC-048/TC-048 | Indirect; Pending Implementation |

| Source ID | PDF location | Requirement | Mapped FR/NFR (unchanged) |
| --- | --- | --- | --- |
| SR-001 | Deskripsi Tugas | Aplikasi web interaktif berbasis browser | NFR-009, FR-015 |
| SR-002 | Deskripsi Tugas | Simulasi visual DFA | FR-003, FR-019, FR-024 |
| SR-003 | Deskripsi Tugas | Simulasi visual NFA | FR-004, FR-020, FR-024 |
| SR-004 | Fitur Wajib 1 | Definisi manual lima komponen melalui area teks | FR-001, FR-002 |
| SR-005 | Fitur Wajib 2 | Diagram grafis interaktif | FR-015 |
| SR-006 | Fitur Wajib 2a | State berbentuk lingkaran | FR-012 |
| SR-007 | Fitur Wajib 2a | Final state lingkaran ganda | FR-012 |
| SR-008 | Fitur Wajib 2a | Panah masuk initial state | FR-013 |
| SR-009 | Fitur Wajib 2b | Panah transisi berlabel simbol input | FR-014 |
| SR-010 | Fitur Wajib 3a | Kolom string uji | FR-016 |
| SR-011 | Fitur Wajib 3b | Start | FR-018 |
| SR-012 | Fitur Wajib 3b | Reset | FR-022 |
| SR-013 | Fitur Wajib 3b | Step Forward satu simbol | FR-019, FR-020 |
| SR-014 | Fitur Wajib 3b | Step Backward satu simbol | FR-021 |
| SR-015 | Fitur Wajib 3b | Run All hingga selesai | FR-023 |
| SR-016 | Fitur Wajib 3c | Perubahan warna node aktif | FR-024 |
| SR-017 | Fitur Wajib 3c | ACCEPTED pada akhir string bila diterima | FR-026 |
| SR-018 | Fitur Wajib 3c | REJECTED pada akhir string bila ditolak | FR-027 |
| SR-019 | Ketentuan Pengumpulan | Source code diunggah ke repositori GitHub | NFR-014 |
| SR-020 | Ketentuan Pengumpulan | Deploy pada GitHub Pages, Vercel, atau Netlify; dapat diakses online | NFR-012 |
## Y. Usability expert review
Heuristic review desain (bukan user research atau app QA). Nielsen 10 heuristik dipakai sebagai lensa kualitatif, tidak diberi skor empiris.
| Heuristic | Finding / design response | Risk / next verification |
| --- | --- | --- |
| Visibility of system status | i/n, next, active set, status, graph state | verify live region and coherent revision |
| Match real world | Istilah δ, q₀, F dan kontrol dosen | verify beginner comprehension |
| User control/freedom | Reset preserves, Backward restores, edit free | test after Run All |
| Consistency/standards | fixed labels and order, native fields | keyboard and viewport QA |
| Error prevention | explicit type, disabled guard, no implicit downgrade | invalid dispatch tests |
| Recognition rather than recall | syntax disclosure and legend | guide discoverability |
| Flexibility/efficiency | Run All, paste, Fit, step | long graph/input test |
| Aesthetic/minimalist | workspace, no decorative navigation | dense graph and mobile scroll risk |
| Recognize/diagnose/recover | line/column/pair, Retry Graph | negative task study |
| Help/documentation | inline guide and text equivalent | verify guide example via actual parser |
Cognitive walkthrough (expert desk review): ask whether user forms right goal, notices action, links action to goal, understands feedback. Review is qualitative, no participants, no actual clicks.
| Task | Goal/action discoverability | Feedback / interpretation | Finding / mitigation | Status |
| --- | --- | --- | --- | --- |
| New DFA | 01 label + default DFA + guide; Create prominent | valid graph and READY | may not know all headers; complete example in disclosure | Reviewed |
| Make NFA | radio visible + NFA multi-target hint | graph branching, all active highlighted | explicit missing pair = ∅; no auto downgrade | Reviewed |
| Repair partial DFA | diagnostic pair near Create | edit removes stale graph; Create again | no fabricated line; specific source/symbol | Reviewed |
| Step by step | Start then blue Forward | 0/n then 1/n + next | final prefix status stays RUNNING | Reviewed |
| Backward after Run All | Backward still enabled at final n>0 | position and active set restored | not inverse δ; label and guide | Reviewed |
| Input error vs reject | error beside string; final result separate | invalid no session; reject only n/n | distinct text/region, not color alone | Reviewed |
| Mobile task | stack numbered; graph gestures+toolbar | visible controls after scroll | vertical distance; use task study before sticky changes | Reviewed |
## Contrast and accessibility verification
Relative luminance sRGB linearization: c<=0.04045 → c/12.92 else ((c+0.055)/1.055)^2.4; L=.2126R+.7152G+.0722B; contrast=(lighter+.05)/(darker+.05). Computation executed for actual target token pairs, not browser screenshot pixel sampling. Targets 4.5 normal text and 3 nontext inherited. Border subtle and dot pattern decorative only; active fill difference alone not sufficient, dark outline and text supply indicator. Disabled not treated as evidence of conformance. No WCAG claim.
| Pair | Foreground | Background | Ratio | Target | Result |
| --- | --- | --- | --- | --- | --- |
| primary text | #0F172A | #FFFFFF | 17.85:1 | 4.5:1 | Meets target |
| body on background | #0F172A | #F1F5F9 | 16.30:1 | 4.5:1 | Meets target |
| secondary | #334155 | #FFFFFF | 10.35:1 | 4.5:1 | Meets target |
| helper | #475569 | #FFFFFF | 7.58:1 | 4.5:1 | Meets target |
| button | #FFFFFF | #1D4ED8 | 6.70:1 | 4.5:1 | Meets target |
| button hover | #FFFFFF | #1E40AF | 8.72:1 | 4.5:1 | Meets target |
| ready/disabled | #475569 | #E2E8F0 | 6.15:1 | 4.5:1 | Meets target |
| running | #1D4ED8 | #DBEAFE | 5.49:1 | 4.5:1 | Meets target |
| accepted | #166534 | #DCFCE7 | 6.49:1 | 4.5:1 | Meets target |
| rejected/input error | #991B1B | #FEE2E2 | 6.80:1 | 4.5:1 | Meets target |
| warning | #92400E | #FEF3C7 | 6.37:1 | 4.5:1 | Meets target |
| active text | #0F172A | #FDE68A | 14.33:1 | 4.5:1 | Meets target |
| active label | #92400E | #F8FAFC | 6.78:1 | 4.5:1 | Meets target |
| active boundary | #92400E | #FDE68A | 5.69:1 | 3:1 | Meets target |
| active boundary canvas | #92400E | #F8FAFC | 6.78:1 | 3:1 | Meets target |
| node/edge | #475569 | #F8FAFC | 7.24:1 | 3:1 | Meets target |
| field boundary | #64748B | #FFFFFF | 4.76:1 | 3:1 | Meets target |
| focus | #2563EB | #FFFFFF | 5.17:1 | 3:1 | Meets target |
| focus background | #2563EB | #F1F5F9 | 4.72:1 | 3:1 | Meets target |
| next symbol border | #1D4ED8 | #DBEAFE | 5.49:1 | 3:1 | Meets target |
| error border | #991B1B | #FFFFFF | 8.31:1 | 3:1 | Meets target |
Actual keyboard, focus order, screen reader, touch, reduced motion and responsive CSS remain Pending Implementation. Verify no hidden controls, text reflow 200%, current symbol visibility, keyboard named zoom/fit, no forced focus jumps; 44px target approved; actual compliance pending. SVG mockup inspection is not assistive-tech testing.
## TBD-08 user study plan (protocol specified; empirical validation open)
Recruit 5–6 consenting volunteers, ideally 2 beginners, 2 knowledgeable students, 1 evaluator or advanced peer; include independent learner and mobile user where feasible. No personal demographics beyond relevant experience; use pseudonym. Moderated task-based study with app integrated or clearly limited interactive prototype; static boards may support comprehension interview only. Give goal not exact click instructions. Think aloud optional; record observed action/error and timestamps with consent. Pilot one session to refine instructions. Tasks: (1) create A and explain 01; (2) B abb and identify two active states at 1/3; (3) repair A missing q1:1; (4) step and predict next; (5) Run All then Backward; (6) compare A2 vs A10 and B ba prefix; (7) mobile Fit, read labels, simulate; (8) reset and verify inputs unchanged. Approved study goals (not new SRS acceptance criteria): all critical correctness tasks correct without facilitator doing them; target ≥80% participants complete each task independently; zero false interpretation INPUT ERROR as rejection or prefix accepted before end as release goal; report exact denominators and time medians, not universal usability claims. Record task completion (independent/assisted/fail), time on task, attempts, error count, assistance, observed misunderstanding, device/viewport, quotes with permission. Suggested time target 3–5 min create first DFA as exploratory, not acceptance threshold without pilot. Post-task: ease 1–5, “bagaimana tahu input habis?”, “apa perbedaan state aktif dan final?”, “apa yang membingungkan?”, “apa fungsi Reset/Backward?”. Triage issues by severity; revise UDR/layout only with approval if scope/contract affected. Report template:
| Participant | Task | Viewport | Completion | Time | Errors | Assistance | Notes | Severity |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | Not executed | — | — | — | — | — |

## Audit register — 30 criteria
| Audit ID | Design Component | Finding | Severity | Correction | Verification | Residual Risk |
| --- | --- | --- | --- | --- | --- | --- |
| UX-AUD-001 | Mandatory UI | All FR001–031 specified; release gates separate | High | Trace table; no visual substitute for deployment | structural mapping | TCs pending |
| UX-AUD-002 | Formal editor | Five exact headers; no syntax highlight claim | High | Native textarea; fixture text | static asset/grammar review | parser pending |
| UX-AUD-003 | Machine type | Manual, default DFA | High | radio visible, no auto downgrade | static review | controller pending |
| UX-AUD-004 | Graph math | A/B edges from approved fixtures | High | Separate reverse curves; static graph board | vector review + fixture computation | renderer blocked inherited |
| UX-AUD-005 | Initial arrow | Mobile anchor initially outside viewport | High | Clamp start in canvas | SVG re-render | Cytoscape anchor pending |
| UX-AUD-006 | Final ring | Active ring must remain | High | double circle with amber fill | SVG inspection | actual border-style pending |
| UX-AUD-007 | Edge direction | Reverse endpoint near node obscures arrow | High | Endpoint outward, ensure arrow direction clear | SVG inspection | renderer routing pending |
| UX-AUD-008 | NFA multi active | Both s and f amber | High | S03 text {s,f}, RUNNING | snapshot consistency check | engine pending |
| UX-AUD-009 | Empty set | ∅ before end remains RUNNING | High | S09 and S14 | snapshot check | engine pending |
| UX-AUD-010 | Five controls | Separate labels | High | consistent order | SVG and matrix review | binding pending |
| UX-AUD-011 | Availability | Guard inherited | High | matrix exact compare | script check against manifest | direct dispatch pending |
| UX-AUD-012 | Progress | Consumed vs next initially only color | High | add read count/next text | SVG inspection | long string scroll pending |
| UX-AUD-013 | Final prefix | A10 i1 final q1 not accepted | High | S10 RUNNING | oracle | UI/engine pending |
| UX-AUD-014 | Input error | Not REJECTED | High | S07 no session | manifest | validator pending |
| UX-AUD-015 | Reset | Do not clear raw | High | state table and event rules | static review | integration pending |
| UX-AUD-016 | Edit | No stale model/result | High | S13 dirty, graph blank | static review | race pending |
| UX-AUD-017 | Graph failure | Retry and retain snapshot | High | S08 reset only + retry | static review | epoch tests pending |
| UX-AUD-018 | Responsive | Mobile controls wrap, page vertical | High | 360/768 boards | static SVG review | CSS/browser pending |
| UX-AUD-019 | Noncolor | Text set + status + next | High | explicit labels | static review | screen reader pending |
| UX-AUD-020 | Contrast | Token pairs computed | Medium | 21 pairs target met | numeric computation | actual compositing pending |
| UX-AUD-021 | Keyboard | Native controls, text alternative | High | tab order, focus, names | expert review | actual keyboard pending |
| UX-AUD-022 | Tokens | Central table + board | Medium | consistent HEX | SVG palette review | CSS pending |
| UX-AUD-023 | Typography | Editor compact in first pass | Medium | 14/20 instead of 12/13 | SVG revision | OS font variance |
| UX-AUD-024 | Microcopy | Specific actions and errors | Medium | register | expert review | study pending |
| UX-AUD-025 | Stack | No new UI framework or UI runtime dependency; approved Cytoscape.js remains the graph runtime dependency | High | native HTML/CSS/JS UI + Stage 03 approved Cytoscape.js | ADR-002/004 and TECH-01/02 review | exact package pin, transitive license audit and clean install pending |
| UX-AUD-026 | Scope | No new dependency | High | SVG authoring only | artifact inspection | implementation review |
| UX-AUD-027 | Optional | No example load/export | High | static guide only | asset review | scope gate |
| UX-AUD-028 | Fixture | Screen manifests computed | High | independent cross-check expected values | script check | not app tests |
| UX-AUD-029 | Evidence | No claimed runtime | High | status labels and limits | document review | actual tests pending |
| UX-AUD-030 | Source completeness / handoff | Two Stage 03 technical documents were absent from the original v1.1 review package | Medium | add both documents to the source inventory; reconcile ADR, QA, benchmark and handover references without changing UI decisions | source inventory + SHA-256 + full document review in v1.2 | Closed for source access; technical execution gates remain open |
## Stage 03 technical source reconciliation (v1.2)

The two previously unavailable source documents are now reviewed. Their presence closes the documentation-access gap only; it does not close any runtime verification gate.

| Source | Reconciled facts used by Stage 04 | Stage 04 impact | Evidence status |
| --- | --- | --- | --- |
| 03-Technology-Stack-and-ADR.md | ADR-001–019 are Approved; Vanilla JS ESM/JSDoc + Vite + standard CSS; Cytoscape.js selected; Viz.js is conditional fallback only after a failed spike and impact review; exact dependency versions and licenses still require pin/audit. | No new framework or graph renderer is introduced. Existing UI direction remains unchanged. ADR references in UDR are corrected to actual constraints; visual choices without a direct ADR are marked as Stage 04 decisions. | Source reviewed; dependency verification pending. |
| 03-Testing-Security-and-Performance-Architecture.md | UT-001–007, IT-001–003, E2E-001–004, SEC-001, PERF-001, REL-001, DEP-001; resource bounds; browser/device proposals; performance targets and measurement protocol. | Adds exact verification crosswalk and prevents targets being mistaken for measurements. Security, accessibility, responsive, graph and performance tests remain implementation/QA gates. | Test architecture reviewed; application test execution 0. |

### Cross-stage UI/UX verification map
| UI/UX area | Stage 04 artifacts | Stage 03 source / ADR | Planned verification | Current evidence |
| --- | --- | --- | --- | --- |
| Formal editor and diagnostics | UDR-010, UI-003/UI-010/UI-011 | ADR-005/010; grammar and parser contracts | UT-001/002; IT-001; SEC-001; TC-001–011/045 | Design specified; parser/UI not implemented. |
| Machine type and validation | Type selector, validation feedback | ADR-007/009/010 | UT-002; IT-001; TC-003/004/006–010 | Design specified; validator tests pending. |
| Graph notation and interaction | UDR-011/021; graph board; text equivalent | ADR-004/015; Graph Visualization and UI Integration | UT-007; IT-003; E2E-003; TC-012–015/024 | Static vector review only; graph spike Blocked. |
| Simulation controls and status | UDR-012/013/020; control matrix and progress | ADR-011/012/013/018/019 | UT-004/005/006; IT-002; E2E-001/002; TC-018–031/036/038 | Design specified; engine/controller tests pending. |
| Error and recovery | UDR-014; diagnostics, INPUT ERROR, Retry Graph | ADR-013/014; error/revision contracts | IT-001/002/003; SEC-001; TC-011/017/030/031/037/045 | Copy and states specified; execution pending. |
| Responsive and accessibility | UDR-015/016; 360/768/1280 boards; text alternative | ADR-002/004/015; NFR-007/008 | E2E-004; TC-041/042/043 | Static mockup and contrast calculation only; browser/assistive-tech QA pending. |
| User study | UDR-022; TBD-08 protocol | TBD-08; E2E-004 task-study context | 5–6 participant protocol specified in Stage 04 | Not executed; no participant results. |
| Security and performance | UX-AUD-025/026; safe labels and bounded UI | ADR-018; NFR-002/011 | SEC-001; PERF-001; TC-036/045 | No application security/performance run. |
| Release and deploy | Handover Stage 10 | ADR-017; DEP-001; TC-046/048 | clean build, Pages smoke, repo/SHA check | No repository release or deployment. |

### Approved benchmark and browser targets (not measurements)
| Measure | Small / medium target | Stress target |
| --- | ---: | ---: |
| Parse + validate p95 | ≤50 ms | ≤200 ms |
| Forward / Backward including next-paint proxy | ≤100 ms | ≤200 ms |
| Run All core + final update | ≤500 ms | ≤2 s |
| Initial graph render | ≤500 ms | ≤2 s |

Datasets: small A/B; medium DFA (20 states, 4 symbols, 80 transitions, 500 input code points); medium NFA (20, 4, 240, 500); stress DFA (100, 10, 1,000, 2,000); stress NFA (100, 2, 10,000, 2,000). Negative resource cases include 101 states and 2,001 input code points. Approved limits remain definition ≤256 KiB UTF-8, Q≤100, state name≤64 characters, Σ≤62 ASCII alphanumeric symbols, ≤10,000 written destination occurrences, and input≤2,000 code points.

Measurement protocol: 5 warmups + 30 measured repetitions; report median and p95 using nearest-rank; separately measure parsing, validation, core step/Run All, graph adapter, render/layout and interaction; record browser, device, OS, viewport, screenshots and console errors. Proposed device is a mainstream laptop (4 logical cores, 8 GB RAM, no throttling), with 360 px mobile emulation and real Android if available. Primary browser proposal: Chrome, Firefox and Edge; Playwright Chromium/Firefox plus branded Chrome/Edge; WebKit/Safari smoke if available (WebKit is not proof of real Safari). Viewports 360/768/1280 px. These are test-plan inputs, not measured pass results.

Security verification inherited from Stage 03: `<script>`, `img onerror`, `__proto__`, oversized definition/input; no `eval`, `new Function`, user-controlled `innerHTML`, or HTML rendering of labels/diagnostics; use textContent/DOM text APIs, allowlist grammar, generated graph IDs, and resource checks before expensive allocation. SEC-001 remains Planned.

Graph spike evidence: DV-005A remains Blocked. Chromium was available, but local-file and localhost navigation were blocked by `ERR_BLOCKED_BY_ADMINISTRATOR` before graph script/assertions ran. A local Cytoscape.js 3.33.1 bundle was identified but is not the selected final version. npm registry resolution failed DNS and the reference site timed out; no screenshot/assertion exists. Cytoscape.js remains ADR-004 selection; do not activate Viz.js fallback without a failed reproducible spike and impact review/approval.

## Evidence and residual risks
- Reviewed: source alignment, expert walkthrough, static SVG/PNG asset inspection, table consistency and contrast calculations. Static fixture arithmetic checked separately; inherited 635 mathematical comparisons are Stage03 evidence only.
- Pending User Testing: no participants, no survey, no empirical time/completion results. TBD-08 protocol ready, research not closed empirically.
- Pending Implementation: actual keyboard/touch/viewport QA, performance benchmark, security tests, engine/renderer integration and AC/TC execution. Stage 03 now supplies the browser/device proposal, datasets, benchmark thresholds and test IDs; these are planned targets, not measured results. The Cytoscape spike remains Blocked: Chromium file/localhost access was stopped by administrator before the script ran; local bundle 3.33.1 was identified but is not the final dependency pin; npm registry DNS and reference-site resolution failed. No screenshot or assertion exists. The 55 reference tests remain Blocked. Mermaid text was reviewed but not rendered. No interactive prototype, Figma file, deployment or production source code.
- Dense graph labels and small viewport may require zoom/text equivalent; verify actual 100 states/10k written destinations and 2k input without moving goalposts. Graph state labels up to 64 chars; verify no ambiguous shortening. Exact dependency versions/license and ADR/test docs retrieval remain gate.
- Visual mockups are SVG vectors with PNG rendering, not real browser layout or Cytoscape output. Pixel accuracy reflects drawing, not CSS/browser. Guide and text list collapsed in screens; expanded content specified. Screen manifest and JSON contrast are reproducible metadata, not engine proof.
## Definition of Done
[x] Baseline and scope preserved; all 25 source documents Tahap 01–03 inventoried and reviewed, including the two documents newly received in v1.2. [x] personas, journey, IA, flows, recommended theme/layout, wireframes and HF boards. [x] tokens, components, graph styles, UI states, control matrix, microcopy, responsive and accessibility specs. [x] heuristic and cognitive walkthrough, planned user study, contrast calculations, UDR, traceability, handoff and master. [x] Full ADR-001–019, technical test IDs, browser/device proposal, dataset, security and performance targets reconciled. [ ] Actual user testing, interactive prototype, graph spike, browser/renderer QA, benchmark, security execution, exact dependency pin/license audit. [x] User approved Stage 04 v1.2 reconciliation on 10 Desember 2026; all previously approved UI decisions remain unchanged. Readiness remains Ready with Limitations. No Stage05 started.

## Actual structural verification — run on generated package
- 25/25 source documents across Tahap 01–03 inventoried; the two formerly missing Stage 03 files now have SHA-256 entries and are reviewed. 48 distinct FR/NFR rows and 38 Must checked against original RTM; 20 SR rows; 22 UDR and 30 audit entries.
- 26 screen manifests checked against separately specified expected active set, status and enabled controls for 14 distinct scenario IDs; PNG widths match stated viewport; SVG and PNG files present.
- 21 color pairs computed; all meet stated target. No application test executed; no live user study. Asset review sampled main desktop/mobile and graph notation, not exhaustive browser rendering.
- Source hashes inventoried, source files not overwritten. No production application source. Stage 03 mathematical evidence of 635 comparisons is inherited analytical evidence only; application tests executed in this revision: 0.


## Catatan persetujuan v1.1

Catatan historis persetujuan v1.1: Persetujuan pengguna: 9 Desember 2026, 21.19 WIB (Asia/Jakarta). Seluruh 15/15 kelompok review dan 22/22 UDR (UDR-001–022) disetujui; 0 ditolak, 0 belum disetujui, tanpa catatan revisi. Readiness teknis tetap Ready with Limitations. Revisi v1.1 hanya administratif: tidak mengubah spesifikasi, aset visual, SRS/ADR, prioritas, ID, AC/TC, scope atau hasil audit. 0 CR. Tahap 05–10 tetap Pending; Tahap 05 dan implementasi hanya dimulai setelah instruksi eksplisit berikutnya.

# Developer Handoff and Project Handover

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Baseline SRS v1.1 Approved; Tahap 03 v1.1 Approved (with limitations), ADR-001–019 Approved. UDR-001–022 dan keputusan UI/UX Tahap 04 v1.1 tetap menjadi baseline yang disetujui. Revisi v1.2 merekonsiliasi dua dokumen teknis Tahap 03 yang kini tersedia dan memperbarui inventaris sumber, audit, pemetaan ADR/test, serta handover; tidak mengubah requirement, ID, prioritas, scope, keputusan visual yang disetujui, atau aset. Tidak ada implementasi produksi atau pengujian aplikasi yang diklaim.

## Status dan source of truth
Tahap 01 Approved SRS v1.1; 02 Approved (with limitations), 55 REF-TC Blocked/0 Executed; 03 Approved (with limitations), 15/15 decision groups, ADR-001–019 Approved; 04 v1.2 Approved (with limitations), including source/traceability reconciliation, 22 UDR tetap Approved; 05–10 Pending. 20 SR, 34 FR, 14 NFR, 16 BR, 10 US/UC, 48 AC/TC; 38 Must/7 Should/2 Could/1 Won’t. Semua ID dipertahankan, 0 CR. Seluruh 25 dokumen sumber Tahap 01–03 kini tersedia; dua dokumen teknis Tahap 03 yang sebelumnya hilang telah ditelaah dan ditambahkan ke source inventory. 635 perbandingan matematis inherited, bukan pengujian aplikasi. Tidak ada source aplikasi atau deployment baru.

## Technical constraints (unchanged)
HTML5, CSS, Vanilla JS ESM/JSDoc, Vite, Cytoscape.js, Vitest, Playwright, Node.js 22 LTS ≥22.12, npm, GitHub Pages/Actions, Netlify fallback deployment; Viz.js fallback graf hanya setelah spike gagal dan review dampak. Tidak ada backend/database/React/Tailwind. Dependency pin dan license audit pending. Core pure, controller sole writer raw/model/revision/session, selectors derived, graph renderer visual only, view renders and emits events. Model Q,Σ,δ,q₀,F; explicit type metadata; private ordered arrays/Set, nested Map→Map→Set; Snapshot {position,activeStates,status}, opaque Session with history+cursor, immutable detached snapshots, revision {model,input}. Full history retained; future reused; no inverse transition. GraphData modelRevision, nodes {id,kind,stateId?,label?,final?}, edges {id,source,target,kind,symbols}; synthetic aux0 initial anchor only visual, not Q.
Grammar: exactly five headers #states/#initial/#accepting/#alphabet/#transitions lower-case in any order, one member per line, ASCII state `[A-Za-z0-9_]+` ≤64, one ASCII alnum alphabet symbol, case-sensitive, ignore blank lines and spaces/tabs around definition lines/operators, CRLF normalized, initial BOM removed, lone CR error, no comment/escape, non-ASCII rejected (recognize unsupported ε/$ first). Initial exactly one, Q nonempty; F/Σ/transitions may empty if type valid; Q/Σ name overlap allowed. Duplicate member error, identical transition triples dedup but count written destination occurrences; RHS empty invalid, missing NFA pair =∅. DFA total no sink or automatic downgrade. Input exact code points no trim; whitespace illegal; ε not a literal input. Bounds 256 KiB UTF-8 definition, 100 states, 64-char names, 62 symbols, 10,000 written destination occurrences, 2,000 input code points; reject early, no truncation.
Simulation A0={q0}, DFA singleton, NFA union all targets and ∅ stays ∅. Status RUNNING if i<n; final iff i=n, ACCEPTED iff A∩F≠∅. Empty word evaluated on Start. Input error never REJECTED. Start only READY+graph ready; reset required before new same input session; Reset removes session not raw. Definition/type edit clears model/graph/session; string edit clears session/active, preserves valid graph. Run All atomic remaining snapshots; Backward restores; graph failure preserves mathematical state, retry same revision, Reset allowed with session.
## Stage 03 QA, performance and security constraints (v1.2 reconciliation)

Canonical QA architecture: `03-Testing-Security-and-Performance-Architecture.md`. Preserve the test layers and IDs: UT-001–007, IT-001–003, E2E-001–004, SEC-001, PERF-001, REL-001, DEP-001 and OPT-001. Baseline TC-001–048 remain unchanged; TC-034 remains deferred with ε-NFA scope. Execution order: unit → integration → build → E2E/visual → performance/security → docs/release smoke. A failure blocks dependent gates and requires regression testing after fixes.

Approved performance targets (not measured):
| Measure | Small / medium p95 target | Stress target |
| --- | ---: | ---: |
| Parse + validate | ≤50 ms | ≤200 ms |
| Forward / Backward including next-paint proxy | ≤100 ms | ≤200 ms |
| Run All core + final update | ≤500 ms | ≤2 s |
| Initial graph render | ≤500 ms | ≤2 s |

Datasets: small A/B; medium DFA 20 states/4 symbols/80 transitions/500 input code points; medium NFA 20/4/240/500; stress DFA 100/10/1,000/2,000; stress NFA 100/2/10,000/2,000. Negative bounds include 101 states and 2,001 input code points. Limits: definition ≤256 KiB UTF-8, Q≤100, state names≤64 chars, Σ≤62 ASCII alphanumeric symbols, ≤10,000 written destination occurrences, input≤2,000 code points. No silent truncation.

Measurement protocol: 5 warmups + 30 measured repetitions; report median/p95 nearest-rank; separate parse, validation, core, adapter, render/layout and interaction; record browser, OS, device, viewport, screenshots and console errors. Proposed browsers: Chrome, Firefox, Edge; Playwright Chromium/Firefox plus branded Chrome/Edge; WebKit/Safari smoke if available. WebKit does not establish real Safari compatibility. Viewports 360/768/1280 px; real Android if available. These are proposals/targets, not current results.

Security plan SEC-001 covers `<script>`, `img onerror`, `__proto__` and oversized input. Use allowlist parsing, generated graph IDs, safe text APIs/`textContent`; no `innerHTML` with user content, `eval`, `new Function`, silent truncation, runtime CDN, or user-input transmission. Exact dependency versions and transitive license notices must be verified from the final lockfile before release.

Graph spike status remains **Blocked**: Chromium file/localhost access was blocked by `ERR_BLOCKED_BY_ADMINISTRATOR` before the script/assertions ran; local Cytoscape bundle 3.33.1 was identified but is not the final dependency version; npm registry DNS and reference-site resolution failed. No screenshot/assertion exists. Keep Cytoscape.js per ADR-004; Viz.js is conditional only after a reproducible failed spike and impact review/approval.

## UI direction and implementation dimensions
Approved Interactive Automata Laboratory, light, desktop editor 352px + right graph/sim, gap16, outer margin24 and max1440; breakpoint 1024, stack tablet 768 and mobile 360 margin16; header64, panel pad16 radius12, textarea min330 (mono14/20), graph canvas min196/190, simulation buttons min44. Desktop graph panel350, sim min302; mobile graph362 and sim min414, wrap/tall content; no page overflow, internal token scroll. Controls Start/Reset/Backward/Forward/Run All order; mobile 2×2 + full width Run All. Native fieldset/textarea/input/button/details; graph equivalent and status non-color; focus 2px offset2, live polite no per-step focus jump. System fonts, 4pt spacing, controls radius6. Primary #1D4ED8, bg #F1F5F9, surface white, text #0F172A, active #FDE68A with #92400E, accepted #166534 on #DCFCE7, rejected/input error #991B1B on #FEE2E2, focus #2563EB. Full palette/21 components in Design System; master includes them verbatim. All UDR Approved; design baseline locked, technical verification pending.
## Handover for Stage 05 — Core FSM Engine Development
Do not redesign algorithm, model, grammar, lifecycle, or contracts from mockup. Stage 04 v1.2 reconciliation is approved; only after a separate explicit user instruction to start Stage 05: install/lock exact deps and audit licenses, then implement limits/model/parser/validator/tokenizer/simulation in approved order. No DOM or Cytoscape imports. Use SRS, 03 data/algorithm/module contracts and fixtures, preserve IDs. Core Result and Diagnostic contract; immutable history/cursor; check bounds and revisions. Unit/property tests independent oracle, negative parser, partial DFA, NFA union/empty, empty word, invalid symbol, reset/backward/run-all. Use 03-Testing-Security-and-Performance-Architecture.md as the canonical QA plan; its thresholds and datasets are approved targets, not measured results. Do not claim QA pass until the planned tests are executed with recorded evidence. Not started in this stage.
## Handover for Stage 06 — Frontend Development
Approved file targets: index.html semantic skeleton; src/ui/view.js bindEvents(emit)/render(viewState); src/ui/styles.css token CSS, grid/focus/responsive; src/app/controller.js dispatch/getViewState and injected ports; src/app/selectors.js deriveControlState/deriveViewState; src/main.js wire. No extra architecture. Conceptual DOM: header h1 > main workspace > section#definition h2/fieldset/textarea/details/button/diagnostics; section#graph h2/toolbar/viewport/legend/details; section#simulation h2/input/error/controlgroup/progress/active/status. Layout right sections via grid; no tabindex on every token. Labels and message associations; textContent safe; no stale UI model. Do not make dead controls/dummy engine final. Use only contracted AppEvents: EDIT_DEFINITION, CHANGE_TYPE, CREATE, EDIT_STRING, START, FORWARD, BACKWARD, RUN_ALL, RESET, RETRY_GRAPH. Controls availability and UI state matrix below; see microcopy, all component spec and assets in package/master. ViewState fields described by semantic reads (not inventing new canonical schema): selectedType, raw definition/string, diagnostics, current graph state/data, validated tokens, snapshot-derived position/status/activeStates, control flags. Bind controller selectors exactly; no independent computation. Use native disabled + runtime guard; graph error override. User study TBD-08 pending, keyboard/viewport actual pending. Test integrated view, no fixture hardcoded results.
## Handover for Stage 07 — Graph Visualization & System Integration
Adapter buildGraphData(model,modelRevision) pure; one real node per Q, generated IDs, one grouped edge per ordered pair, all triples lossless, arrow aux not Q. renderer renderGraph(data,epoch), updateActiveStates(snapshotOrNull,modelRevision), clear/resize/fit/destroy; graph READY only after layout succeeds, reject stale epoch. 60px circle, 2px stroke #475569, 6px double ring, active amber fill dark outline without dropping ring; arrows 2px, triangle target, loops/reverse curves labels mono14, white/light canvas #F8FAFC; stable Q order circle layout, initial anchor follows drag; unreachable visible, grouped labels ordered by alphabet. Zoom wheel/pinch and buttons ±, pan background, drag nodes, Fit; no semantics changes. No relayout on steps; batch highlight exactly current snapshot. Resize only, explicit fit. Text alternative full state names/transitions accessible even graph failure. S03 two active, S09 ∅, S10 prefix final, S11 initial+final. Actual Cytoscape rendering not proven; isolate spike before integration, verify all notation including A/B/A+/U/group/reverse, touch and preserved position; only conditional fallback with approval. Graph error disables other controls but Reset if session; Retry current revision+snapshot. Use board and screen SVG as visual target not actual renderer. Test all FR-012–015/024, snapshot consistency and graph epoch failures.
## Canonical module signatures (reference, no implementation)
`parseDefinition(raw:string):Result<ParsedDefinition>`; `validateMachine(parsed,type):Result<MachineModel>`; `createMachineModel(validated):MachineModel` private; `tokenizeInput(raw):Result<Symbol[]>`; `validateInput(tokens,model):Result<ReadonlyTokens>`; `getNextStates(model,active,symbol):ReadonlyStateIds`; `startSimulation(model,tokens,revision):Result<Session>`; `stepForward(session,revision):Result<Session>`; `stepBackward(session,revision):Result<Session>`; `runAll(session,revision):Result<Session>`; `resetSimulation(sessionOrNull):null`; `getSnapshot(sessionOrNull):Snapshot|null`; `deriveControlState(appState):ControlState`; `deriveViewState(appState):ViewState`; `buildGraphData(model,modelRevision):GraphData`; `renderGraph(data,epoch):Result<void>`; `updateActiveStates(snapshotOrNull,modelRevision):Result<void>`; `clear()/resize()/fit()/destroy():Result<void>`; `dispatch(event:AppEvent):Result<ViewState>`; `getViewState():ViewState`; `bindEvents(emit)/render(viewState):void`. Result {ok:true,value:T}|{ok:false,diagnostics:Diagnostic[]}; Diagnostic code/category/message/optional line,column,section,tokenIndex; user locations 1-based. For details authority 03-Project-Structure-and-Module-Contracts.md, not UI.
## Matrices (quick reference)
| Kondisi | Start | Forward | Backward | Run All | Reset |
| --- | --- | --- | --- | --- | --- |
| Initial / dirty / invalid definition | N | N | N | N | N |
| Valid model, invalid string | N | N | N | N | N |
| READY, graph ready | Y | N | N | N | N |
| RUNNING i=0 | N | Y | N | Y | Y |
| RUNNING 0<i<n | N | Y | Y | Y | Y |
| Final i=n>0 | N | N | Y | N | Y |
| Final n=0 | N | N | N | N | Y |
| Reset selesai, valid + graph ready | Y | N | N | N | N |
| Graph error no session | N | N | N | N | N |
| Graph error session exists | N | N | N | N | Y |

| Kondisi | Editor | Graf | Highlight | Posisi | Active text | Status/presentation | Feedback | Recovery/active action | Mockup | Req |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Initial | blank / default DFA | empty | none | — | — | Belum ada mesin | Create hint | Create | S01 | FR-001/030/031 |
| Dirty | draft changed | clear | none | — | — | Definisi berubah | Create ulang | Create | S13 | FR-030/031 |
| Invalid definition | draft preserved | clear | none | — | — | Definisi tidak valid | diagnostics | edit & Create | S06 | FR-005–011/031 |
| Valid + invalid input | valid | ready | none | — | — | INPUT ERROR | token error | edit string | S07 | FR-017/030/031 |
| READY | valid | ready | none | 0/n | — | READY | no error | Start | S02 | FR-018/025/031 |
| RUNNING i=0 | valid | ready | q₀ | 0/n | {q₀} | RUNNING | no error | Forward / Run All / Reset | S12 | FR-018/024/025 |
| RUNNING i>0 | valid | ready | all A | i/n | A | RUNNING | no error | Forward / Backward / Run All / Reset | S03/S10 | FR-019–025 |
| RUNNING A=∅ | valid | ready | none | i/n | ∅ | RUNNING | info no state | Forward / Backward / Run All / Reset | S09 | FR-029 |
| Final accepted | valid | ready | all A | n/n | A | ACCEPTED | final reason | Backward if n>0 / Reset | S04/S11 | FR-026/028 |
| Final rejected | valid | ready | all A or none | n/n | A or ∅ | REJECTED | final reason | Backward if n>0 / Reset | S05/S14 | FR-027/029 |
| Reset | valid | ready | none | 0/n | — | READY | input kept | Start | S02 | FR-022/025 |
| Graph error no session | valid | unavailable | none | 0/n if valid input | — | no session; graph unavailable | graph error | Retry Graph / edit | S08 variant | FR-015/031 NFR-003 |
| Graph error session | valid | unavailable | none on canvas | i/n | A from snapshot | snapshot status unchanged | graph error | Retry Graph / Reset / edit | S08 | FR-024/031 NFR-003 |
| Resource limit | draft or string preserved | clear if definition edit; else keep valid graph | none for invalidated session | — | — | definition error / INPUT ERROR | limit detail | reduce input & retry | S06/S07 variants | FR-011/017 NFR-002 |
| Unexpected error | preserve appropriate data | depending on failure | last committed valid snapshot only | last committed if valid | same snapshot | technical error separate | persistent safe message | retry appropriate action / Reset if session | S08 variant | NFR-003 |
## Approval and remaining gates
All 22 UDR in 15 review groups were approved without revision by the user on 9 Desember 2026, 21.19 WIB; that approval applies to the v1.1 UI/UX decisions. Stage 04 v1.2 was approved by the user on 10 Desember 2026 (Approved with limitations); technical readiness remains Ready with Limitations. Pending user study, runtime graph spike, actual browser QA, contrast in rendered app, benchmark and dependency pin/license. TBD-01 deadline/submission remains lecturer confirmation. TBD-08 protocol is designed but no participant study has been executed. No new CR. Stage 03 source access is complete: all 10 Stage 03 documents are inventoried, including the two newly reviewed files. Remaining gates are exact dependency pin and license audit, reproducible Cytoscape spike, actual unit/integration/E2E/security/performance/browser QA, empirical user study, and release/deployment evidence. Stage 04 v1.2 approval is recorded. Next stage only on a separate explicit instruction; approval alone does not authorize implementation.
## Asset and document index
- [04-UI-UX-Design-Specification.md](04-UI-UX-Design-Specification.md)
- [04-Design-System-and-Components.md](04-Design-System-and-Components.md)
- [04-Interaction-UI-States-and-Microcopy.md](04-Interaction-UI-States-and-Microcopy.md)
- [04-UI-UX-Audit-and-Traceability.md](04-UI-UX-Audit-and-Traceability.md)
- [04-UI-UX-Design-Master.md](04-UI-UX-Design-Master.md) — self-contained consolidated design.
- [Desktop NFA](assets/HF-S03-1280.png), [Mobile](assets/HF-S03-360.png), [Tablet](assets/HF-S03-768.png), [Responsive board](assets/BOARD-Responsive.png), [Graph board](assets/BOARD-Graph-Notation.png), [Design system/component board](assets/BOARD-Design-System-Components.png), [Desktop states](assets/BOARD-Desktop-States.png), [screen manifest](assets/screen-manifest.json). All static assets. All SVG source/PNG exports in ZIP.


## Catatan persetujuan v1.1

Catatan historis persetujuan v1.1: Persetujuan pengguna: 9 Desember 2026, 21.19 WIB (Asia/Jakarta). Seluruh 15/15 kelompok review dan 22/22 UDR (UDR-001–022) disetujui; 0 ditolak, 0 belum disetujui, tanpa catatan revisi. Readiness teknis tetap Ready with Limitations. Revisi v1.1 hanya administratif: tidak mengubah spesifikasi, aset visual, SRS/ADR, prioritas, ID, AC/TC, scope atau hasil audit. 0 CR. Tahap 05–10 tetap Pending; Tahap 05 dan implementasi hanya dimulai setelah instruksi eksplisit berikutnya.

## Revision note v1.2 — 10 Desember 2026

Revisi v1.2 melengkapi akses sumber Tahap 03 dengan 03-Technology-Stack-and-ADR.md dan 03-Testing-Security-and-Performance-Architecture.md; memperbarui source inventory, audit UX-AUD-030, pemetaan ADR dan test, target QA/performance, serta handover. Seluruh ID, prioritas, requirement, scope, UDR-001–022, keputusan visual dan aset v1.1 dipertahankan. Catatan v1.1 tetap merupakan rekaman persetujuan historis; v1.2 disetujui pengguna pada 10 Desember 2026 dengan status Approved (with limitations). Tidak ada implementasi, pengujian aplikasi, user study, graph spike pass, benchmark, atau deployment yang diklaim.

Revision log: [04-Revision-Log-v1.2.md](04-Revision-Log-v1.2.md).

## Final approval v1.2 — 10 Desember 2026

Persetujuan pengguna: “Oke. Saya Approve ini”. Revisi rekonsiliasi Tahap 03 disahkan sebagai baseline Tahap 04 v1.2 **Approved (with limitations)**. Finalisasi ini administratif; versi tetap v1.2, seluruh keputusan UDR-001–022 dan ADR-001–019, requirement, ID, prioritas, grammar, model, algoritma, kontrak, lifecycle, scope dan aset tidak berubah. Readiness tetap **Ready with Limitations**. UX-AUD-030 ditutup hanya untuk kelengkapan akses sumber; bukti runtime/QA tetap terbuka. Arsip bukti terpisah `03-Verification-Evidence.zip` belum tersedia untuk pemeriksaan ulang; hasil matematis dan graph spike terdahulu tetap berstatus sebagaimana terdokumentasi, bukan hasil uji baru. Tidak ada Change Request atau implementasi baru. Tahap 05–10 tetap Pending; persetujuan ini bukan instruksi memulai Tahap 05.
