# 05 — Core Engine Documentation

Status Approved (with limitations) — technical readiness Ready with Limitations | baseline 9 Desember 2026; revisi dokumen v1.1 10 Desember 2026 | source v0.5.0.

## Arsitektur dan scope
Core ESM bebas DOM, renderer, jaringan, storage. Pipeline: raw definition → parseDefinition → validateMachine → immutable model → tokenizeInput → validateInput → startSimulation → operasi → getSnapshot. Tipe dipilih eksplisit. Controller nanti menjadi pemilik raw input, revision, session dan guard graph-ready. Tidak ada controller, UI, adapter, renderer, workflow deploy, regex, generator, epsilon closure, atau fitur opsional produksi.

| Modul | Input → output | Tanggung jawab | Requirement |
|---|---|---|---|
| limits.js | policy → constants, Result helpers | 256 KiB UTF-8, 100 state, nama 64, alfabet 62, 10.000 tujuan tertulis, 2.000 token, 50 diagnostik | NFR-002/011 |
| parser.js | raw string → ParsedDefinition | lexing, section, syntax, lokasi row | FR-005/011 |
| validator.js | parsed, type → MachineModel | membership, duplicate, cardinality, DFA totality | FR-002–011 |
| model.js | validated data → frozen model | private Map/Set, cached frozen targets, rank | FR-002–010 |
| tokenizer.js | raw → tokens → validated copy | code point asli, keanggotaan alfabet | FR-016/017/028 |
| simulation.js | model/tokens/revision → session/snapshot | union, status akhir, history, guard | FR-018–031 |

## Kontrak dan data
`Result<T>` = `{ok:true,value:T}` atau `{ok:false,diagnostics:Diagnostic[]}`. Diagnostic berisi code/category/message dan lokasi opsional line/column/section/tokenIndex (1-based). Cursor 0-based. Exception untuk misuse/invariant tak terduga, bukan penolakan bahasa. ParsedDefinition berupa lima array `states`, `initial`, `accepting`, `alphabet`, `transitions`; row anggota `{value,line,column,section}`, row transisi `{source,symbol,targets,line,column,section}`. Kolom menunjuk awal row nonwhitespace, bukan setiap target individual. `DIAGNOSTIC_LIMIT` adalah kode tambahan untuk ringkasan (49 detail + 1 ringkasan jika lebih dari 50). Kategori operation untuk INVALID_OPERATION. VAL-001–020 dipertahankan melalui kode pada desain; final duplikat memakai INVALID_FINAL sesuai VAL-008.

Model `type`, `states`, `alphabet`, `initial`, `accepting` readonly; `hasState(q)`, `hasSymbol(a)`, `isAccepting(q)`, `stateRank(q)`, `targets(q,a)` membaca data. Map/Set privat, array target frozen dan dapat digunakan ulang karena hanya berisi primitif. Builder `createMachineModel` diekspor antar-modul untuk validator, internal secara kontrak (bukan API aplikasi); model provenance diperiksa ketika Start, bukan security boundary terhadap kode JS berbahaya yang sengaja mengimpor builder. Model dibentuk dari Q nonempty, Σ dan F boleh kosong, q0 tepat satu anggota Q, semua triple valid, DFA tepat satu target berbeda per pasangan, NFA pasangan absen kosong. Tidak ada sink otomatis. Urutan state sesuai deklarasi. Set menghilangkan duplikat, nested Map menghindari collision composite key/prototype. Cache lookup privat adalah keputusan implementasi untuk menghindari sorting berulang.

| Public API | Semantik |
|---|---|
| parseDefinition(raw) | Result parsed, bukan model |
| validateMachine(parsed,type) | Result model immutable |
| tokenizeInput(raw) | Result array code point |
| validateInput(tokens,model) | Result frozen copy |
| getNextStates(model,active,symbol) | frozen union; invariant misuse throws |
| startSimulation(model,tokens,revision) | Result opaque handle baru, pos 0 |
| stepForward(session,revision) | Result handle yang sama, satu token |
| stepBackward(session,revision) | Result handle yang sama, cursor -1 |
| runAll(session,revision) | Result handle sama, staged commit |
| resetSimulation(sessionOrNull) | null; caller membuang referensi |
| getSnapshot(sessionOrNull) | detached frozen `{position,activeStates,status}` atau null |

Revision `{model:number,input:number}` harus berupa integer aman nonnegatif; copied on Start. WeakMap memegang session privat, WeakSet mengenali model builder. Tidak ada history public. Reset bukan penghapusan paksa handle lama; caller harus mengganti handle, dan controller menaikkan revision saat edit. Start tidak mengetahui graph readiness atau keberadaan sesi lain. Simulasi independen antar sesi.

