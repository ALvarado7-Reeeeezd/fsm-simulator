# Software Requirements Specification (SRS)

**FSM Simulator | v1.1 | Approved | 9 Desember 2026**

> PDF sumber (1 halaman) telah dibaca dan diverifikasi. E = Explicit Requirement; D = Derived Requirement; P = Proposed Enhancement. Semua ID lama dipertahankan; NFR-014/AC-048/TC-048 ditambahkan. Baseline disetujui pengguna pada 9 Desember 2026 (17.41 WIB); tidak ada pengujian aplikasi yang telah dilakukan.

## A. Executive Summary

Aplikasi web FSM Simulator membantu mahasiswa menghubungkan definisi matematis, graf transisi, pembacaan string, dan keputusan penerimaan. Sistem menerima definisi dan string, memvalidasi, menggambar graf, menjalankan simulasi bertahap atau penuh dan menunjukkan hasil. Target: akurat, mudah dipakai, dapat dipertanggungjawabkan, terdokumentasi dan online. Dokumen ini membatasi *apa* yang dibutuhkan, bukan pilihan implementasi.

## B. Source Requirement Analysis

Sumber primer: TUGAS PROJECT.pdf, hlm. 1, seluruh halaman dibaca dan diperiksa secara visual. Mata kuliah sesuai PDF: **Teori Bahasa dan Otomata**. Referensi: https://ivanzuzak.info/noam/webapps/fsm_simulator/ (belum diobservasi pada tahap ini). Brief Tahap 01 dan Project Instructions menjadi sumber sekunder; teori automata mendasari kebutuhan turunan.

Explicit = tertulis langsung pada PDF; Derived = diperlukan agar fitur wajib benar/andal; Proposed = tambahan dari brief atau analis. PDF tidak menetapkan grammar, teknologi, warna tertentu, ε-NFA, tenggat atau format penyerahan tautan.

| ID sumber | Lokasi di PDF (hlm. 1) | Butir | Requirement terkait |
|---|---|---|---|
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

Seluruh 20 butir atomik (hasil penguraian, bukan penomoran asli dosen) dipetakan ke requirement Must; detail AC/TC di RTM.

## C. Project Goals and Objectives

| Tujuan | Indikator keberhasilan |
|---|---|
| Utama | Seluruh butir PDF terpetakan dan terverifikasi terhadap PDF halaman 1. |
| Fungsional | Semua Must yang disetujui memiliki bukti lulus acceptance criteria. |
| Akademis | Mahasiswa mampu menjelaskan δ, jejak, union NFA, dan keputusan akhir dengan contoh manual. |
| Teknis | Tidak ada crash atau inkonsistensi pada skenario QA; clone dan deployment dapat direproduksi. |
| Usability | Pengguna dapat menyelesaikan skenario definisi → simulasi → interpretasi hasil dengan panduan yang tersedia. |

## D. Stakeholder and User Analysis

| Stakeholder | Kebutuhan | Ekspektasi / asumsi |
|---|---|---|
| Mahasiswa pengembang | SRS, kode terstruktur, pengujian, pemahaman teori | Fakta: tugas kuliah; diasumsikan waktu dan sumber daya terbatas. |
| Dosen evaluator | Kepatuhan instruksi dan demonstrasi yang dapat diperiksa | Rubrik spesifik TBD; diasumsikan menilai kebenaran dan fungsi. |
| Pengguna akhir | Menulis definisi, melihat diagram, menguji string dan mempelajari langkah | Diasumsikan mahasiswa dengan dasar automata beragam; perlu label dan diagnostik jelas. |

## E. Project Scope

- **In scope (disetujui):** definisi teks, DFA/NFA tanpa epsilon, parsing, validasi, graf dinamis dan penanda state, string, Start/Forward/Backward/Reset/Run All, posisi, status dan sinkronisasi; kualitas web, dokumentasi, publikasi.
- **Out of scope (disetujui):** akun, autentikasi, database pengguna, kolaborasi real-time, PDA/Turing machine, integrasi layanan yang tidak diperlukan. Tidak disebutkan pada PDF.
- **Future enhancement:** contoh bawaan dan ekspor (Could, setelah Must), epsilon-NFA (tidak eksplisit dalam PDF; ditunda pada rilis awal; tinjau ulang setelah analisis referensi), konversi NFA→DFA/minimisasi (belum masuk register release awal).

## F. Functional Requirements

Setiap kriteria memiliki AC dan test case rencana pada §O/P. Semua Explicit adalah Must; prioritas lainnya bagian baseline yang disetujui.

### FR-001 — Definisi melalui area teks

- Sumber: PDF hlm. 1: SR-004
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Teks definisi.
- Kebutuhan/proses: Menerima definisi lengkap tanpa mengharuskan editor grafis.
- Output: Draft definisi.
- Dependensi: —.
- Acceptance criterion: **AC-001** — Pengguna dapat mengetik dan mengganti definisi melalui area teks.

### FR-002 — Representasi lima komponen

- Sumber: PDF hlm. 1: SR-004
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Definisi FSM.
- Kebutuhan/proses: Membentuk Q, Σ, δ, q₀, F dari definisi.
- Output: Model FSM.
- Dependensi: FR-001.
- Acceptance criterion: **AC-002** — Definisi contoh yang valid menghasilkan kelima komponen sesuai masukan, tanpa kehilangan transisi.

### FR-003 — Dukungan DFA

- Sumber: PDF hlm. 1: SR-002
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Definisi DFA.
- Kebutuhan/proses: Mendukung model dengan satu tujuan setiap pasangan state-simbol.
- Output: Model DFA.
- Dependensi: FR-002,FR-009.
- Acceptance criterion: **AC-003** — DFA contoh A dapat dimuat dan diproses sebagai DFA.

### FR-004 — Dukungan NFA

- Sumber: PDF hlm. 1: SR-003
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Definisi NFA.
- Kebutuhan/proses: Mendukung fungsi transisi berbasis himpunan.
- Output: Model NFA.
- Dependensi: FR-002,FR-010.
- Acceptance criterion: **AC-004** — NFA contoh B dapat dimuat dengan dua tujuan pada pasangan yang sama.

### FR-005 — Parsing struktur

- Sumber: Teori/brief; turunan SR-004
- Kategori: Derived Requirement | Prioritas: Must
- Input: Teks definisi.
- Kebutuhan/proses: Mengenali bagian definisi dan mendeteksi kesalahan sintaks menurut grammar yang disepakati.
- Output: Model atau diagnostik.
- Dependensi: FR-001.
- Acceptance criterion: **AC-005** — Definisi benar terbaca; bagian wajib yang hilang ditolak tanpa membentuk model baru.

### FR-006 — Validasi Q dan Σ

- Sumber: Teori/brief; turunan SR-004
- Kategori: Derived Requirement | Prioritas: Must
- Input: Himpunan state dan alfabet.
- Kebutuhan/proses: Memastikan Q tidak kosong dan simbol serta state terdefinisi menurut grammar.
- Output: Valid atau diagnostik.
- Dependensi: FR-005.
- Acceptance criterion: **AC-006** — Q kosong ditolak; state dan simbol yang sah diterima, tanpa ambiguitas token.

### FR-007 — Validasi initial dan final state

- Sumber: Teori/brief; turunan SR-004
- Kategori: Derived Requirement | Prioritas: Must
- Input: Q, q₀, F.
- Kebutuhan/proses: Memastikan tepat satu q₀ ∈ Q dan F ⊆ Q; F kosong diizinkan.
- Output: Valid atau diagnostik.
- Dependensi: FR-005,FR-006.
- Acceptance criterion: **AC-007** — q₀ di luar Q atau anggota F tidak terdaftar ditolak; F kosong diterima.

