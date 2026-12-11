# Format Input dan Grammar FSM

## 1. Lima komponen

Definisi mesin ditulis sebagai lima section:

| Header | Isi |
|---|---|
| `#states` | Daftar state `Q`, satu nama per baris |
| `#initial` | Tepat satu initial state `q₀` |
| `#accepting` | Daftar final state `F`, boleh kosong |
| `#alphabet` | Daftar simbol `Σ`, satu simbol per baris |
| `#transitions` | Daftar transisi `source:symbol>target[,target]` |

Kelima header harus ada tepat satu kali. Urutan section bebas. Baris kosong diabaikan.

## 2. Bentuk sintaks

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

Bentuk umum baris transisi:

```text
source:symbol>target
source:symbol>target1,target2
```

Spasi atau tab boleh muncul di sekitar `:` , `>` , dan koma. Spasi/tab di awal dan akhir baris definisi diabaikan oleh parser. Spasi di dalam nama state atau simbol tidak diperbolehkan.

## 3. Aturan leksikal dan semantik

- Nama state: ASCII huruf, angka, underscore; panjang 1–64 karakter.
- Simbol alfabet: tepat satu karakter ASCII huruf atau angka.
- Nama dan simbol bersifat case-sensitive.
- `Q` wajib tidak kosong dan setiap state harus unik.
- `q₀` harus tepat satu dan merupakan anggota `Q`.
- `F` merupakan subset `Q`; boleh kosong.
- `Σ` boleh kosong.
- Semua asal/tujuan transisi harus anggota `Q`.
- Simbol pada transisi harus anggota `Σ`.
- RHS tujuan transisi tidak boleh kosong.
- Header tidak boleh hilang atau duplikat.
- Komentar dan escaping tidak didukung.
- Satu BOM pada awal file diperbolehkan; karakter non-ASCII lain dalam definisi ditolak.
- CRLF dinormalisasi; karakter CR tunggal bukan pemisah baris yang didukung.

## 4. Perbedaan validasi DFA dan NFA

**DFA**  
Untuk setiap pasangan `(q, a) ∈ Q × Σ`, harus ada tepat satu tujuan. Pasangan yang tidak memiliki tujuan ditolak sebagai `DFA_INCOMPLETE`. Jika memiliki lebih dari satu tujuan berbeda, ditolak sebagai `DFA_NONDETERMINISTIC`. Aplikasi tidak menambahkan sink state secara otomatis.

**NFA tanpa epsilon**  
Satu pasangan state-simbol boleh memiliki nol, satu, atau beberapa tujuan. Pasangan yang tidak ditulis berarti himpunan kosong `∅`. Semua tujuan dari semua state aktif digabung saat simulasi. Duplikasi tujuan yang sama disatukan oleh representasi himpunan.

Transisi epsilon tidak didukung. Simbol `$` dan `ε` sebagai simbol transisi ditolak. String kosong sebagai input uji tetap didukung dan tidak sama dengan epsilon-transition.

## 5. Batas sumber daya

Batas yang diterapkan pada Core:

| Parameter | Batas |
|---|---:|
| Ukuran definisi UTF-8 | 256 KiB |
| Jumlah state | 100 |
| Panjang nama state | 64 karakter |
| Jumlah simbol alfabet | 62 |
| Jumlah tujuan transisi tertulis | 10.000 |
| Panjang input | 2.000 code point |
| Diagnostik | 50 entri (entri terakhir dapat menjadi ringkasan overflow) |

Batas ini merupakan kebijakan implementasi pada `src/core/limits.js`.

## 6. Tokenisasi string uji

Input string dibaca sebagai urutan Unicode code point tanpa trim dan tanpa normalisasi. Setiap code point menjadi satu token. Semua token harus anggota alfabet sebelum simulasi dimulai.

Contoh:
- Alfabet `{a,b}`, input `ab`: dua token valid.
- Alfabet `{a,b}`, input `a b`: mengandung spasi sebagai token; jika spasi tidak ada di alfabet, hasilnya `INPUT ERROR`.
- Input kosong: nol token, dapat dievaluasi langsung dari initial state.
- Input dengan simbol di luar alfabet: `INPUT ERROR`, bukan `REJECTED`.

## 7. Kode diagnostik penting

| Kode | Makna |
|---|---|
| `MISSING_SECTION` | Section wajib hilang |
| `SECTION_INVALID` | Header tidak dikenal/duplikat atau konten di luar section |
| `INVALID_LEXEME` | Anggota atau karakter tidak sesuai grammar |
| `TRANSITION_SYNTAX` | Bentuk baris transisi salah |
| `DUPLICATE_MEMBER` | Anggota Q/Σ berulang |
| `INVALID_INITIAL` | Initial state bukan tepat satu anggota Q |
| `INVALID_FINAL` | Final state tidak valid/duplikat |
| `UNKNOWN_STATE` | State asal/tujuan tidak terdaftar |
| `UNKNOWN_SYMBOL` | Simbol transisi tidak ada di alfabet |
| `DFA_INCOMPLETE` | Pasangan DFA tidak memiliki tepat satu tujuan |
| `DFA_NONDETERMINISTIC` | Pasangan DFA memiliki lebih dari satu tujuan |
| `EPSILON_UNSUPPORTED` | Transisi epsilon tidak didukung |
| `INPUT_SYMBOL` | Simbol string uji di luar alfabet |
| `RESOURCE_LIMIT` | Batas sumber daya terlampaui |

Parser menghasilkan struktur terurai, validator memeriksa semantik, dan hanya model valid yang dapat disimulasikan.
