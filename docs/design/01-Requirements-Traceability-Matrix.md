# Requirements Traceability Matrix

**FSM Simulator | v1.1 | Approved | 9 Desember 2026**

> PDF sumber (1 halaman) telah dibaca dan diverifikasi. E = Explicit Requirement; D = Derived Requirement; P = Proposed Enhancement. Semua ID lama dipertahankan; NFR-014/AC-048/TC-048 ditambahkan. Baseline disetujui pengguna pada 9 Desember 2026 (17.41 WIB); tidak ada pengujian aplikasi yang telah dilakukan.

## Register sumber dosen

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

## Matriks lengkap

| Source Requirement | Requirement ID | Requirement Description | Category | Priority | Acceptance Criteria ID | Planned Test Case ID | Status |
|---|---|---|---|---|---|---|---|
| PDF hlm. 1: SR-004 | FR-001 | Definisi melalui area teks | Explicit Requirement | Must | AC-001 | TC-001 | Approved; belum diuji |
| PDF hlm. 1: SR-004 | FR-002 | Representasi lima komponen | Explicit Requirement | Must | AC-002 | TC-002 | Approved; belum diuji |
| PDF hlm. 1: SR-002 | FR-003 | Dukungan DFA | Explicit Requirement | Must | AC-003 | TC-003 | Approved; belum diuji |
| PDF hlm. 1: SR-003 | FR-004 | Dukungan NFA | Explicit Requirement | Must | AC-004 | TC-004 | Approved; belum diuji |
| Teori/brief; turunan SR-004 | FR-005 | Parsing struktur | Derived Requirement | Must | AC-005 | TC-005 | Approved; belum diuji |
| Teori/brief; turunan SR-004 | FR-006 | Validasi Q dan Σ | Derived Requirement | Must | AC-006 | TC-006 | Approved; belum diuji |
| Teori/brief; turunan SR-004 | FR-007 | Validasi initial dan final state | Derived Requirement | Must | AC-007 | TC-007 | Approved; belum diuji |
| Teori/brief; turunan SR-004, SR-009 | FR-008 | Validasi referensi transisi | Derived Requirement | Must | AC-008 | TC-008 | Approved; belum diuji |
| Teori/brief; turunan SR-002 | FR-009 | Validasi fungsi DFA | Derived Requirement | Must | AC-009 | TC-009 | Approved; belum diuji |
| Teori/brief; turunan SR-003 | FR-010 | Validasi fungsi NFA | Derived Requirement | Must | AC-010 | TC-010 | Approved; belum diuji |
| Teori/brief; turunan SR-004 | FR-011 | Diagnostik kesalahan definisi | Derived Requirement | Must | AC-011 | TC-011 | Approved; belum diuji |
| PDF hlm. 1: SR-006, SR-007 | FR-012 | Diagram state dan final state | Explicit Requirement | Must | AC-012 | TC-012 | Approved; belum diuji |
| PDF hlm. 1: SR-008 | FR-013 | Diagram initial state | Explicit Requirement | Must | AC-013 | TC-013 | Approved; belum diuji |
| PDF hlm. 1: SR-009 | FR-014 | Diagram transisi dan label | Explicit Requirement | Must | AC-014 | TC-014 | Approved; belum diuji |
| PDF hlm. 1: SR-001, SR-005 | FR-015 | Interaksi diagram | Explicit Requirement | Must | AC-015 | TC-015 | Approved; belum diuji |
| PDF hlm. 1: SR-010 | FR-016 | Input string | Explicit Requirement | Must | AC-016 | TC-016 | Approved; belum diuji |
| Teori/brief; turunan SR-010 | FR-017 | Validasi string | Derived Requirement | Must | AC-017 | TC-017 | Approved; belum diuji |
| PDF hlm. 1: SR-011 | FR-018 | Start dan inisialisasi | Explicit Requirement | Must | AC-018 | TC-018 | Approved; belum diuji |
| PDF hlm. 1: SR-002, SR-013 | FR-019 | Step Forward DFA | Explicit Requirement | Must | AC-019 | TC-019 | Approved; belum diuji |
| PDF hlm. 1: SR-003, SR-013 | FR-020 | Step Forward NFA | Explicit Requirement | Must | AC-020 | TC-020 | Approved; belum diuji |
| PDF hlm. 1: SR-014 | FR-021 | Step Backward | Explicit Requirement | Must | AC-021 | TC-021 | Approved; belum diuji |
| PDF hlm. 1: SR-012 | FR-022 | Reset | Explicit Requirement | Must | AC-022 | TC-022 | Approved; belum diuji |
| PDF hlm. 1: SR-015 | FR-023 | Run All dan riwayat | Explicit Requirement | Must | AC-023 | TC-023 | Approved; belum diuji |
| PDF hlm. 1: SR-002, SR-003, SR-016 | FR-024 | Penanda state aktif | Explicit Requirement | Must | AC-024 | TC-024 | Approved; belum diuji |
| Teori/brief; turunan SR-013, SR-014 | FR-025 | Posisi pembacaan string | Derived Requirement | Must | AC-025 | TC-025 | Approved; belum diuji |
| PDF hlm. 1: SR-017 | FR-026 | Status ACCEPTED | Explicit Requirement | Must | AC-026 | TC-026 | Approved; belum diuji |
| PDF hlm. 1: SR-018 | FR-027 | Status REJECTED | Explicit Requirement | Must | AC-027 | TC-027 | Approved; belum diuji |
| Teori/brief; turunan SR-002, SR-003, SR-017, SR-018 | FR-028 | String kosong | Derived Requirement | Must | AC-028 | TC-028 | Approved; belum diuji |
| Teori/brief; turunan SR-003, SR-016, SR-018 | FR-029 | Himpunan aktif kosong | Derived Requirement | Must | AC-029 | TC-029 | Approved; belum diuji |
| Teori/brief; turunan SR-004, SR-010, SR-016 | FR-030 | Sinkronisasi perubahan input | Derived Requirement | Must | AC-030 | TC-030 | Approved; belum diuji |
| Teori/brief; turunan SR-011, SR-012, SR-013, SR-014, SR-015 | FR-031 | Guard kontrol simulasi | Derived Requirement | Must | AC-031 | TC-031 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | FR-032 | Contoh FSM bawaan | Proposed Enhancement | Could | AC-032 | TC-032 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | FR-033 | Ekspor diagram | Proposed Enhancement | Could | AC-033 | TC-033 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | FR-034 | Dukungan ε-NFA | Proposed Enhancement | Won’t (release awal) | AC-034 | TC-034 | Approved untuk ditunda; tidak diwajibkan eksplisit |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | NFR-001 | Usability | Proposed Enhancement | Should | AC-035 | TC-035 | Approved; belum diuji |
| Teori/brief §G; turunan SR-001–003 | NFR-002 | Performance | Derived Requirement | Must | AC-036 | TC-036 | Approved; belum diuji |
| Teori/brief §G; turunan SR-001–003 | NFR-003 | Reliability | Derived Requirement | Must | AC-037 | TC-037 | Approved; belum diuji |
| Teori/brief §G; turunan SR-001–003 | NFR-004 | Correctness | Derived Requirement | Must | AC-038 | TC-038 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | NFR-005 | Maintainability | Proposed Enhancement | Should | AC-039 | TC-039 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | NFR-006 | Modularity | Proposed Enhancement | Should | AC-040 | TC-040 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | NFR-007 | Responsiveness | Proposed Enhancement | Should | AC-041 | TC-041 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | NFR-008 | Accessibility | Proposed Enhancement | Should | AC-042 | TC-042 | Approved; belum diuji |
| PDF hlm. 1: SR-001 | NFR-009 | Aplikasi berbasis browser dan kompatibilitas | Explicit Requirement | Must | AC-043 | TC-043 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | NFR-010 | Portability | Proposed Enhancement | Should | AC-044 | TC-044 | Approved; belum diuji |
| Teori/brief §G; turunan SR-001–003 | NFR-011 | Security | Derived Requirement | Must | AC-045 | TC-045 | Approved; belum diuji |
| PDF hlm. 1: SR-020 | NFR-012 | Deployability | Explicit Requirement | Must | AC-046 | TC-046 | Approved; belum diuji |
| Brief Tahap 01 / Project Instructions; usulan kualitas atau fitur tambahan | NFR-013 | Documentation | Proposed Enhancement | Should | AC-047 | TC-047 | Approved; belum diuji |
| PDF hlm. 1: SR-019 | NFR-014 | Publikasi source code GitHub | Explicit Requirement | Must | AC-048 | TC-048 | Approved; belum diuji |