### FR-008 — Validasi referensi transisi

- Sumber: Teori/brief; turunan SR-004, SR-009
- Kategori: Derived Requirement | Prioritas: Must
- Input: Q, Σ, δ.
- Kebutuhan/proses: Memastikan asal, tujuan dan simbol terdaftar.
- Output: Valid atau diagnostik.
- Dependensi: FR-005,FR-006.
- Acceptance criterion: **AC-008** — Transisi ke state tak terdaftar atau dengan simbol di luar Σ ditolak.

### FR-009 — Validasi fungsi DFA

- Sumber: Teori/brief; turunan SR-002
- Kategori: Derived Requirement | Prioritas: Must
- Input: Q, Σ, δ, tipe DFA.
- Kebutuhan/proses: Memastikan tepat satu tujuan untuk setiap pasangan Q × Σ.
- Output: Valid atau diagnostik.
- Dependensi: FR-008.
- Acceptance criterion: **AC-009** — DFA dengan pasangan tanpa tujuan atau dua tujuan berbeda ditolak.

### FR-010 — Validasi fungsi NFA

- Sumber: Teori/brief; turunan SR-003
- Kategori: Derived Requirement | Prioritas: Must
- Input: Q, Σ, δ, tipe NFA.
- Kebutuhan/proses: Menafsirkan pasangan tanpa transisi sebagai himpunan kosong dan mengizinkan banyak tujuan.
- Output: Valid atau diagnostik.
- Dependensi: FR-008.
- Acceptance criterion: **AC-010** — NFA dengan nol, satu, dan beberapa tujuan valid; tujuan di luar Q ditolak.

### FR-011 — Diagnostik kesalahan definisi

- Sumber: Teori/brief; turunan SR-004
- Kategori: Derived Requirement | Prioritas: Must
- Input: Kesalahan parser atau validator.
- Kebutuhan/proses: Menampilkan penyebab dan lokasi/bagian bila dapat diketahui; mencegah simulasi model tidak valid.
- Output: Pesan kesalahan.
- Dependensi: FR-005,FR-006,FR-007,FR-008,FR-009,FR-010.
- Acceptance criterion: **AC-011** — Definisi invalid memberi pesan spesifik dan tidak dapat dijalankan.

### FR-012 — Diagram state dan final state

- Sumber: PDF hlm. 1: SR-006, SR-007
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Model valid.
- Kebutuhan/proses: Menggambar setiap state sebagai lingkaran dan final sebagai lingkaran ganda.
- Output: Graf state.
- Dependensi: FR-002,FR-011.
- Acceptance criterion: **AC-012** — Seluruh Q terlihat tepat sekali; state biasa berupa lingkaran dan tepat anggota F berupa lingkaran ganda.

### FR-013 — Diagram initial state

- Sumber: PDF hlm. 1: SR-008
- Kategori: Explicit Requirement | Prioritas: Must
- Input: q₀.
- Kebutuhan/proses: Menampilkan panah masuk dari luar graf state.
- Output: Penanda awal.
- Dependensi: FR-012.
- Acceptance criterion: **AC-013** — Panah awal menunjuk tepat pada q₀.

### FR-014 — Diagram transisi dan label

- Sumber: PDF hlm. 1: SR-009
- Kategori: Explicit Requirement | Prioritas: Must
- Input: δ.
- Kebutuhan/proses: Menggambar edge berarah, label simbol dan self-loop; label paralel boleh digabung tanpa kehilangan makna.
- Output: Graf transisi.
- Dependensi: FR-012.
- Acceptance criterion: **AC-014** — Semua transisi contoh A/B termasuk loop terlihat dengan arah dan label benar; tidak ada transisi fiktif.

### FR-015 — Interaksi diagram

- Sumber: PDF hlm. 1: SR-001, SR-005
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Graf.
- Kebutuhan/proses: Menyediakan interaksi langsung dengan diagram, misalnya zoom/pan atau drag; pilihan final ditentukan pada desain.
- Output: Graf dapat dieksplorasi.
- Dependensi: FR-014.
- Acceptance criterion: **AC-015** — Pengguna dapat melakukan sekurangnya satu interaksi langsung dengan diagram (mis. zoom/pan atau drag) untuk mengeksplorasi state dan label tanpa mengubah semantik; bentuk interaksi final diputuskan pada desain.

### FR-016 — Input string

- Sumber: PDF hlm. 1: SR-010
- Kategori: Explicit Requirement | Prioritas: Must
- Input: String, termasuk kosong.
- Kebutuhan/proses: Menerima string uji sesuai aturan tokenisasi yang disetujui.
- Output: Urutan simbol kandidat.
- Dependensi: FR-002.
- Acceptance criterion: **AC-016** — String kosong dan nonkosong dapat dimasukkan tanpa mengubah definisi FSM.

### FR-017 — Validasi string

- Sumber: Teori/brief; turunan SR-010
- Kategori: Derived Requirement | Prioritas: Must
- Input: String dan Σ.
- Kebutuhan/proses: Memastikan seluruh token anggota Σ sebelum simulasi.
- Output: String valid atau input error.
- Dependensi: FR-016.
- Acceptance criterion: **AC-017** — Simbol di luar Σ menghasilkan input error, bukan REJECTED.

### FR-018 — Start dan inisialisasi

- Sumber: PDF hlm. 1: SR-011
- Kategori: Explicit Requirement | Prioritas: Must
- Input: FSM valid, string valid.
- Kebutuhan/proses: Mengatur posisi 0 dan state aktif awal {q₀}; mengevaluasi jika string kosong.
- Output: Snapshot awal.
- Dependensi: FR-011,FR-017.
- Acceptance criterion: **AC-018** — Start pada string nonkosong mengaktifkan q₀ dengan posisi 0; string kosong langsung dievaluasi.

### FR-019 — Step Forward DFA

- Sumber: PDF hlm. 1: SR-002, SR-013
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Snapshot DFA dan simbol berikut.
- Kebutuhan/proses: Menerapkan δ tepat satu kali dan menaikkan posisi satu token.
- Output: Snapshot berikut.
- Dependensi: FR-003,FR-018.
- Acceptance criterion: **AC-019** — Contoh A dengan 01 memiliki jejak q0,q0,q1 dan tidak membaca lebih dari satu simbol per langkah.

### FR-020 — Step Forward NFA

- Sumber: PDF hlm. 1: SR-003, SR-013
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Himpunan aktif dan simbol berikut.
- Kebutuhan/proses: Menggabungkan seluruh tujuan transisi dari semua state aktif.
- Output: Snapshot berikut.
- Dependensi: FR-004,FR-018.
- Acceptance criterion: **AC-020** — Contoh B dengan ab memiliki jejak {s},{s,f},{f}; tidak memilih satu cabang saja.

### FR-021 — Step Backward

- Sumber: PDF hlm. 1: SR-014
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Riwayat langkah.
- Kebutuhan/proses: Memulihkan snapshot sebelumnya termasuk posisi, state aktif dan status.
- Output: Snapshot sebelumnya.
- Dependensi: FR-019,FR-020,FR-023.
- Acceptance criterion: **AC-021** — Setelah contoh B ab selesai, satu Backward memulihkan posisi 1, {s,f}, status belum selesai.

### FR-022 — Reset

