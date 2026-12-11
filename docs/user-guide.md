# Panduan Pengguna FSM Simulator

## 1. Gambaran antarmuka

Aplikasi memiliki tiga area utama:

1. **Definisi mesin** — memilih DFA/NFA, menulis lima komponen, dan membuat mesin.
2. **Diagram transisi** — menampilkan state dan transisi, legenda, daftar teks ekuivalen, serta kontrol zoom/fit.
3. **Simulasi string** — memasukkan string uji, menjalankan langkah, dan membaca posisi, state aktif, serta status.

Antarmuka menggunakan Bahasa Indonesia untuk petunjuk dan diagnostik, sedangkan beberapa label kontrol/status tetap menggunakan istilah teknis Inggris seperti `Create Automaton`, `Start`, `Step Forward`, `ACCEPTED`, dan `REJECTED`.

## 2. Membuat definisi FSM

1. Pilih tipe mesin **DFA** atau **NFA**. Pilihan tipe harus sesuai dengan sifat fungsi transisi yang akan ditulis.
2. Masukkan definisi pada textarea **Definisi FSM**.
3. Pastikan lima header ditulis tepat dan masing-masing satu kali: `#states`, `#initial`, `#accepting`, `#alphabet`, `#transitions`.
4. Klik **Create Automaton**.
5. Jika definisi valid, aplikasi membangun model dan menyiapkan diagram. Jika tidak valid, diagnostik ditampilkan dan model baru tidak dibuat.

Contoh DFA:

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

Contoh NFA:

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

Penjelasan rinci format tersedia di [Format Input dan Grammar](input-format-and-grammar.md).

## 3. Membaca diagram

- Lingkaran tunggal (`○`) menunjukkan state biasa.
- Lingkaran ganda (`◎`) menunjukkan final/accepting state.
- Panah masuk dari luar menunjuk initial state. Penanda bantu panah bukan anggota himpunan state `Q`.
- Edge berarah menunjukkan transisi; label menunjukkan simbol input.
- Self-loop menunjukkan transisi yang kembali ke state yang sama.
- Warna/highlight aktif menandai state yang berada dalam himpunan state aktif pada snapshot simulasi.
- Bagian **Daftar state dan transisi** menyediakan representasi teks ekuivalen dari model.

Kontrol diagram:
- `−` / Zoom out: memperkecil tampilan.
- `+` / Zoom in: memperbesar tampilan.
- `Fit`: menyesuaikan graf ke area kanvas.
- Kanvas menyediakan gesture untuk menggeser tampilan, menyeret node, dan pinch-to-zoom sesuai petunjuk antarmuka. Verifikasi gesture lintas browser/touch belum lengkap pada QA terakhir.

## 4. Memasukkan string uji

1. Isi textarea **String uji**.
2. Setiap code point menjadi satu token/simbol.
3. String kosong diperbolehkan dan merepresentasikan ε (empty word), bukan transisi epsilon.
4. Spasi tidak diabaikan. Jika spasi bukan anggota alfabet, input menghasilkan `INPUT ERROR`.
5. Jika semua simbol berada dalam alfabet, input siap disimulasikan setelah graf berstatus READY.

Mengubah string akan membatalkan sesi simulasi sebelumnya, tetapi model dan diagram yang valid tetap dipertahankan.

## 5. Menjalankan simulasi

- **Start** — memulai sesi pada posisi `0` dengan state aktif awal `{q₀}`.
- **Step Forward** — mengonsumsi tepat satu simbol berikutnya.
- **Step Backward** — mengembalikan snapshot sebelumnya dari riwayat; tidak mencoba membalik fungsi transisi.
- **Run All** — memproses seluruh sisa input dan mempertahankan riwayat langkah.
- **Reset** — menghapus sesi/riwayat simulasi, tetapi mempertahankan definisi mesin dan string uji.

Kontrol hanya aktif pada kondisi yang sesuai. `Forward` dan `Run All` tidak aktif jika tidak ada simbol tersisa. `Backward` tidak aktif pada posisi nol. `Start` membutuhkan definisi dan input valid serta graf READY.

## 6. Membaca posisi dan status

- `Posisi i/n`: `i` adalah jumlah simbol yang telah dikonsumsi, `n` adalah panjang input.
- Bagian `Dibaca`, `Berikutnya`, dan `Belum dibaca` membantu mengidentifikasi token yang sudah dan akan diproses.
- `State aktif` menampilkan satu state untuk DFA atau himpunan state untuk NFA.
- `∅` berarti tidak ada state yang aktif. Pada NFA, himpunan kosong tetap kosong untuk simbol selanjutnya.

Status:
- `READY`: mesin dan string valid, sesi belum dimulai.
- `RUNNING`: masih ada simbol yang belum dikonsumsi.
- `ACCEPTED`: seluruh input telah dibaca dan setidaknya satu state aktif berada di `F`.
- `REJECTED`: seluruh input telah dibaca dan tidak ada state aktif yang berada di `F`.
- `INPUT ERROR`: terdapat simbol input di luar alfabet. Ini bukan hasil penolakan bahasa (`REJECTED`).

Penting: mencapai final state pada prefix belum berarti seluruh string diterima. Hasil akhir baru ditentukan setelah semua simbol dibaca.

## 7. Perubahan definisi dan tipe mesin

- Mengedit definisi membuat model lama menjadi tidak berlaku. Klik `Create Automaton` lagi setelah perbaikan.
- Mengganti tipe DFA/NFA membatalkan model dan sesi lama.
- Mengedit string membatalkan sesi, tetapi mempertahankan model/graf.
- Jika renderer graf gagal, model matematika tidak dibuang. Tombol `Retry Graph` dapat digunakan ketika tersedia; kontrol simulasi menunggu graf READY.

## 8. Contoh trace NFA

Untuk contoh NFA di atas dan string `aba`:

| Posisi | Simbol yang dikonsumsi | State aktif | Status |
|---:|---|---|---|
| 0/3 | — | `{s}` | RUNNING |
| 1/3 | `a` | `{s, f}` | RUNNING |
| 2/3 | `b` | `{f}` | RUNNING |
| 3/3 | `a` | `∅` | REJECTED |

Contoh screenshot aktual untuk beberapa posisi simulasi tersedia di `evidence/stage08/user-screenshots/`. Screenshot merupakan bukti skenario yang ditampilkan, bukan bukti seluruh kombinasi acceptance.