Coverage sumber: 20/20; requirement dengan AC dan TC: 48/48. Semua Explicit berprioritas Must; tidak ada uji aplikasi yang lulus karena belum dijalankan.

## Catatan persetujuan baseline

- Tanggal: 9 Desember 2026, 17.41 WIB (Asia/Jakarta).
- Pemberi persetujuan: pengguna/mahasiswa, melalui percakapan Tahap 01.
- Versi: v1.1 — Approved. Perubahan ini administratif; tidak ada perubahan ID, kategori, prioritas atau kriteria penerimaan.
- Keputusan disetujui: (1) DFA tidak lengkap ditolak melalui validasi, tanpa sink state otomatis; (2) ε-NFA ditunda pada rilis awal, ditinjau kembali setelah analisis referensi; (3) Reset mempertahankan definisi dan string; (4) Run All menyelesaikan sisa input dan mempertahankan riwayat; (5) perubahan input membatalkan sesi dan hasil sebelumnya; (6) login, database akun, PDA dan Turing Machine di luar scope awal; (7) teknologi diputuskan pada System Design.
- Detail yang belum diputuskan: grammar/tokenisasi, mekanisme penentuan tipe mesin, bentuk interaksi diagram dan kontrol, target browser/performa, pilihan stack/host, detail penyerahan tugas. Lihat TBD pada SRS §M. Persetujuan baseline bukan persetujuan atas detail yang masih TBD.
- Tahap 01 selesai dan disahkan. Tahap 02 siap dimulai atas instruksi pengguna; implementasi belum dimulai.
- Perubahan baseline berikutnya harus dicatat, dinilai dampaknya pada RTM/AC/TC, dan disetujui pengguna sebelum diberlakukan.