- Sumber: PDF hlm. 1: SR-012
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Sesi aktif atau selesai.
- Kebutuhan/proses: Menghapus riwayat sesi dan kembali ke posisi awal siap Start; mempertahankan definisi serta string.
- Output: Sesi siap.
- Dependensi: FR-018.
- Acceptance criterion: **AC-022** — Reset setelah selesai menghapus hasil lama dan Start berikutnya menghasilkan snapshot awal yang sama.

### FR-023 — Run All dan riwayat

- Sumber: PDF hlm. 1: SR-015
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Sesi valid yang telah Start.
- Kebutuhan/proses: Menyelesaikan sisa simbol dengan aturan Step Forward, menyimpan snapshot yang dapat dipulihkan.
- Output: Snapshot akhir dan riwayat.
- Dependensi: FR-019,FR-020.
- Acceptance criterion: **AC-023** — Run All dari posisi 1 contoh B ab berakhir {f}, ACCEPTED dan Backward tetap bekerja.

### FR-024 — Penanda state aktif

- Sumber: PDF hlm. 1: SR-002, SR-003, SR-016
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Snapshot.
- Kebutuhan/proses: Mengubah warna seluruh node aktif dan memulihkan warna node tidak aktif; himpunan kosong tidak menyorot node mana pun.
- Output: Graf aktif.
- Dependensi: FR-014,FR-018.
- Acceptance criterion: **AC-024** — Warna node aktif berubah dari kondisi tidak aktif; pada B setelah a, s dan f berubah warna, sedangkan setelah b dari awal tidak ada node aktif; warna awal pulih saat state tidak aktif.

### FR-025 — Posisi pembacaan string

- Sumber: Teori/brief; turunan SR-013, SR-014
- Kategori: Derived Requirement | Prioritas: Must
- Input: Snapshot, token.
- Kebutuhan/proses: Menunjukkan prefix terbaca dan simbol berikut secara konsisten.
- Output: Indikator posisi.
- Dependensi: FR-018,FR-019,FR-020,FR-021.
- Acceptance criterion: **AC-025** — Forward menaikkan posisi satu, Backward menurunkan satu, Reset mengembalikan nol.

### FR-026 — Status ACCEPTED

- Sumber: PDF hlm. 1: SR-017
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Snapshot akhir, F.
- Kebutuhan/proses: Menentukan diterima bila posisi akhir dan irisan state aktif dengan F tidak kosong.
- Output: ACCEPTED.
- Dependensi: FR-018,FR-019,FR-020.
- Acceptance criterion: **AC-026** — A pada 1 dan B pada ab diterima; B setelah prefix a dari ab belum diberi keputusan akhir.

### FR-027 — Status REJECTED

- Sumber: PDF hlm. 1: SR-018
- Kategori: Explicit Requirement | Prioritas: Must
- Input: Snapshot akhir, F.
- Kebutuhan/proses: Menentukan ditolak bila seluruh input terbaca dan irisan state aktif dengan F kosong.
- Output: REJECTED.
- Dependensi: FR-018,FR-019,FR-020.
- Acceptance criterion: **AC-027** — A pada 0 dan B pada b ditolak; input invalid tetap input error.

### FR-028 — String kosong

- Sumber: Teori/brief; turunan SR-002, SR-003, SR-017, SR-018
- Kategori: Derived Requirement | Prioritas: Must
- Input: String ε dan q₀,F.
- Kebutuhan/proses: Mengevaluasi tanpa mengonsumsi simbol.
- Output: Hasil akhir posisi 0.
- Dependensi: FR-018,FR-026,FR-027.
- Acceptance criterion: **AC-028** — ε diterima tepat jika q₀ ∈ F untuk DFA/NFA tanpa epsilon-transisi.

### FR-029 — Himpunan aktif kosong

- Sumber: Teori/brief; turunan SR-003, SR-016, SR-018
- Kategori: Derived Requirement | Prioritas: Must
- Input: Snapshot NFA kosong.
- Kebutuhan/proses: Mempertahankan himpunan kosong pada simbol berikut dan baru memberi keputusan akhir saat input habis.
- Output: Snapshot kosong.
- Dependensi: FR-020,FR-027.
- Acceptance criterion: **AC-029** — B pada ba memiliki himpunan kosong sesudah b dan a; keputusan REJECTED hanya saat posisi 2.

### FR-030 — Sinkronisasi perubahan input

- Sumber: Teori/brief; turunan SR-004, SR-010, SR-016
- Kategori: Derived Requirement | Prioritas: Must
- Input: Perubahan definisi atau string.
- Kebutuhan/proses: Membatalkan sesi dan hasil lama, memvalidasi ulang sesuai jenis perubahan; graf tak boleh disajikan sebagai model baru tanpa validasi.
- Output: Status siap atau invalid.
- Dependensi: FR-011,FR-017,FR-022.
- Acceptance criterion: **AC-030** — Mengedit definisi setelah Run All menghapus hasil lama; definisi invalid tidak dapat disimulasikan.

### FR-031 — Guard kontrol simulasi

- Sumber: Teori/brief; turunan SR-011, SR-012, SR-013, SR-014, SR-015
- Kategori: Derived Requirement | Prioritas: Must
- Input: Status dan posisi sesi.
- Kebutuhan/proses: Mencegah Forward/Run All pada akhir, Backward pada posisi 0, dan eksekusi tanpa Start valid.
- Output: Status tetap konsisten.
- Dependensi: FR-018,FR-021,FR-023.
- Acceptance criterion: **AC-031** — Forward pada akhir dan Backward pada posisi 0 tidak mengubah snapshot; Start saat invalid diblokir.

### FR-032 — Contoh FSM bawaan

- Sumber: Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan
- Kategori: Proposed Enhancement | Prioritas: Could
- Input: Pilihan contoh.
- Kebutuhan/proses: Mengisi definisi dan string yang dapat diedit melalui alur validasi biasa.
- Output: Contoh siap diuji.
- Dependensi: FR-001,FR-016.
- Acceptance criterion: **AC-032** — Memilih contoh memuat definisi nyata; hasil berasal dari simulasi, bukan hardcoded.

### FR-033 — Ekspor diagram

- Sumber: Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan
- Kategori: Proposed Enhancement | Prioritas: Could
- Input: Graf valid.
- Kebutuhan/proses: Menyimpan representasi visual tanpa mengubah model.
- Output: File gambar.
- Dependensi: FR-014.
- Acceptance criterion: **AC-033** — Graf hasil ekspor mencakup state, arah dan label yang sesuai.

### FR-034 — Dukungan ε-NFA

- Sumber: Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan
- Kategori: Proposed Enhancement | Prioritas: Won’t (release awal)
- Input: Definisi epsilon-transisi.
- Kebutuhan/proses: Jika masuk scope kelak, menerapkan epsilon-closure awal dan setelah simbol.
- Output: Model dan hasil ε-NFA.
- Dependensi: FR-004,FR-020.
- Acceptance criterion: **AC-034** — Jika disetujui, jalur epsilon sebelum/sesudah simbol dan siklus epsilon ditangani dengan benar.

## G. Non-Functional Requirements

