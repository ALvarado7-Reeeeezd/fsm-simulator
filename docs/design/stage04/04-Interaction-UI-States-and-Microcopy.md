# Interaction, UI States and Microcopy

**FSM Simulator | Tahap 04 | v1.2 | Approved (with limitations) | 10 Desember 2026**

Catatan historis persetujuan v1.1: Persetujuan pengguna: 9 Desember 2026, 21.19 WIB (Asia/Jakarta). Seluruh 15/15 kelompok review dan 22/22 UDR (UDR-001–022) disetujui; 0 ditolak, 0 belum disetujui, tanpa catatan revisi. Readiness teknis tetap Ready with Limitations. Revisi v1.1 hanya administratif: tidak mengubah spesifikasi, aset visual, SRS/ADR, prioritas, ID, AC/TC, scope atau hasil audit. 0 CR. Tahap 05–10 tetap Pending; Tahap 05 dan implementasi hanya dimulai setelah instruksi eksplisit berikutnya.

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

## Revision note v1.2 — 10 Desember 2026

Revisi v1.2 melengkapi akses sumber Tahap 03 dengan 03-Technology-Stack-and-ADR.md dan 03-Testing-Security-and-Performance-Architecture.md; memperbarui source inventory, audit UX-AUD-030, pemetaan ADR dan test, target QA/performance, serta handover. Seluruh ID, prioritas, requirement, scope, UDR-001–022, keputusan visual dan aset v1.1 dipertahankan. Catatan v1.1 tetap merupakan rekaman persetujuan historis; v1.2 disetujui pengguna pada 10 Desember 2026 dengan status Approved (with limitations). Tidak ada implementasi, pengujian aplikasi, user study, graph spike pass, benchmark, atau deployment yang diklaim.

## Final approval v1.2 — 10 Desember 2026

Persetujuan pengguna: “Oke. Saya Approve ini”. Revisi rekonsiliasi Tahap 03 disahkan sebagai baseline Tahap 04 v1.2 **Approved (with limitations)**. Finalisasi ini administratif; versi tetap v1.2, seluruh keputusan UDR-001–022 dan ADR-001–019, requirement, ID, prioritas, grammar, model, algoritma, kontrak, lifecycle, scope dan aset tidak berubah. Readiness tetap **Ready with Limitations**. UX-AUD-030 ditutup hanya untuk kelengkapan akses sumber; bukti runtime/QA tetap terbuka. Arsip bukti terpisah `03-Verification-Evidence.zip` belum tersedia untuk pemeriksaan ulang; hasil matematis dan graph spike terdahulu tetap berstatus sebagaimana terdokumentasi, bukan hasil uji baru. Tidak ada Change Request atau implementasi baru. Tahap 05–10 tetap Pending; persetujuan ini bukan instruksi memulai Tahap 05.