## Grammar
Lima header exact lowercase masing-masing sekali: `#states`, `#initial`, `#accepting`, `#alphabet`, `#transitions`. Urutan bebas, satu anggota per baris. Blank lines diabaikan; trim hanya spasi/tab definisi; CRLF dinormalisasi, lone CR ilegal, satu BOM awal diizinkan. State ASCII alfanumerik/underscore 1–64, simbol satu ASCII alfanumerik. Case-sensitive, Q dan Σ boleh overlap. `q:a>r,s` dengan spasi/tab di sekitar operator. RHS tidak boleh kosong. Tidak ada komentar/escaping. F, Σ, transisi boleh kosong sesuai totalitas. `$` dan `ε` pada posisi simbol transisi ditolak. Duplicate anggota error, duplicate triple digabung setelah hitungan resource. Raw word tidak ditrim; ε literal ilegal, string kosong aktual valid. Parser memisah sintaks dan validator memeriksa semantik agar draft invalid tidak menjadi model.

## Algoritma
DFA: δ: Q×Σ→Q total, active singleton selalu. NFA: δ: Q×Σ→P(Q), A0={q0}; A(i+1)=union δ(q,a) untuk seluruh q aktif. Dengan induksi, A(i) tepat himpunan state yang dapat dicapai oleh prefix panjang i. Union ∅ tetap ∅. Posisi maju satu untuk setiap token bahkan ketika ∅. Status RUNNING selama i<n; pada i=n, ACCEPTED iff A∩F tidak kosong, selain itu REJECTED. Empty word langsung dievaluasi. Prefix yang mencapai final belum membuktikan seluruh word diterima. Simbol di luar alfabet bukan word legal sehingga INPUT_SYMBOL bukan REJECTED.

History menyimpan snapshot immutable setiap posisi. Backward cukup cursor mundur, karena δ tidak harus invertible. Forward memakai cache setelah backward. Run All menggunakan helper advance yang sama pada salinan history dangkal (snapshot immutable) dan cursor staged, commit sekali. Snapshot getter menyalin array dan object. Model/token/revision tidak berubah selama sesi.

## Penggunaan
Contoh lengkap `npm run demo` menjalankan source produksi. Contoh import dari root project melalui `node --input-type=module`:

```js
import {parseDefinition} from './src/core/parser.js';
import {validateMachine} from './src/core/validator.js';
import {tokenizeInput,validateInput} from './src/core/tokenizer.js';
import {startSimulation,stepForward,getSnapshot,resetSimulation} from './src/core/simulation.js';
const unwrap = r => { if (!r.ok) throw Error(JSON.stringify(r.diagnostics)); return r.value; };
const raw = '#states\nq\n#initial\nq\n#accepting\nq\n#alphabet\na\n#transitions\nq:a>q';
const model = unwrap(validateMachine(unwrap(parseDefinition(raw)), 'DFA'));
const tokens = unwrap(validateInput(unwrap(tokenizeInput('a')), model));
const revision = {model:1,input:1};
let session = unwrap(startSimulation(model,tokens,revision));
unwrap(stepForward(session,revision));
console.log(getSnapshot(session));
session = resetSimulation(session);
```

## Kompleksitas
B = panjang definisi, T = distinct triples, W = written destinations, Q = state, Σ = alphabet, A = active, D = tujuan yang dikunjungi, n = token. Parser O(B+W), validator O(B+W+QΣ) untuk DFA (expected Map/Set lookup); cache sort total hingga O(T log Q), memori model O(Q+Σ+T). Tokenisasi/validasi O(n). Target cached O(1) expected, DFA step O(1), NFA step O(A+D+A_next log A_next). Backward O(1), getter O(A), Run All jumlah step tersisa + O(history length) staging. History O(nQ) worst-case. Tidak ada enumerasi jalur dalam production. Oracle test melakukan enumerasi pada kasus kecil saja.

## Keamanan dan keterbatasan
Tidak ada eval, Function constructor, HTML, request eksternal, input-as-code atau key objek dari nama user. Nested Map aman terhadap nama __proto__/constructor. Batas input sebelum kerja mahal; duplikasi tujuan ikut limit. Tidak ada truncation silent. Snapshot/handle frozen. Staged Run All. Diagnostic saat ini bahasa Inggris, UI dapat memetakan kode tanpa mengganti semantik. Lokasi row tersedia, bukan span karakter setiap tujuan. Input parsed dianggap kontrak parser, bukan JSON arbitrer dari jaringan. Browser, rendering, XSS UI, dependency audit dan lockfile belum diverifikasi. Benchmark Node bukan acceptance browser. Tidak ada perubahan baseline; helper Result, cache target, revision integer guard, test bridge dan integration file adalah keputusan implementasi tambahan yang telah direview pengguna; keterbatasan verifikasi tetap berlaku.