| ID | Aspek | Kategori | Prioritas | Kebutuhan / alasan | Kriteria keberhasilan |
| --- | --- | --- | --- | --- | --- |
| NFR-001 | Usability | Proposed Enhancement | Should | Alur utama mudah dipahami mahasiswa pemula | AC-035: Uji tugas: pengguna memasukkan definisi valid, menjalankan simulasi dan menjelaskan hasil dengan petunjuk yang tersedia. |
| NFR-002 | Performance | Derived Requirement | Must | Tidak membeku pada beban contoh perkuliahan | AC-036: Benchmark pada dataset dan perangkat yang disepakati di System Design; ambang respons TBD dan harus disetujui sebelum QA. |
| NFR-003 | Reliability | Derived Requirement | Must | Tidak ada keadaan tidak konsisten setelah kontrol dan masukan salah | AC-037: Jalankan skenario invalid, reset, ulang dan navigasi batas; tidak ada crash atau hasil lama yang diklaim baru. |
| NFR-004 | Correctness | Derived Requirement | Must | Hasil dan jejak sesuai definisi formal | AC-038: Semua kasus teori pada AC-019,020,021,023,026–029 cocok dengan oracle manual. |
| NFR-005 | Maintainability | Proposed Enhancement | Should | Kode jelas, perubahan dapat ditelusuri | AC-039: Review nama, dokumentasi dan perubahan; tidak ada duplikasi algoritma inti yang menyebabkan hasil berbeda. |
| NFR-006 | Modularity | Proposed Enhancement | Should | Logika parsing, validasi, simulasi dan presentasi dapat diuji terpisah secara konseptual | AC-040: Review desain dan bukti uji komponen tanpa bergantung pada UI untuk semua uji algoritma. |
| NFR-007 | Responsiveness | Proposed Enhancement | Should | Alur inti dapat digunakan pada layar kecil dan besar | AC-041: Uji viewport 360, 768, 1280 px sebagai sampel usulan; kontrol utama dapat diakses, tanpa overflow halaman yang menghalangi tugas. |
| NFR-008 | Accessibility | Proposed Enhancement | Should | Kontrol diberi nama, dapat difokuskan, status tidak bergantung pada warna | AC-042: Uji keyboard, fokus terlihat, label kontrol, status tekstual dan kontras; target WCAG formal belum ditetapkan. |
| NFR-009 | Aplikasi berbasis browser dan kompatibilitas | Explicit Requirement | Must | Fitur inti konsisten pada browser target | AC-043: Alur inti berjalan pada browser target tanpa instalasi aplikasi lokal. Uji Chrome, Firefox, Edge stabil sebagai target usulan; daftar final ditetapkan sebelum QA. |
| NFR-010 | Portability | Proposed Enhancement | Should | Project dapat dijalankan ulang di lingkungan terdokumentasi | AC-044: Clone bersih dan ikuti README untuk menjalankan/build sesuai teknologi terpilih. |
| NFR-011 | Security | Derived Requirement | Must | Teks definisi diperlakukan sebagai data, bukan kode/HTML aktif | AC-045: Masukkan markup/script sebagai masukan; ditolak atau ditampilkan sebagai teks, tidak dieksekusi. |
| NFR-012 | Deployability | Explicit Requirement | Must | Aplikasi tersedia online melalui salah satu host yang ditentukan dosen | AC-046: URL dari GitHub Pages, Vercel, atau Netlify dapat dibuka melalui sesi browser bersih tanpa autentikasi dan alur inti berfungsi. |
| NFR-013 | Documentation | Proposed Enhancement | Should | Dokumentasi pengguna, teori, format input, setup dan batasan tersedia | AC-047: Review README dan panduan; contoh dapat direproduksi dan referensi sesuai sumber. |

| NFR-014 | Publikasi source code GitHub | Explicit Requirement | Must | Source code lengkap diunggah ke repository GitHub, sesuai ketentuan pengumpulan | AC-048: Repository GitHub memuat source code lengkap versi yang dirilis; evaluator dapat mengaksesnya, dan revisi sumber sesuai dengan rilis deployment. |

Sumber masing-masing NFR tercantum dalam RTM. NFR-009 mencakup kewajiban browser; daftar browser uji merupakan usulan, bukan kewajiban eksplisit. Target performa tidak dibakukan sebelum dataset dan perangkat disepakati.

## H. Formal Automata Requirements

### Model formal

M = (Q, Σ, δ, q₀, F), dengan Q himpunan state berhingga tidak kosong, Σ alfabet berhingga, q₀ ∈ Q, F ⊆ Q. String w ∈ Σ* termasuk ε (string kosong, bukan simbol input biasa).

**DFA:** δ: Q × Σ → Q adalah fungsi total. Setiap pasangan state dan simbol punya tepat satu tujuan unik. Mulai pada q₀; setelah membaca simbol a, state berubah ke δ(q,a). Setelah seluruh input, diterima jika state akhir ∈ F. String kosong diterima iff q₀ ∈ F. DFA parsial bukan DFA total dalam definisi ini; baseline menetapkan penolakan terhadap definisi tidak lengkap (alternatif sink state memerlukan keputusan eksplisit).

**NFA tanpa epsilon:** δ: Q × Σ → P(Q). Pasangan tanpa tujuan berarti ∅. Himpunan aktif A₀={q₀}; Aᵢ₊₁ = ⋃(q∈Aᵢ) δ(q,aᵢ₊₁). Jika Aᵢ=∅ maka Aᵢ₊₁=∅. Setelah semua simbol dibaca, diterima iff Aₙ ∩ F ≠ ∅; jika tidak, ditolak. ε diterima iff q₀ ∈ F. NFA tidak memilih satu jalur; semua kemungkinan yang dapat dicapai direpresentasikan oleh himpunan aktif.

**ε-NFA:** berbeda dari empty string; transisi tanpa konsumsi simbol mengharuskan ε-closure awal dan sesudah langkah. PDF tidak menyebut ε-NFA secara eksplisit. FR-034 disetujui untuk ditunda pada rilis awal; jika cakupan berubah, BR/AC perlu diperluas termasuk siklus epsilon.

### Graf

Vertex ↔ state; directed labeled edge ↔ satu transisi (asal, simbol, tujuan). Self-loop adalah edge yang asal dan tujuannya sama. Final state digambar lingkaran ganda; initial state diberi panah masuk eksternal (bukan state baru). Transisi berbeda dengan pasangan asal-tujuan sama boleh digabung labelnya, tanpa kehilangan simbol; edge berlawanan arah harus tetap dapat dibedakan. Graf menggambarkan model, bukan mengganti δ.

### Semantik sesi

| Fase | Posisi | State aktif | Status |
|---|---|---|---|
| Siap, belum Start | 0 | Belum ada snapshot | READY |
| Start | 0 | {q₀} | RUNNING bila n>0; keputusan akhir jika n=0 |
| Forward | i+1 | δ atau union | RUNNING jika i+1<n; hasil akhir jika sama dengan n |
| Backward | i−1 | Snapshot sebelumnya | Dipulihkan sesuai posisi |
| Run All | n | Hasil seluruh langkah tersisa | ACCEPTED atau REJECTED |
| Reset | 0 | Snapshot dibersihkan | READY bila input valid |
| Input tidak valid | — | Tidak ada sesi valid | INPUT ERROR |

DFA menggunakan himpunan singleton untuk penyajian seragam; tidak berarti DFA memiliki banyak state aktif. Snapshot logis berisi posisi i, state/himpunan aktif dan status. Penyimpanan fisik bukan keputusan tahap ini. String valid yang ditolak berbeda dari string berisi simbol ilegal. State final pada prefix bukan keputusan akhir. Semantik kontrol yang disetujui: Run All menyelesaikan sisa input dan menyimpan jejak; Backward dari akhir menghapus keputusan akhir bila kembali ke prefix; Forward setelah Backward menghasilkan jejak yang sama secara semantik; Reset mempertahankan definisi/string; edit membatalkan sesi. Nama status selain ACCEPTED/REJECTED masih konseptual.

