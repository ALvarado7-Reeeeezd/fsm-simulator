# Arsitektur Sistem FSM Simulator

## 1. Gambaran umum

FSM Simulator merupakan aplikasi web statis sisi-klien. Browser menjalankan HTML, CSS, dan JavaScript ES Modules. Vite digunakan untuk development server dan production build; Cytoscape.js digunakan khusus untuk visualisasi graf. Tidak ada backend aplikasi, akun, autentikasi, atau database pengguna.

## 2. Lapisan arsitektur

```text
Browser
  ├── UI Layer
  │    ├── index.html
  │    ├── src/ui/view.js
  │    └── src/ui/styles.css
  │
  ├── Application Layer
  │    ├── src/app/controller.js
  │    └── src/app/selectors.js
  │
  ├── Core FSM Layer
  │    ├── parser.js
  │    ├── validator.js
  │    ├── model.js
  │    ├── tokenizer.js
  │    ├── simulation.js
  │    └── limits.js
  │
  └── Graph Layer
       ├── src/graph/adapter.js
       └── src/graph/renderer.js (Cytoscape.js)
```

## 3. Tanggung jawab modul

| Modul | Tanggung jawab |
|---|---|
| `core/limits.js` | Batas sumber daya, helper Result, dan pengumpulan diagnostik |
| `core/parser.js` | Parsing teks mentah menjadi lima section terstruktur |
| `core/validator.js` | Validasi tipe, keanggotaan, referensi, dan totalitas DFA |
| `core/model.js` | Membentuk model tervalidasi dengan koleksi privat dan akses read-only |
| `core/tokenizer.js` | Tokenisasi code point dan validasi alfabet input |
| `core/simulation.js` | Transisi DFA/NFA, session, history, snapshot, dan status |
| `app/controller.js` | Memiliki state aplikasi, revision, event, guard, dan integrasi graph port |
| `app/selectors.js` | Menurunkan control state dan ViewState dari state aplikasi/snapshot |
| `graph/adapter.js` | Memproyeksikan model menjadi GraphData yang independen dari renderer |
| `graph/renderer.js` | Lifecycle Cytoscape, layout, notasi, highlight, resize, zoom, fit, dan cleanup |
| `ui/view.js` | Mengikat event DOM dan merender ViewState tanpa menghitung transisi |
| `main.js` | Bootstrap aplikasi dan menghubungkan controller, view, serta graph port |

## 4. Alur data utama

```text
Raw Definition
   ↓
parseDefinition()
   ↓
validateMachine(type)
   ↓
Immutable MachineModel
   ├── buildGraphData() → Cytoscape Renderer
   └── tokenizeInput() → validateInput()
                           ↓
                     startSimulation()
                           ↓
              Forward / Backward / Run All
                           ↓
                    Immutable Snapshot
                           ↓
               Controller → Selectors → View
```

Parser dan validator berada di Core. Core tidak bergantung pada DOM atau Cytoscape. Controller mengelola revisi model/input agar sesi lama tidak digunakan setelah edit. Renderer menerima proyeksi graph data dan tidak menjadi sumber kebenaran matematika.

## 5. Model dan ownership

- Model dibentuk hanya setelah parser dan validator berhasil.
- Koleksi internal model disimpan privat; UI membaca accessor.
- Session disimpan secara privat oleh simulation engine.
- Snapshot yang diekspos bersifat immutable dan terpisah dari history internal.
- Controller memegang raw definition, raw input, revision, model, validated tokens, session, graph status, dan diagnostics.
- Selector menurunkan status kontrol dari satu state aplikasi dan snapshot, bukan menyimpan salinan status simulasi.

## 6. Graph adapter dan renderer

Adapter membuat node state berdasarkan urutan deklarasi, node bantu untuk initial anchor, dan edge transisi. Simbol yang menghubungkan pasangan source-target yang sama dapat dikelompokkan dalam satu label visual. Node bantu panah awal bukan anggota `Q`.

Renderer menggunakan Cytoscape.js. Final state menggunakan border ganda; state aktif menggunakan highlight yang berbeda. Active-state update hanya memengaruhi visualisasi dan tidak mengubah perhitungan FSM.

## 7. Siklus kegagalan graf

Status graf dipisahkan dari status matematika. Jika renderer gagal, model dan snapshot yang telah dikomit tetap dimiliki aplikasi; kontrol simulasi menunggu graph READY. Retry menggunakan model/revision yang aktif. Perubahan definisi membatalkan model dan graph lama; perubahan string membatalkan session tetapi mempertahankan graph valid.

## 8. Keamanan dan batas sumber daya

- Input pengguna diperlakukan sebagai teks/data, bukan kode.
- UI membuat elemen DOM dan mengisi `textContent`; tidak ada evaluasi input sebagai JavaScript.
- ID elemen graf dibuat dari urutan internal, bukan langsung dari nama pengguna.
- Core menerapkan batas ukuran definisi, jumlah state, alfabet, tujuan transisi, token, dan diagnostik.
- Tidak ada data pengguna yang dikirim ke backend aplikasi karena backend aplikasi tidak disediakan.

Static audit dan smoke test bukan sertifikasi keamanan menyeluruh. Lihat laporan QA dan known limitations.
