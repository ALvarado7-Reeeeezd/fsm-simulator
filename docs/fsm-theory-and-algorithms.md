# Teori FSM dan Algoritma Simulasi

## 1. Finite State Machine

Finite State Machine (FSM) yang digunakan dalam project direpresentasikan oleh lima komponen:

\[
M = (Q, \Sigma, \delta, q_0, F)
\]

dengan:
- `Q`: himpunan state berhingga dan tidak kosong.
- `Σ`: alfabet input.
- `δ`: fungsi transisi.
- `q₀ ∈ Q`: initial state.
- `F ⊆ Q`: himpunan final/accepting state.

Aplikasi meminta pengguna memilih tipe mesin secara eksplisit: DFA atau NFA.

## 2. Deterministic Finite Automaton (DFA)

Pada DFA, fungsi transisi berbentuk:

\[
\delta: Q \times \Sigma \rightarrow Q
\]

Untuk setiap pasangan state dan simbol input harus terdapat tepat satu state tujuan. Dengan demikian, pada setiap posisi input hanya ada satu state aktif.

Jika suatu pasangan tidak memiliki tujuan atau memiliki lebih dari satu tujuan berbeda, definisi tidak valid sebagai DFA. Aplikasi tidak menambahkan sink state otomatis.

## 3. Nondeterministic Finite Automaton (NFA) tanpa epsilon

Pada NFA tanpa epsilon, fungsi transisi berbentuk:

\[
\delta: Q \times \Sigma \rightarrow \mathcal{P}(Q)
\]

Hasil transisi adalah himpunan state. Untuk himpunan aktif `Aᵢ` dan simbol berikutnya `aᵢ₊₁`:

\[
A_{i+1} = \bigcup_{q \in A_i} \delta(q,a_{i+1})
\]

Semua kemungkinan tujuan digabungkan. Simulator tidak memilih satu cabang secara arbitrer. Jika hasilnya `∅`, maka transisi selanjutnya dari himpunan kosong tetap `∅`.

## 4. Aturan penerimaan

Setelah seluruh `n` simbol input dibaca:

\[
\text{ACCEPTED} \iff A_n \cap F \neq \varnothing
\]

Jika irisan kosong, hasilnya `REJECTED`.

Status `RUNNING` digunakan selama masih ada simbol yang belum dibaca. Mencapai final state pada prefix tidak cukup untuk menyatakan string diterima. Input di luar alfabet adalah `INPUT ERROR`, bukan `REJECTED`.

Untuk string kosong (empty word), tidak ada transisi yang dilakukan. Mesin langsung dievaluasi dari initial state. Untuk DFA/NFA tanpa epsilon-transisi:

\[
\varepsilon \text{ diterima} \iff q_0 \in F
\]

## 5. Algoritma simulasi

1. Validasi definisi dan bentuk model immutable.
2. Tokenisasi string menjadi code point.
3. Pastikan semua token anggota `Σ`.
4. Start: buat snapshot posisi `0`, state aktif `{q₀}`.
5. Forward: baca tepat satu token dan hitung state berikut.
6. Simpan snapshot baru dalam history.
7. Backward: pindahkan cursor ke snapshot sebelumnya.
8. Run All: jalankan operasi Forward yang sama sampai input habis.
9. Pada posisi `n`, tentukan ACCEPTED/REJECTED berdasarkan irisan state aktif dan `F`.

History menyimpan snapshot immutable sehingga Backward tidak perlu membalik fungsi transisi. Setelah Backward, Forward dapat menggunakan snapshot masa depan yang sudah dihitung.

## 6. Contoh trace DFA A

Definisi DFA A:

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

String uji: `01`.

| Posisi | Simbol dikonsumsi | State aktif | Status |
|---:|---|---|---|
| 0/2 | — | `{q0}` | RUNNING |
| 1/2 | `0` | `{q0}` | RUNNING |
| 2/2 | `1` | `{q1}` | ACCEPTED |

Penjelasan: dari `q0`, simbol `0` membawa mesin kembali ke `q0`; simbol `1` membawa mesin ke `q1`. Seluruh input telah dikonsumsi dan `q1 ∈ F`.

## 7. Contoh trace NFA B

Definisi NFA B:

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

Untuk string `ab`:

| Posisi | Simbol dikonsumsi | State aktif | Status |
|---:|---|---|---|
| 0/2 | — | `{s}` | RUNNING |
| 1/2 | `a` | `{s,f}` | RUNNING |
| 2/2 | `b` | `{f}` | ACCEPTED |

Untuk string `ba`:

| Posisi | Simbol dikonsumsi | State aktif | Status |
|---:|---|---|---|
| 0/2 | — | `{s}` | RUNNING |
| 1/2 | `b` | `∅` | RUNNING |
| 2/2 | `a` | `∅` | REJECTED |

Untuk string `aba`:

| Posisi | Simbol dikonsumsi | State aktif | Status |
|---:|---|---|---|
| 0/3 | — | `{s}` | RUNNING |
| 1/3 | `a` | `{s,f}` | RUNNING |
| 2/3 | `b` | `{f}` | RUNNING |
| 3/3 | `a` | `∅` | REJECTED |

## 8. Intuisi kebenaran NFA

Basis: sebelum membaca simbol apa pun, state yang dapat dicapai adalah `{q₀}`.

Langkah induksi: andaikan `Aᵢ` memuat tepat semua state yang dapat dicapai setelah prefix sepanjang `i`. Setelah membaca simbol berikutnya `a`, setiap state yang mungkin dicapai adalah tujuan dari suatu state di `Aᵢ` melalui `a`. Mengambil union seluruh `δ(q,a)` karena itu menghasilkan tepat `Aᵢ₊₁`.

Dengan demikian, setelah seluruh input dibaca, terdapat jalur penerimaan jika dan hanya jika setidaknya satu state dalam `Aₙ` merupakan anggota `F`.

## 9. Batas model

Implementasi ini tidak menghitung epsilon-closure dan tidak mendukung ε-NFA. ε-NFA berbeda dari empty word: epsilon-transition mengubah state tanpa mengonsumsi simbol dan memerlukan algoritma epsilon-closure. Fitur tersebut ditunda dari scope rilis awal.