### Fixture teori (bukan format input final)

A — DFA akhir simbol 1: Q={q0,q1}, Σ={0,1}, q₀=q0, F={q1}; δ(q0,0)=q0, δ(q0,1)=q1, δ(q1,0)=q0, δ(q1,1)=q1. Contoh 01: q0→q0→q1, ACCEPTED. 0: REJECTED. ε: REJECTED.

B — NFA bahasa a⁺b*: Q={s,f}, Σ={a,b}, q₀=s, F={f}; δ(s,a)={s,f}, δ(f,b)={f}, δ(s,b)=δ(f,a)=∅. Simbol b dapat berulang karena loop pada f. ab: {s}→{s,f}→{f}, ACCEPTED. ba: {s}→∅→∅, REJECTED. ε: REJECTED. Variasi A/B dengan initial state termasuk F harus menerima ε. String c pada B merupakan input error.

## I. Business Rules and System Rules

| Rule ID | Aturan | Related FR |
| --- | --- | --- |
| BR-001 | Q adalah himpunan state berhingga dan tidak kosong; Σ alfabet berhingga. | FR-006 |
| BR-002 | q₀ tepat satu anggota Q; F subset Q dan boleh kosong. | FR-007 |
| BR-003 | Setiap asal/tujuan transisi anggota Q dan simbol anggota Σ, kecuali ekstensi epsilon yang disetujui. | FR-008 |
| BR-004 | DFA: δ total Q × Σ → Q; satu tujuan unik. | FR-009 |
| BR-005 | NFA tanpa epsilon: δ: Q × Σ → P(Q); pasangan yang tidak ditulis berarti ∅. | FR-010 |
| BR-006 | String hanya berisi token dari Σ; input invalid bukan penolakan bahasa. | FR-017 |
| BR-007 | Pada Start, i=0 dan A={q₀}; evaluasi jika n=0. | FR-018,FR-028 |
| BR-008 | Forward mengonsumsi tepat satu token jika i<n. | FR-019,FR-020 |
| BR-009 | NFA menggunakan union tujuan dari semua state aktif; ∅ tetap ∅. | FR-020,FR-029 |
| BR-010 | Untuk sesi valid, ACCEPTED iff i=n dan A ∩ F ≠ ∅; REJECTED iff i=n dan A ∩ F=∅. | FR-026,FR-027 |
| BR-011 | Backward memulihkan snapshot sebelumnya, bukan invers transisi. | FR-021 |
| BR-012 | Run All setara Forward berulang dari posisi sekarang; riwayat tetap tersedia. | FR-023 |
| BR-013 | Reset membersihkan sesi tanpa menghapus masukan; perilaku disetujui. | FR-022 |
| BR-014 | Perubahan input membatalkan snapshot dan hasil lama; perilaku disetujui. | FR-030 |
| BR-015 | Graf dan highlight selalu berasal dari model dan snapshot yang sama. | FR-012,FR-013,FR-014,FR-024,FR-025 |
| BR-016 | Kontrol tidak boleh melewati batas posisi atau menjalankan input invalid. | FR-031 |

## J. User Stories

### US-001

As a mahasiswa, I want menulis definisi FSM, so that dapat membangun contoh sendiri.

Prioritas: Must untuk alur inti. Related requirements: FR-001, FR-002, FR-003, FR-004. Acceptance criteria: AC-001, AC-002, AC-003, AC-004.

### US-002

As a mahasiswa, I want mendapat diagnostik definisi, so that dapat memperbaiki kesalahan.

Prioritas: Must untuk alur inti. Related requirements: FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011. Acceptance criteria: AC-005, AC-006, AC-007, AC-008, AC-009, AC-010, AC-011.

### US-003

As a mahasiswa, I want melihat diagram FSM, so that dapat memahami struktur graf.

Prioritas: Must untuk alur inti. Related requirements: FR-012, FR-013, FR-014, FR-015. Acceptance criteria: AC-012, AC-013, AC-014, AC-015.

### US-004

As a mahasiswa, I want memasukkan string termasuk kosong, so that dapat menguji bahasa mesin.

Prioritas: Must untuk alur inti. Related requirements: FR-016, FR-017, FR-028. Acceptance criteria: AC-016, AC-017, AC-028.

### US-005

As a mahasiswa, I want memulai simulasi, so that dapat melihat keadaan awal.

Prioritas: Must untuk alur inti. Related requirements: FR-018. Acceptance criteria: AC-018.

### US-006

As a mahasiswa, I want menjalankan Forward dan melihat state aktif, so that dapat memahami setiap simbol.

Prioritas: Must untuk alur inti. Related requirements: FR-019, FR-020, FR-024, FR-025, FR-029. Acceptance criteria: AC-019, AC-020, AC-024, AC-025, AC-029.

### US-007

As a mahasiswa, I want mundur satu langkah, so that dapat meninjau jejak sebelumnya.

Prioritas: Must untuk alur inti. Related requirements: FR-021. Acceptance criteria: AC-021.

### US-008

As a mahasiswa, I want mereset simulasi, so that dapat mengulang percobaan.

Prioritas: Must untuk alur inti. Related requirements: FR-022. Acceptance criteria: AC-022.

### US-009

As a mahasiswa, I want menjalankan semua sisa simbol, so that dapat mencapai hasil akhir.

Prioritas: Must untuk alur inti. Related requirements: FR-023. Acceptance criteria: AC-023.

### US-010

As a dosen/evaluator, I want melihat keputusan dan jejak yang konsisten, so that dapat mengevaluasi kebenaran simulasi.

Prioritas: Must untuk alur inti. Related requirements: FR-026, FR-027, FR-030, FR-031. Acceptance criteria: AC-026, AC-027, AC-030, AC-031.

## K. Use Case Analysis

Aktor utama: pengguna simulator (mahasiswa atau dosen saat mencoba). Dosen evaluator juga menilai hasil di luar interaksi sistem.

### UC-001 — Mendefinisikan FSM

- Actor: pengguna simulator.
- Description: Mendefinisikan FSM dalam alur pembelajaran.
- Trigger: Mengubah teks.
- Preconditions: Editor tersedia.
- Main flow: Mengetik definisi; sistem menyimpan draft.
- Alternative flow: Mengganti definisi lama; sesi dibatalkan.
- Exception flow: Sintaks salah: tampilkan diagnostik saat validasi.
- Postconditions: Draft tersedia.
- Related requirements: FR-001, FR-002, FR-030.

### UC-002 — Memvalidasi definisi

- Actor: pengguna simulator.
- Description: Memvalidasi definisi dalam alur pembelajaran.
- Trigger: Meminta validasi atau pemicu validasi yang disepakati.
- Preconditions: Draft tersedia.
- Main flow: Parsing; validasi Q, Σ, q₀,F, δ dan jenis; tetapkan model valid.
- Alternative flow: NFA boleh tidak memiliki tujuan untuk pasangan tertentu.
- Exception flow: Kesalahan sintaks/semantik: blokir simulasi.
- Postconditions: Model valid atau diagnostik.
- Related requirements: FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011.

### UC-003 — Menampilkan diagram

- Actor: pengguna simulator.
- Description: Menampilkan diagram dalam alur pembelajaran.
- Trigger: Validasi berhasil.
- Preconditions: Model valid.
- Main flow: Gambar state, initial, final, edge dan label.
- Alternative flow: Eksplorasi graf bila kontrol tersedia.
- Exception flow: Model invalid: jangan tampilkan sebagai graf valid baru.
- Postconditions: Diagram sesuai model.
- Related requirements: FR-012, FR-013, FR-014, FR-015.