## Catatan persetujuan final — 9 Desember 2026
Pengguna secara eksplisit menyetujui hasil review Tahap 05 sebagai baseline implementasi core, dengan keterbatasan verifikasi tetap berlaku (pesan persetujuan pada 23.16 WIB, Asia/Jakarta). Status administratif **Approved (with limitations)**; kesiapan teknis **Ready with Limitations**. Source v0.5.0 dipertahankan. SRS v1.1 Approved, System Design v1.1 Approved (with limitations), ADR-001–019, register ID, grammar, model, algoritma, public contracts dan scope tidak diubah. Persetujuan ini tidak mengubah status Tahap 04 dan bukan persetujuan atas aplikasi lengkap. Tahap 06 belum dimulai; mulai hanya atas instruksi eksplisit pengguna. Tidak ada Change Request atau koreksi substantif pada kode saat finalisasi.

## Verifikasi finalisasi — 9 Desember 2026
- Seluruh 30 file source/test/config/desain yang dilindungi identik byte-for-byte dengan ZIP yang direview. Enam modul core, seluruh test bodies, `package.json`, `vitest.config.js`, `.nvmrc`, `.gitignore` dipertahankan. Manifest SHA-256: `docs/evidence/final-baseline-sha256.txt` (path relatif root project). Sepuluh dokumen baseline/design di dalam ZIP juga identik dengan sumber Project yang tersedia.
- Syntax check semua JS core/test/config dan parse manifest: Passed (`final-static-check.log`). Regression `npm run test:native`: 86 Passed, 0 Failed, 0 Skipped, 0 Cancelled; oracle 17 mesin, 1.007 word, 5.393 prefix cocok (`final-native-tests.log`). `npm run demo`: Passed (`final-demo.log`). Benchmark sebelumnya dipertahankan sebagai bukti historis, tidak diulang saat finalisasi.
- `npm view` untuk keempat dependency: Blocked (`EAI_AGAIN`); lock-only offline: Blocked (`ENOTCACHED`); `npm test`: Blocked (`vitest: not found`, exit 127); 86 test bodies Vitest Not Executed. Bukti: `final-dependency-check.log`. `npm ci`, license/security audit dan browser QA Not Executed. Percobaan akses metadata registry melalui web juga tidak berhasil; tidak digunakan untuk mengunci versi.
- Konfigurasi paket difinalisasi sebagai baseline yang dapat digunakan tanpa dependency eksternal untuk test native; konfigurasi rilis eksternal belum final. Entri `*` tetap placeholder yang **tidak boleh digunakan untuk instalasi rilis**. Pin versi eksak yang kompatibel, audit, buat lockfile nyata, dan jalankan Vitest serta clean install di lingkungan dengan akses registry. Jangan mengklaim instalasi atau compatibility pass.
- Tidak ada file frontend, controller, graph adapter/renderer, maupun workflow deployment yang ditambahkan. Pengujian AC/TC aplikasi penuh tetap Not Executed pada finalisasi ini. Hasil native bukan status lulus acceptance aplikasi.
- ZIP hasil finalisasi diverifikasi setelah pengemasan melalui uji CRC, kesamaan hash, ekstraksi bersih dan regression. Bukti eksternal: `archive-audit.log` (di luar ZIP agar tidak menimbulkan referensi hash sirkular).


## Rekonsiliasi Tahap 04 v1.2 — 10 Desember 2026
Core tidak berubah: seluruh enam file dan 30 file terlindungi hash cocok. Tahap 04 Approved (with limitations), UDR-001–022 tetap. Snapshot/diagnostic contract cocok dengan storyboard dan microcopy tanpa memindahkan algoritma ke UI. Tambahan 13 tests nonproduksi (99 native Passed); 12 checks storyboard core dan 1 negatif markup. Tidak ada status READY/INPUT ERROR baru di core; keduanya derived controller/view. Current test evidence: `docs/evidence/rev04-native-tests.log`. Benchmark baru: `node tests/performance/stage04-core-benchmark.js`, Node-only. Full UI/graph/browser QA pending. Untuk detail sumber dan QA lihat 05-Core-Test-Report-and-Audit.md; untuk visual dan controller lihat 05-Project-Handover.md.