### UC-004 — Memasukkan string

- Actor: pengguna simulator.
- Description: Memasukkan string dalam alur pembelajaran.
- Trigger: Mengubah string.
- Preconditions: Editor string tersedia.
- Main flow: Tokenisasi dan validasi terhadap Σ saat model tersedia.
- Alternative flow: String kosong valid.
- Exception flow: Token di luar Σ: input error.
- Postconditions: String valid atau diagnostik.
- Related requirements: FR-016, FR-017, FR-030.

### UC-005 — Memulai simulasi

- Actor: pengguna simulator.
- Description: Memulai simulasi dalam alur pembelajaran.
- Trigger: Start.
- Preconditions: Model dan string valid.
- Main flow: Buat snapshot posisi 0 dan aktif q₀; tampilkan.
- Alternative flow: String kosong langsung final.
- Exception flow: Input invalid: blokir.
- Postconditions: Sesi aktif atau selesai.
- Related requirements: FR-018, FR-028, FR-031.

### UC-006 — Step Forward

- Actor: pengguna simulator.
- Description: Step Forward dalam alur pembelajaran.
- Trigger: Forward.
- Preconditions: Sesi aktif, i<n.
- Main flow: Baca token; hitung state/himpunan; simpan; perbarui graf dan posisi.
- Alternative flow: NFA dapat menghasilkan ∅; akhir input mengevaluasi hasil.
- Exception flow: Belum Start atau akhir: tanpa mutasi.
- Postconditions: Snapshot i+1.
- Related requirements: FR-019, FR-020, FR-024, FR-025, FR-029, FR-031.

### UC-007 — Step Backward

- Actor: pengguna simulator.
- Description: Step Backward dalam alur pembelajaran.
- Trigger: Backward.
- Preconditions: Sesi telah Start, i>0.
- Main flow: Pulihkan snapshot sebelumnya dan status; update visual.
- Alternative flow: Dari selesai kembali belum selesai.
- Exception flow: Posisi 0: tanpa mutasi.
- Postconditions: Snapshot i-1.
- Related requirements: FR-021, FR-024, FR-025, FR-031.

### UC-008 — Reset

- Actor: pengguna simulator.
- Description: Reset dalam alur pembelajaran.
- Trigger: Reset.
- Preconditions: Sesi aktif/selesai.
- Main flow: Hapus snapshot dan hasil; pertahankan input.
- Alternative flow: Jika input invalid, tetap invalid.
- Exception flow: Tidak ada sesi: operasi tanpa efek.
- Postconditions: Siap Start bila valid.
- Related requirements: FR-022, FR-031.

### UC-009 — Run All

- Actor: pengguna simulator.
- Description: Run All dalam alur pembelajaran.
- Trigger: Run All.
- Preconditions: Sesi aktif, i<n.
- Main flow: Ulangi Forward hingga akhir; simpan riwayat.
- Alternative flow: Mulai dari posisi tengah.
- Exception flow: Akhir atau belum Start: tanpa mutasi.
- Postconditions: Sesi selesai dan dapat mundur.
- Related requirements: FR-023, FR-031.

### UC-010 — Melihat hasil

- Actor: pengguna simulator.
- Description: Melihat hasil dalam alur pembelajaran.
- Trigger: Snapshot diperbarui.
- Preconditions: Sesi tersedia.
- Main flow: Tampilkan posisi, state aktif, status; evaluasi ketika i=n.
- Alternative flow: Belum selesai: tampilkan status berjalan; ε dievaluasi di Start.
- Exception flow: Input invalid: bukan ACCEPTED/REJECTED.
- Postconditions: Hasil atau status sesuai snapshot.
- Related requirements: FR-024, FR-025, FR-026, FR-027, FR-028, FR-029.

### Use Case Diagram (representasi Mermaid flowchart)

```mermaid
flowchart LR
    U[Pengguna simulator]
    subgraph SYS[FSM Simulator]
        UC1([Mendefinisikan FSM])
        UC2([Memvalidasi definisi])
        UC3([Menampilkan diagram])
        UC4([Memasukkan string])
        UC5([Start])
        UC6([Step Forward])
        UC7([Step Backward])
        UC8([Reset])
        UC9([Run All])
        UC10([Melihat hasil])
    end
    U --- UC1 & UC2 & UC3 & UC4 & UC5 & UC6 & UC7 & UC8 & UC9 & UC10
```

Diagram menunjukkan asosiasi aktor, bukan urutan eksekusi dan bukan UML formal. Sintaks Mermaid belum diuji pada renderer.

## L. Requirement Prioritization

Must: seluruh Explicit serta Derived inti. Should: kualitas tambahan dari brief. Could: contoh dan ekspor. Won’t: ε-NFA untuk rilis awal, disetujui untuk ditunda; tinjau ulang setelah analisis referensi. Tidak mengorbankan Must untuk tambahan. Distribusi: 38 Must, 2 Could, 1 Won’t (release awal), 7 Should.

## M. Constraints and Assumptions

| ID | Status | Batasan / asumsi | Penyelesaian |
|---|---|---|---|
| TBD-01 | Sumber selesai; detail pengumpulan terbuka | PDF diverifikasi; deadline dan cara menyerahkan tautan tidak disebutkan | Mahasiswa konfirmasi ke dosen bila diperlukan. |
| TBD-02 | Terbuka | Grammar, delimiter, tokenisasi multi-karakter, spasi, escaping, aturan duplikat, alfabet kosong | Analisis referensi, putuskan di System Design. |
| TBD-03 | Sebagian selesai | Validasi total DFA dan penundaan epsilon disetujui; mekanisme penentuan tipe DFA/NFA masih terbuka | Analisis referensi; tetapkan mekanisme di System Design. |
| TBD-04 | Sebagian selesai | Semantik Reset/Run All, riwayat dan perubahan input disetujui; bentuk kontrol gabungan/terpisah masih terbuka | Analisis referensi; perubahan semantik memerlukan persetujuan. |
| TBD-05 | Terbuka | Teknologi, library graf, model data, layout, mekanisme interaksi | System Design/UI UX. |
| TBD-06 | Terbuka | Batas beban, browser target, benchmark, aksesibilitas, perangkat uji | System Design/QA plan. |
| TBD-07 | Terbuka | Pilih GitHub Pages, Vercel, atau Netlify; nama/visibilitas repo dan cara menyerahkan tautan | Deployment plan; repo GitHub wajib. |
| TBD-08 | Asumsi | Pengguna memiliki dasar teori automata; ruang lingkup tugas mahasiswa | Review stakeholder dan usability. |

Fakta dari PDF: aplikasi web browser, DFA/NFA, GitHub dan deployment pada salah satu dari tiga host. Kualitas profesional berasal dari brief. Tidak menetapkan backend/frontend framework atau format input final. Model teori mengizinkan Σ kosong secara matematis; keputusan grammar/dukungan eksplisit dibahas tanpa mengubah semantik formal.

## N. Risk Analysis

Estimasi kualitatif, bukan statistik hasil uji. R/S/T = rendah/sedang/tinggi. Level tinggi bila dampak tinggi dan probabilitas sedang/tinggi, atau keduanya tinggi; sedang untuk kombinasi lainnya kecuali keduanya rendah.

| Risk ID | Risiko | Penyebab | Probability | Impact | Level | Mitigasi |
| --- | --- | --- | --- | --- | --- | --- |
| RISK-001 | Algoritma DFA salah | δ parsial atau nondeterministik | S | T | T | Uji totalitas dan jejak manual A |
| RISK-002 | Algoritma NFA salah | Memilih satu cabang, bukan union | T | T | T | Uji multi-state dan empty-set B |
| RISK-003 | Parsing salah | Grammar belum jelas | T | T | T | Tetapkan grammar dan fixture sintaks |
| RISK-004 | Validasi tidak lengkap | Referensi dan alfabet tidak diperiksa | S | T | T | Uji negative cases per aturan |
| RISK-005 | Riwayat inkonsisten | Snapshot mutable atau hilang | S | T | T | Uji Forward/Backward/Run All dan pengeditan |
| RISK-006 | Backward keliru | Mencoba membalik δ yang tidak invertibel | S | T | T | Uji pemulihan snapshot lengkap |
| RISK-007 | Keputusan terlalu dini | Final state pada prefix dianggap accepted | S | T | T | Uji prefix final dengan input tersisa |
| RISK-008 | Graf tidak sesuai | Label/loop/arah hilang | S | T | T | Bandingkan edge dan vertex dengan model |
| RISK-009 | Integrasi gagal | Sumber status berbeda | S | T | T | Uji sinkronisasi lintas kontrol |
| RISK-010 | Scope creep | Fitur tambahan sebelum inti selesai | T | S | S | Bekukan Must; gate fitur tambahan |
| RISK-011 | Deployment gagal | Konfigurasi host atau build salah | S | T | T | Uji clone bersih dan URL publik |
| RISK-012 | Ketergantungan AI | Kode tanpa pemahaman | T | T | T | Jelaskan aturan dan jejak manual; review kode |
| RISK-013 | Perubahan atau salah interpretasi requirement dosen | Detail grammar/interaksi tidak ditetapkan | R | T | S | Sumber telah diverifikasi; review referensi dan kelola perubahan baseline |

## O. Acceptance Criteria dan planned test cases

Setiap baris adalah kriteria observabel dan ID rencana verifikasi, belum merupakan hasil pengujian. Gunakan fixture §H dan negative cases sesuai grammar yang nantinya disepakati. AC-034 hanya berlaku jika scope berubah.

| AC ID | Requirement | Kriteria (observasi Given/When/Then) | Planned test |
| --- | --- | --- | --- |
| AC-001 | FR-001 | Pengguna dapat mengetik dan mengganti definisi melalui area teks. | TC-001 |
| AC-002 | FR-002 | Definisi contoh yang valid menghasilkan kelima komponen sesuai masukan, tanpa kehilangan transisi. | TC-002 |
| AC-003 | FR-003 | DFA contoh A dapat dimuat dan diproses sebagai DFA. | TC-003 |
| AC-004 | FR-004 | NFA contoh B dapat dimuat dengan dua tujuan pada pasangan yang sama. | TC-004 |
| AC-005 | FR-005 | Definisi benar terbaca; bagian wajib yang hilang ditolak tanpa membentuk model baru. | TC-005 |
| AC-006 | FR-006 | Q kosong ditolak; state dan simbol yang sah diterima, tanpa ambiguitas token. | TC-006 |
| AC-007 | FR-007 | q₀ di luar Q atau anggota F tidak terdaftar ditolak; F kosong diterima. | TC-007 |
| AC-008 | FR-008 | Transisi ke state tak terdaftar atau dengan simbol di luar Σ ditolak. | TC-008 |
| AC-009 | FR-009 | DFA dengan pasangan tanpa tujuan atau dua tujuan berbeda ditolak. | TC-009 |
| AC-010 | FR-010 | NFA dengan nol, satu, dan beberapa tujuan valid; tujuan di luar Q ditolak. | TC-010 |
| AC-011 | FR-011 | Definisi invalid memberi pesan spesifik dan tidak dapat dijalankan. | TC-011 |
| AC-012 | FR-012 | Seluruh Q terlihat tepat sekali; state biasa berupa lingkaran dan tepat anggota F berupa lingkaran ganda. | TC-012 |
| AC-013 | FR-013 | Panah awal menunjuk tepat pada q₀. | TC-013 |
| AC-014 | FR-014 | Semua transisi contoh A/B termasuk loop terlihat dengan arah dan label benar; tidak ada transisi fiktif. | TC-014 |
| AC-015 | FR-015 | Pengguna dapat melakukan sekurangnya satu interaksi langsung dengan diagram (mis. zoom/pan atau drag) untuk mengeksplorasi state dan label tanpa mengubah semantik; bentuk interaksi final diputuskan pada desain. | TC-015 |
| AC-016 | FR-016 | String kosong dan nonkosong dapat dimasukkan tanpa mengubah definisi FSM. | TC-016 |
| AC-017 | FR-017 | Simbol di luar Σ menghasilkan input error, bukan REJECTED. | TC-017 |
| AC-018 | FR-018 | Start pada string nonkosong mengaktifkan q₀ dengan posisi 0; string kosong langsung dievaluasi. | TC-018 |
| AC-019 | FR-019 | Contoh A dengan 01 memiliki jejak q0,q0,q1 dan tidak membaca lebih dari satu simbol per langkah. | TC-019 |
| AC-020 | FR-020 | Contoh B dengan ab memiliki jejak {s},{s,f},{f}; tidak memilih satu cabang saja. | TC-020 |
| AC-021 | FR-021 | Setelah contoh B ab selesai, satu Backward memulihkan posisi 1, {s,f}, status belum selesai. | TC-021 |
| AC-022 | FR-022 | Reset setelah selesai menghapus hasil lama dan Start berikutnya menghasilkan snapshot awal yang sama. | TC-022 |
| AC-023 | FR-023 | Run All dari posisi 1 contoh B ab berakhir {f}, ACCEPTED dan Backward tetap bekerja. | TC-023 |
| AC-024 | FR-024 | Warna node aktif berubah dari kondisi tidak aktif; pada B setelah a, s dan f berubah warna, sedangkan setelah b dari awal tidak ada node aktif; warna awal pulih saat state tidak aktif. | TC-024 |
| AC-025 | FR-025 | Forward menaikkan posisi satu, Backward menurunkan satu, Reset mengembalikan nol. | TC-025 |
| AC-026 | FR-026 | A pada 1 dan B pada ab diterima; B setelah prefix a dari ab belum diberi keputusan akhir. | TC-026 |
| AC-027 | FR-027 | A pada 0 dan B pada b ditolak; input invalid tetap input error. | TC-027 |
| AC-028 | FR-028 | ε diterima tepat jika q₀ ∈ F untuk DFA/NFA tanpa epsilon-transisi. | TC-028 |
| AC-029 | FR-029 | B pada ba memiliki himpunan kosong sesudah b dan a; keputusan REJECTED hanya saat posisi 2. | TC-029 |
| AC-030 | FR-030 | Mengedit definisi setelah Run All menghapus hasil lama; definisi invalid tidak dapat disimulasikan. | TC-030 |
| AC-031 | FR-031 | Forward pada akhir dan Backward pada posisi 0 tidak mengubah snapshot; Start saat invalid diblokir. | TC-031 |
| AC-032 | FR-032 | Memilih contoh memuat definisi nyata; hasil berasal dari simulasi, bukan hardcoded. | TC-032 |
| AC-033 | FR-033 | Graf hasil ekspor mencakup state, arah dan label yang sesuai. | TC-033 |
| AC-034 | FR-034 | Jika disetujui, jalur epsilon sebelum/sesudah simbol dan siklus epsilon ditangani dengan benar. | TC-034 |
| AC-035 | NFR-001 | Uji tugas: pengguna memasukkan definisi valid, menjalankan simulasi dan menjelaskan hasil dengan petunjuk yang tersedia. | TC-035 |
| AC-036 | NFR-002 | Benchmark pada dataset dan perangkat yang disepakati di System Design; ambang respons TBD dan harus disetujui sebelum QA. | TC-036 |
| AC-037 | NFR-003 | Jalankan skenario invalid, reset, ulang dan navigasi batas; tidak ada crash atau hasil lama yang diklaim baru. | TC-037 |
| AC-038 | NFR-004 | Semua kasus teori pada AC-019,020,021,023,026–029 cocok dengan oracle manual. | TC-038 |
| AC-039 | NFR-005 | Review nama, dokumentasi dan perubahan; tidak ada duplikasi algoritma inti yang menyebabkan hasil berbeda. | TC-039 |
| AC-040 | NFR-006 | Review desain dan bukti uji komponen tanpa bergantung pada UI untuk semua uji algoritma. | TC-040 |
| AC-041 | NFR-007 | Uji viewport 360, 768, 1280 px sebagai sampel usulan; kontrol utama dapat diakses, tanpa overflow halaman yang menghalangi tugas. | TC-041 |
| AC-042 | NFR-008 | Uji keyboard, fokus terlihat, label kontrol, status tekstual dan kontras; target WCAG formal belum ditetapkan. | TC-042 |
| AC-043 | NFR-009 | Alur inti berjalan pada browser target tanpa instalasi aplikasi lokal. Uji Chrome, Firefox, Edge stabil sebagai target usulan; daftar final ditetapkan sebelum QA. | TC-043 |
| AC-044 | NFR-010 | Clone bersih dan ikuti README untuk menjalankan/build sesuai teknologi terpilih. | TC-044 |
| AC-045 | NFR-011 | Masukkan markup/script sebagai masukan; ditolak atau ditampilkan sebagai teks, tidak dieksekusi. | TC-045 |
| AC-046 | NFR-012 | URL dari GitHub Pages, Vercel, atau Netlify dapat dibuka melalui sesi browser bersih tanpa autentikasi dan alur inti berfungsi. | TC-046 |
| AC-047 | NFR-013 | Review README dan panduan; contoh dapat direproduksi dan referensi sesuai sumber. | TC-047 |
| AC-048 | NFR-014 | Repository GitHub memuat source code lengkap versi yang dirilis; evaluator dapat mengaksesnya, dan revisi sumber sesuai dengan rilis deployment. | TC-048 |

### Contoh Given–When–Then

- AC-020: Given mesin B dan string ab telah Start, when Forward pertama, then i=1, A={s,f}, status RUNNING; when Forward kedua, then i=2, A={f}, ACCEPTED.
- AC-021: Given B ab selesai, when Backward, then i=1, A={s,f}, status RUNNING dan highlight sesuai.
- AC-029: Given B ba, when Forward pada b, then A=∅ dan i=1; when Forward pada a, then A=∅ dan i=2, REJECTED.
- AC-017: Given B dan string c, when validasi, then INPUT ERROR dan simulasi tidak dimulai.
- AC-046: Given deployment selesai, when membuka URL dalam sesi bersih dan menjalankan alur inti, then aplikasi dapat digunakan secara online (lihat ID RTM untuk deployability).

## P. Requirements Traceability Matrix

File pendamping: [01-Requirements-Traceability-Matrix.md](01-Requirements-Traceability-Matrix.md). Seluruh requirement baseline memiliki AC dan planned test ID; 20/20 butir PDF terpetakan ke Must; ini coverage dokumen, bukan implementasi. RTM dihasilkan dari register yang sama agar ID konsisten.

## Q. Definition of Done

**Requirement Analysis:** PDF dibaca seluruhnya; SR per butir dan halaman lengkap; FR/NFR/BR/US/UC/AC dan RTM konsisten; semua Must memiliki rencana verifikasi; ambiguitas diselesaikan atau dicatat dengan owner/tahap; scope dan prioritas disetujui pengguna; audit tidak memiliki blocker yang menghalangi baseline. Sumber, pemetaan dan persetujuan pengguna selesai. Gate Tahap 01: Approved; detail TBD diteruskan sesuai tahap masing-masing.

**Final Project:** seluruh kewajiban PDF dan Must disetujui terimplementasi nyata; algoritma DFA/NFA cocok dengan oracle manual; graf, kontrol, edge case dan sinkronisasi lulus uji; tidak ada defect kritis terbuka; dokumentasi, penjelasan teori dan README lengkap; repo dapat di-clone dan aplikasi dapat diakses lewat URL publik; format pengumpulan sesuai PDF; evaluasi akhir dan bukti uji tersedia. Tidak ada klaim fitur telah lulus saat ini.

## R. Project Deliverables

- Mandatory deliverables dosen: aplikasi web dengan fitur wajib, source code di repository GitHub, deployment online pada GitHub Pages/Vercel/Netlify.
- Target project dari pengguna: aplikasi web berfungsi, source code modular di GitHub, URL deployment dan bukti pengujian.
- Recommended: SRS, RTM, master checklist, audit, handover, dokumen desain, README, panduan pengguna, laporan QA/test evidence, catatan rilis dan cara demo.
- Optional: materi presentasi tambahan, video demo, contoh bawaan, ekspor graf. PDF tidak mewajibkan presentasi atau video; konfirmasi bila ada instruksi lain.

## S. Requirement Validation and Audit

Lihat [01-Requirement-Audit.md](01-Requirement-Audit.md). Audit struktural dilakukan pada register dan dokumen, bukan pengujian aplikasi. Completeness pemetaan terhadap PDF telah diperiksa; implementasi belum ada. Keputusan terbuka tercantum §M. Tahap berikutnya yang direncanakan: analisis aplikasi referensi pada Tahap 02 atas instruksi pengguna. Tidak ada implementasi pada tahap ini.

Jumlah register: **34 FR, 14 NFR, 16 BR, 10 US, 10 UC, 48 AC dan 48 ID rencana test case.**

## Catatan persetujuan baseline

- Tanggal: 9 Desember 2026, 17.41 WIB (Asia/Jakarta).
- Pemberi persetujuan: pengguna/mahasiswa, melalui percakapan Tahap 01.
- Versi: v1.1 — Approved. Perubahan ini administratif; tidak ada perubahan ID, kategori, prioritas atau kriteria penerimaan.
- Keputusan disetujui: (1) DFA tidak lengkap ditolak melalui validasi, tanpa sink state otomatis; (2) ε-NFA ditunda pada rilis awal, ditinjau kembali setelah analisis referensi; (3) Reset mempertahankan definisi dan string; (4) Run All menyelesaikan sisa input dan mempertahankan riwayat; (5) perubahan input membatalkan sesi dan hasil sebelumnya; (6) login, database akun, PDA dan Turing Machine di luar scope awal; (7) teknologi diputuskan pada System Design.
- Detail yang belum diputuskan: grammar/tokenisasi, mekanisme penentuan tipe mesin, bentuk interaksi diagram dan kontrol, target browser/performa, pilihan stack/host, detail penyerahan tugas. Lihat TBD pada SRS §M. Persetujuan baseline bukan persetujuan atas detail yang masih TBD.
- Tahap 01 selesai dan disahkan. Tahap 02 siap dimulai atas instruksi pengguna; implementasi belum dimulai.
- Perubahan baseline berikutnya harus dicatat, dinilai dampaknya pada RTM/AC/TC, dan disetujui pengguna sebelum diberlakukan.
