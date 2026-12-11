# 05 — Core Engine Master

Revisi dokumen v1.1 — 10 Desember 2026. Source v0.5.0 tetap **Approved (with limitations)** berdasarkan persetujuan 9 Desember. Technical readiness Ready with Limitations. Revisi evidence/documentation siap review; 99 native tests Passed, Vitest Blocked. Tahap 04 v1.2 Approved (with limitations); no frontend/graph production.

# Tahap 05 — Revision Log v1.1 (10 Desember 2026)

Implementation baseline v0.5.0 remains Approved (with limitations), user approval 9 Dec 23.16 WIB. Revisi dokumentasi/evidence ini atas instruksi rekonsiliasi sumber Tahap 04; review revisi terbuka. Tidak mengubah source production. Technical readiness Ready with Limitations.

- Verified Stage 04 v1.2 approval and package, 69 files unchanged; standalone Master identical. 23 directly available prior source hashes + PDF matched. Two original Stage 03 technical docs still missing here (summary via Stage 04 available). Closed BLK-05-007; BLK-05-008 partial.
- Preserved 30/30 protected hashes, 6 modules, 86 prior tests and package config. Added 13 test cases in `tests/integration/stage04.test.js` and separate Node benchmark in `tests/performance/stage04-core-benchmark.js`. No new production feature or CR.
- Regression 99/99, independent oracle 5,393 prefix matches. New tests validate 12 core portions of 14 storyboard scenarios; one negative img markup. Not visual/graph/controller acceptance. Benchmark with approved dataset dimensions and 5+30 protocol; topology chosen for dimensions; Node-only, no full PERF-001 claim. Old benchmark kept.
- Reconciled all 48 FR/NFR rows with UI component, screen and event; preserved all AC/TC IDs and Not Executed acceptance status. QA group crosswalk added from Stage 04 excerpts, exact original canonical subcase mapping unresolved.
- Updated documentation, handover, README and Master. Full UI/UX design package included as static docs/assets, not production. Dependency retest still blocked (EAI_AGAIN, ENOTCACHED, vitest missing); no pins/lock fabricated. No frontend/renderer/controller/deployment.
- New decisions: revision version v1.1 for documentation only; include approved Stage 04 sources intact; extra test/benchmark harness separate, no package changes; prior source approval maintained, new evidence review open. Historical reports dated 9 Dec retained for audit. No new approval claim.

Revised package filename: `fsm-simulator-stage-05-v1.1.zip`; original `fsm-simulator-stage-05.zip` retained separately. All 69 design-package files copied unchanged.


---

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


---

# 05 — Core Test Report and Audit

**Baseline Approved (with limitations), 9 Desember 2026; revisi dokumentasi v1.1, 10 Desember 2026 (review revisi terbuka).** Technical readiness: Ready with Limitations.

## Source recovery (historis 9 Desember 2026; lihat rekonsiliasi terbaru di bawah)
Sumber primer PDF halaman 1 dan Project Instructions, SRS v1.1, RTM, checklist, audit dan handover Tahap 01, dokumen Tahap 02, serta delapan dokumen Tahap 03 tersedia. Daftar file yang tersedia dan dibaca untuk review (sebagian melalui ekstrak konteks, kontrak/grammar dibaca lebih lanjut dari file lokal):
- 01-Master-Requirements-Checklist.md
- 01-Project-Handover.md
- 01-Requirement-Audit.md
- 01-Requirements-Traceability-Matrix.md
- 01-SRS.md
- 02-FSM-Input-Format-Analysis.md
- 02-Feature-Adoption-and-Decision-Register.md
- 02-Project-Handover.md
- 02-Reference-Analysis-Audit.md
- 02-Reference-Application-Analysis.md
- 02-Reference-Feature-Inventory.md
- 02-Reference-Test-Report.md
- 02-Requirement-Coverage-and-Gap-Analysis.md
- 02-Simulation-Behavior-Analysis.md
- 02-UI-UX-Benchmarking.md
- 03-FSM-Algorithms-and-Simulation-Engine.md
- 03-FSM-Data-Model-and-Input-Grammar.md
- 03-Graph-Visualization-and-UI-Integration.md
- 03-Implementation-Roadmap-and-Design-Audit.md
- 03-Project-Handover.md
- 03-Project-Structure-and-Module-Contracts.md
- 03-Requirements-to-Design-Traceability-Matrix.md
- 03-System-Design-and-Architecture.md

Tidak ditemukan `03-Technology-Stack-and-ADR.md`, `03-Testing-Security-and-Performance-Architecture.md`, `04-Project-Handover.md`, `04-UI-UX-Design-Master.md` melalui pencarian judul Project/Library maupun direktori lokal. Status persetujuan 04 tidak dapat diverifikasi. Gunakan kontrak Tahap 03 yang tersedia dan baseline teknis prompt, bukan asumsi visual. Tidak mengakses seluruh chat terdahulu. Tidak ada CR substantif diberlakukan.

## Environment dan actual commands (historis 9 Desember 2026)
Linux x86_64; Node v22.16.0; npm 10.9.2. Registry npm EAI_AGAIN untuk vitest, vite, cytoscape dan @playwright/test; offline lock-only ENOTCACHED. Tidak ada package-lock.json atau node_modules. Entri wildcard dependency bersifat sementara, belum diverifikasi kompatibilitas/lisensi. Stack tetap Vitest; fallback Node bukan perubahan permanen.

| Command | Actual |
|---|---|
| node -v; npm -v; uname -srm | berhasil |
| npm view <package> version --fetch-retries=0 --fetch-timeout=3000 | EAI_AGAIN |
| npm install --package-lock-only --offline --ignore-scripts | ENOTCACHED |
| node --check src/core/*.js (per file) | syntax check berhasil |
| npm test | Blocked: vitest: not found |
| npm run test:native | 86 pass, 0 fail, 0 skip |
| npm run demo | trace aktual sesuai fixture |
| npm run benchmark | selesai, 3 dataset |

Native runner: 5 test files (4 unit + 1 integration/property), 0 suites formal menurut TAP karena test top-level; 86 cases. Vitest: 5 files, 86 test bodies tersedia, 0 executed, seluruh 86 belum diverifikasi melalui Vitest; bukan 86 kegagalan algoritma. Log di evidence/. Semua test mengimpor production modules.

## Oracle dan invariant
PROP-CORE-001: 17 machines (A/B/A+/B+/B union + 12 generated seed 12345), 1007 words (635 fixture words panjang 0–6 + 372 generated words panjang 0–4), 5393 prefix snapshot comparisons, semuanya cocok terhadap explicit path enumeration independen. Setiap comparison memeriksa posisi, active order/set dan status; assertion tambahan subset, uniqueness, DFA singleton, forward/backward round trip dan runAll equivalence. Ini bukan 5393 test case terpisah. Guard revision, immutable old snapshot, isolation, reset, empty word/active set diuji di unit. Counterexample tidak ditemukan pada ruang uji ini.

## Actual demo
```

> fsm-simulator@0.5.0 demo
> node tests/demo.js

DFA 01 {"position":0,"activeStates":["q0"],"status":"RUNNING"}
{"position":1,"activeStates":["q0"],"status":"RUNNING"}
{"position":2,"activeStates":["q1"],"status":"ACCEPTED"}
NFA ab {"position":0,"activeStates":["s"],"status":"RUNNING"}
{"position":1,"activeStates":["s","f"],"status":"RUNNING"}
{"position":2,"activeStates":["f"],"status":"ACCEPTED"}
NFA ba {"position":0,"activeStates":["s"],"status":"RUNNING"}
{"position":1,"activeStates":[],"status":"RUNNING"}
{"position":2,"activeStates":[],"status":"REJECTED"}
```

## Benchmark PERF-CORE-001 (historis; digantikan sebagai karakterisasi terbaru oleh PERF-CORE-002)
Node performance.now; end-to-end parse/validate/Start/Run All; satu warm-up tiap dataset, median (upper middle pada jumlah genap) dan nearest-rank p95. Saat pengujian historis ini target browser belum tersedia; target yang dikutip dari Tahap 04 kini tercatat pada PERF-CORE-002. Karakterisasi saja. 5 sampel stress terlalu sedikit untuk estimasi p95 robust.
```

> fsm-simulator@0.5.0 benchmark
> node tests/benchmark.js

{"name":"small","states":2,"triples":4,"tokens":100,"reps":30,"medianMs":0.24711500000000086,"p95Ms":1.518385000000002}
{"name":"medium","states":20,"triples":400,"tokens":500,"reps":20,"medianMs":7.708391000000006,"p95Ms":11.339765999999997}
{"name":"near-limit","states":100,"triples":10000,"tokens":2000,"reps":5,"medianMs":536.024298,"p95Ms":541.775283}
```
Stress NFA padat 100 states, 10.000 triples, 2.000 token membutuhkan sekitar 0,54 s. Risiko blocking main thread; evaluasi browser sebelum integrasi diterima, pertimbangkan optimasi/chunking lewat review desain jika diperlukan. Tidak ada pengukuran heap, CPU load terkontrol, browser/graph.

## Bug/regression dan audit
83 test native pertama lulus; review defensif menambahkan provenance model pada Start, cache target immutable untuk mengurangi sorting berulang, dan tiga test tambahan. 86 test lulus setelah perubahan; tidak ada test failure produksi yang diamati, sehingga tidak membuat BUG-CORE palsu. Bukan bukti bebas bug. Review: parser/validator terpisah; core bebas DOM/graph/network; nested Map/Set, no eval, no unsafe HTML; batas dan input negatif diuji; snapshot frozen/opaque, copied revision/token, staged Run All. Model builder internal melalui convention ES module, bukan sandbox untuk arbitrary JS. Parser locations row-level; diagnostics belum localized. Validasi kontrak ParsedDefinition mengasumsikan output parser, bukan arbitrary object. Dependency audit, browser XSS, full QA dan clean npm install belum dapat dilakukan. Core integration menggunakan pipeline nyata, namun skenario controller dan graph belum tersedia. Test IDs teknis di bawah adalah kelompok pengujian, bukan pengganti TC baseline.

## Requirements-to-implementation traceability
| Requirement | Design component | Source | Function | AC/TC | Technical test ID | Implementation status | Test status | Evidence | Remaining work | Full application AC/TC status | UI v1.2 component / screen | Event (design) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| FR-001 | — | — | — | AC-001/TC-001 | — | Pending Frontend | Not Executed | — | later stage | Not Executed | UI-003 / S01 | EDIT_DEFINITION |
| FR-002 | validator.js / model.js | validator.js / model.js | validateMachine | AC-002/TC-002 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-003/UI-021 / S02 | CREATE |
| FR-003 | validator.js / model.js | validator.js / model.js | validateMachine | AC-003/TC-003 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-002/UI-010 / S02 | CHANGE_TYPE/CREATE |
| FR-004 | validator.js / model.js | validator.js / model.js | validateMachine | AC-004/TC-004 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-002/UI-010 / S03 | CHANGE_TYPE/CREATE |
| FR-005 | parser.js | parser.js | parseDefinition | AC-005/TC-005 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-003/UI-010 / S06 | CREATE |
| FR-006 | validator.js / model.js | validator.js / model.js | validateMachine | AC-006/TC-006 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-011 / S06 | CREATE |
| FR-007 | validator.js / model.js | validator.js / model.js | validateMachine | AC-007/TC-007 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-011 / S06 | CREATE |
| FR-008 | validator.js / model.js | validator.js / model.js | validateMachine | AC-008/TC-008 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-011 / S06 | CREATE |
| FR-009 | validator.js / model.js | validator.js / model.js | validateMachine | AC-009/TC-009 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-002/UI-011 / S06 | CREATE |
| FR-010 | validator.js / model.js | validator.js / model.js | validateMachine | AC-010/TC-010 | UT-CORE-001/002 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | baseline integrated acceptance | Not Executed | UI-002/UI-021 / S03 | CREATE |
| FR-011 | parser.js / validator.js | parser.js / validator.js | Result diagnostics | AC-011/TC-011 | UT-CORE-001/002 | Partially Implemented | Passed (native core) | rev04-native-tests.log | UI diagnostics / E2E | Not Executed | UI-010/UI-011 / S06 | CREATE |
| FR-012 | graph (future) | graph (future) | — | AC-012/TC-012 | — | Pending Graph Integration | Not Executed | — | renderer / visual QA | Not Executed | UI-012/UI-015 / S02 | CREATE |
| FR-013 | graph (future) | graph (future) | — | AC-013/TC-013 | — | Pending Graph Integration | Not Executed | — | renderer / visual QA | Not Executed | UI-012/UI-015 / S02/S11 | CREATE |
| FR-014 | graph (future) | graph (future) | — | AC-014/TC-014 | — | Pending Graph Integration | Not Executed | — | renderer / visual QA | Not Executed | UI-012/UI-015/UI-021 / S02/S03 | CREATE |
| FR-015 | graph (future) | graph (future) | — | AC-015/TC-015 | — | Pending Graph Integration | Not Executed | — | renderer / visual QA | Not Executed | UI-012/UI-013/UI-021 / S02 | renderer visual |
| FR-016 | tokenizer.js | tokenizer.js | tokenizeInput / validateInput | AC-016/TC-016 | UT-CORE-003 | Partially Implemented | Passed (native core) | rev04-native-tests.log | input UI / E2E | Not Executed | UI-009 / S02 | EDIT_STRING |
| FR-017 | tokenizer.js | tokenizer.js | tokenizeInput / validateInput | AC-017/TC-017 | UT-CORE-003 | Partially Implemented | Passed (native core) | rev04-native-tests.log | input UI / E2E | Not Executed | UI-009/UI-020 / S07 | EDIT_STRING |
| FR-018 | simulation.js | simulation.js | startSimulation | AC-018/TC-018 | UT-CORE-004 / PROP-CORE-001 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-008/UI-017/UI-018 / S12/S11 | START |
| FR-019 | simulation.js | simulation.js | stepForward | AC-019/TC-019 | UT-CORE-004 / PROP-CORE-001 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-008/UI-015/UI-017 / S10 | FORWARD |
| FR-020 | simulation.js | simulation.js | getNextStates / stepForward | AC-020/TC-020 | UT-CORE-004 / PROP-CORE-001 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-008/UI-015/UI-018 / S03 | FORWARD |
| FR-021 | simulation.js | simulation.js | stepBackward | AC-021/TC-021 | UT-CORE-004 / PROP-CORE-001 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-008/UI-017/UI-018 / S03/S04 | BACKWARD |
| FR-022 | simulation.js | simulation.js | resetSimulation | AC-022/TC-022 | UT-CORE-004 / PROP-CORE-001 | Partially Implemented | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-008/UI-016 / S02 | RESET |
| FR-023 | simulation.js | simulation.js | runAll | AC-023/TC-023 | UT-CORE-004 / PROP-CORE-001 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-008/UI-016/UI-017 / S04 | RUN_ALL |
| FR-024 | graph (future) | graph (future) | — | AC-024/TC-024 | — | Pending Graph Integration | Not Executed | — | renderer / visual QA | Not Executed | UI-015/UI-018 / S03/S09 | FORWARD/BACKWARD |
| FR-025 | simulation.js | simulation.js | getSnapshot | AC-025/TC-025 | UT-CORE-004 / PROP-CORE-001 | Partially Implemented | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-017 / S03/S10 | FORWARD/BACKWARD |
| FR-026 | simulation.js | simulation.js | statusAt | AC-026/TC-026 | UT-CORE-004 / PROP-CORE-001 | Partially Implemented | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-016 / S04 | RUN_ALL/FORWARD/START |
| FR-027 | simulation.js | simulation.js | statusAt | AC-027/TC-027 | UT-CORE-004 / PROP-CORE-001 | Partially Implemented | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-016 / S05/S14 | RUN_ALL/FORWARD/START |
| FR-028 | simulation.js | simulation.js | startSimulation | AC-028/TC-028 | UT-CORE-004 / PROP-CORE-001 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-009/UI-017/UI-016 / S11 | START |
| FR-029 | simulation.js | simulation.js | getNextStates | AC-029/TC-029 | UT-CORE-004 / PROP-CORE-001 | Implemented at Core Layer | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-015/UI-018/UI-016 / S09/S14 | FORWARD |
| FR-030 | simulation.js | simulation.js | revision guard | AC-030/TC-030 | UT-CORE-004 / PROP-CORE-001 | Partially Implemented | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-003/UI-002/UI-009/UI-019 / S13 | EDIT_DEFINITION/CHANGE_TYPE/EDIT_STRING |
| FR-031 | simulation.js | simulation.js | operation guards | AC-031/TC-031 | UT-CORE-004 / PROP-CORE-001 | Partially Implemented | Passed (native core) | rev04-native-tests.log | controller / selectors / E2E | Not Executed | UI-008/UI-020 / S01–S14 | all guarded |
| FR-032 | — | — | — | AC-032/TC-032 | — | Deferred | Not Executed (deferred) | — | optional approval / release scope | Not Executed | — / — | — |
| FR-033 | — | — | — | AC-033/TC-033 | — | Deferred | Not Executed (deferred) | — | optional approval / release scope | Not Executed | — / — | — |
| FR-034 | parser.js | parser.js | epsilon scope guard | AC-034/TC-034 | UT-CORE-001 | Deferred | Passed (epsilon rejection only) | rev04-native-tests.log | optional approval / release scope | Not Executed | — / — | — |
| NFR-001 | — | — | — | AC-035/TC-035 | — | Pending Frontend | Not Executed | — | later stage | Not Executed | UI-004/UI-021 / S01–S14 | — |
| NFR-002 | limits.js / simulation.js / core | limits.js / simulation.js / core | limits / invariants / modularity | AC-036/TC-036 | PERF-CORE-001 / PROP-CORE-001 / UT-CORE | Partially Implemented | Characterized / partial | rev04-benchmark.log (Node only) | full QA / browser / review | Not Executed | UI-003/UI-017 / S03 | — |
| NFR-003 | limits.js / simulation.js / core | limits.js / simulation.js / core | limits / invariants / modularity | AC-037/TC-037 | PERF-CORE-001 / PROP-CORE-001 / UT-CORE | Partially Implemented | Passed (native core subset) | rev04-native-tests.log | full QA / browser / review | Not Executed | UI-020/UI-008 / S08 | RETRY_GRAPH |
| NFR-004 | limits.js / simulation.js / core | limits.js / simulation.js / core | limits / invariants / modularity | AC-038/TC-038 | PERF-CORE-001 / PROP-CORE-001 / UT-CORE | Partially Implemented | Passed (native core subset) | rev04-native-tests.log | full QA / browser / review | Not Executed | UI-015/UI-016/UI-018 / S03/S04/S09 | — |
| NFR-005 | limits.js / simulation.js / core | limits.js / simulation.js / core | limits / invariants / modularity | AC-039/TC-039 | PERF-CORE-001 / PROP-CORE-001 / UT-CORE | Partially Implemented | Passed (native core subset) | rev04-native-tests.log | full QA / browser / review | Not Executed | — / — | — |
| NFR-006 | limits.js / simulation.js / core | limits.js / simulation.js / core | limits / invariants / modularity | AC-040/TC-040 | PERF-CORE-001 / PROP-CORE-001 / UT-CORE | Partially Implemented | Passed (native core subset) | rev04-native-tests.log | full QA / browser / review | Not Executed | — / — | — |
| NFR-007 | — | — | — | AC-041/TC-041 | — | Pending Frontend | Not Executed | — | later stage | Not Executed | UI-001–021 / S03 360/768/1280 | — |
| NFR-008 | — | — | — | AC-042/TC-042 | — | Pending Frontend | Not Executed | — | later stage | Not Executed | UI-001–021 / S03 | — |
| NFR-009 | — | — | — | AC-043/TC-043 | — | Not Applicable to Stage 05 | Not Executed | — | later stage | Not Executed | — / — | — |
| NFR-010 | — | — | — | AC-044/TC-044 | — | Not Applicable to Stage 05 | Not Executed | — | later stage | Not Executed | — / — | — |
| NFR-011 | limits.js / simulation.js / core | limits.js / simulation.js / core | limits / invariants / modularity | AC-045/TC-045 | PERF-CORE-001 / PROP-CORE-001 / UT-CORE | Partially Implemented | Passed (native core subset) | rev04-native-tests.log | full QA / browser / review | Not Executed | UI-003/UI-011/UI-021 / S06 | CREATE |
| NFR-012 | — | — | — | AC-046/TC-046 | — | Not Applicable to Stage 05 | Not Executed | — | later stage | Not Executed | — / — | — |
| NFR-013 | — | — | — | AC-047/TC-047 | — | Not Applicable to Stage 05 | Not Executed | — | later stage | Not Executed | UI-004/UI-021 / S01 | — |
| NFR-014 | — | — | — | AC-048/TC-048 | — | Not Applicable to Stage 05 | Not Executed | — | later stage | Not Executed | — / — | — |

UT-CORE-001 parser.test.js; UT-CORE-002 validator.test.js; UT-CORE-003 tokenizer.test.js; UT-CORE-004 simulation.test.js; PROP-CORE-001/IT-CORE-001 core.test.js. Baseline 48 FR/NFR rows preserved; no original ID or checklist modified. Source SR-001–020 remain mapped by original RTM. No claim full AC acceptance.

## Definition of Done
Core six files, configurations (except blocked lockfile), automated tests, oracle, source docs and handover available. Native runtime verified, full Vitest/clean install blocked. Final archive integrity and clean extracted native execution checked separately in archive-audit.log (outside archive). UI approval unavailable pada 9 Desember; kini terverifikasi melalui Tahap 04 v1.2. Stage 05 Approved (with limitations) atas persetujuan pengguna; technical readiness Ready with Limitations. Stage 06 not started.

## Catatan persetujuan final — 9 Desember 2026
Pengguna secara eksplisit menyetujui hasil review Tahap 05 sebagai baseline implementasi core, dengan keterbatasan verifikasi tetap berlaku (pesan persetujuan pada 23.16 WIB, Asia/Jakarta). Status administratif **Approved (with limitations)**; kesiapan teknis **Ready with Limitations**. Source v0.5.0 dipertahankan. SRS v1.1 Approved, System Design v1.1 Approved (with limitations), ADR-001–019, register ID, grammar, model, algoritma, public contracts dan scope tidak diubah. Persetujuan ini tidak mengubah status Tahap 04 dan bukan persetujuan atas aplikasi lengkap. Tahap 06 belum dimulai; mulai hanya atas instruksi eksplisit pengguna. Tidak ada Change Request atau koreksi substantif pada kode saat finalisasi.

## Verifikasi finalisasi — 9 Desember 2026
- Seluruh 30 file source/test/config/desain yang dilindungi identik byte-for-byte dengan ZIP yang direview. Enam modul core, seluruh test bodies, `package.json`, `vitest.config.js`, `.nvmrc`, `.gitignore` dipertahankan. Manifest SHA-256: `docs/evidence/final-baseline-sha256.txt` (path relatif root project). Sepuluh dokumen baseline/design di dalam ZIP juga identik dengan sumber Project yang tersedia.
- Syntax check semua JS core/test/config dan parse manifest: Passed (`final-static-check.log`). Regression `npm run test:native`: 86 Passed, 0 Failed, 0 Skipped, 0 Cancelled; oracle 17 mesin, 1.007 word, 5.393 prefix cocok (`final-native-tests.log`). `npm run demo`: Passed (`final-demo.log`). Benchmark sebelumnya dipertahankan sebagai bukti historis, tidak diulang saat finalisasi.
- `npm view` untuk keempat dependency: Blocked (`EAI_AGAIN`); lock-only offline: Blocked (`ENOTCACHED`); `npm test`: Blocked (`vitest: not found`, exit 127); 86 test bodies Vitest Not Executed. Bukti: `final-dependency-check.log`. `npm ci`, license/security audit dan browser QA Not Executed. Percobaan akses metadata registry melalui web juga tidak berhasil; tidak digunakan untuk mengunci versi.
- Konfigurasi paket difinalisasi sebagai baseline yang dapat digunakan tanpa dependency eksternal untuk test native; konfigurasi rilis eksternal belum final. Entri `*` tetap placeholder yang **tidak boleh digunakan untuk instalasi rilis**. Pin versi eksak yang kompatibel, audit, buat lockfile nyata, dan jalankan Vitest serta clean install di lingkungan dengan akses registry. Jangan mengklaim instalasi atau compatibility pass.
- Tidak ada file frontend, controller, graph adapter/renderer, maupun workflow deployment yang ditambahkan. Pengujian AC/TC aplikasi penuh tetap Not Executed pada finalisasi ini. Hasil native bukan status lulus acceptance aplikasi.
- ZIP hasil finalisasi diverifikasi setelah pengemasan melalui uji CRC, kesamaan hash, ekstraksi bersih dan regression. Bukti eksternal: `archive-audit.log` (di luar ZIP agar tidak menimbulkan referensi hash sirkular).

**Interpretasi traceability final:** kolom Test status merupakan bukti teknis core (untuk NFR-002 benchmark hanya karakterisasi); kolom Full application AC/TC status mencatat bahwa pengujian acceptance aplikasi utuh belum dilakukan. FR-034 tetap Won't; Passed hanya untuk guard penolakan epsilon. FR-032/033 tetap Could dan deferred. Tidak ada penggantian atau renumbering AC/TC.

## Rekonsiliasi sumber — 10 Desember 2026 (revisi dokumentasi Tahap 05 v1.1)

Tahap 04 **v1.2 Approved (with limitations)** terverifikasi dari Master §Final approval v1.2 dan Revision Log di ZIP. UDR-001–022 tetap Approved; seluruh keputusan UI/UX v1.1 dipertahankan. File Master yang diunggah terpisah identik byte-for-byte dengan Master dalam ZIP. Seluruh 69 file paket Tahap 04 telah diperiksa CRC dan kesamaan bytes setelah penyalinan. Dokumen/aset desain disimpan tanpa edit di `docs/design/stage04/` (spesifikasi dan storyboard statis, bukan source aplikasi). Pernyataan “05–10 Pending” dalam dokumen Tahap 04 adalah status historis pada penutup tahap desain, bukan status pelaksanaan core saat ini.

Inventaris Tahap 04 menyatakan 25/25 dokumen Tahap 01–03 tersedia dan ditinjau **di Tahap 04**. Pada revisi Tahap 05 ini, 23/25 dokumen asli dapat diperiksa langsung; seluruh 23 hash cocok dengan inventaris sumber Tahap 04. Hash PDF juga cocok. Dua dokumen asli (`03-Technology-Stack-and-ADR.md` dan `03-Testing-Security-and-Performance-Architecture.md`) tidak disertakan di ZIP Tahap 04 dan tidak ditemukan melalui pencarian Project/Library; hanya rekonsiliasi dan SHA-256 yang tercantum dalam Master/inventaris dapat dipakai. Jangan menyatakan dua dokumen tersebut telah dibaca langsung di Tahap 05. Arsip `03-Verification-Evidence.zip` belum tersedia. BLK-05-007 ditutup (akses/approval UI/UX); BLK-05-008 sebagian teratasi via ringkasan terverifikasi, tetap terbuka untuk pemeriksaan asli lengkap dan detail test/ADR yang tidak dikutip. SRS v1.1, ADR-001–019, UDR-001–022, 48 FR/NFR/AC/TC, grammar, model, kontrak, scope tetap. Tidak ada CR atau perubahan produksi.

| Sumber | Akses dalam revisi Tahap 05 |
|---|---|
| 01-Master-Requirements-Checklist.md | Direct source; SHA-256 matches Stage 04 inventory |
| 01-Project-Handover.md | Direct source; SHA-256 matches Stage 04 inventory |
| 01-Requirement-Audit.md | Direct source; SHA-256 matches Stage 04 inventory |
| 01-Requirements-Traceability-Matrix.md | Direct source; SHA-256 matches Stage 04 inventory |
| 01-SRS.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-FSM-Input-Format-Analysis.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Feature-Adoption-and-Decision-Register.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Project-Handover.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Reference-Analysis-Audit.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Reference-Application-Analysis.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Reference-Feature-Inventory.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Reference-Test-Report.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Requirement-Coverage-and-Gap-Analysis.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-Simulation-Behavior-Analysis.md | Direct source; SHA-256 matches Stage 04 inventory |
| 02-UI-UX-Benchmarking.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-FSM-Algorithms-and-Simulation-Engine.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-FSM-Data-Model-and-Input-Grammar.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-Graph-Visualization-and-UI-Integration.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-Implementation-Roadmap-and-Design-Audit.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-Project-Handover.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-Project-Structure-and-Module-Contracts.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-Requirements-to-Design-Traceability-Matrix.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-System-Design-and-Architecture.md | Direct source; SHA-256 matches Stage 04 inventory |
| 03-Technology-Stack-and-ADR.md | Original not available here; recorded by Stage 04 |
| 03-Testing-Security-and-Performance-Architecture.md | Original not available here; recorded by Stage 04 |

Sumber pengendali: PDF → SRS Approved → desain Tahap 03 → UI/UX Tahap 04 Approved untuk presentasi → implementasi. Tahap 05 sebelumnya disetujui 9 Desember 2026 23.16 WIB; persetujuan itu tetap berlaku untuk enam modul core v0.5.0 yang tidak berubah. Revisi dokumen/evidence v1.1 ini disiapkan atas instruksi pengguna; tidak mengarang persetujuan khusus revisi baru. Technical readiness tetap Ready with Limitations. Tahap 06/07 tidak dimulai.

## Verifikasi aktual rekonsiliasi Tahap 04 — 10 Desember 2026

30/30 file terlindungi dari manifest final sebelumnya identik (termasuk 6 modul core, 86 test lama, package/config dan 10 dokumen baseline). Tidak ada koreksi algoritma atau package configuration. Tambahan nonproduksi: `tests/integration/stage04.test.js` (13 test: 12 pemeriksaan kontrak core terhadap storyboard dan 1 negatif markup img onerror) dan `tests/performance/stage04-core-benchmark.js` (benchmark terpisah). Script lama `npm run benchmark` dipertahankan untuk reproduksi historis. `npm run test:native` kini menemukan 6 file, 99 top-level tests, 99 Passed, 0 Failed, 0 Skipped/Cancelled; oracle lama 17 mesin/1.007 word/5.393 prefix cocok. Evidence `docs/evidence/rev04-native-tests.log`. Vitest tetap Blocked (99 test bodies Not Executed melalui Vitest); npm view vitest gagal EAI_AGAIN, offline lock ENOTCACHED; npm test exit 127. Tidak ada lockfile atau pin versi yang dibuat. `npm ci`, audit lisensi/security dependency, browser dan acceptance aplikasi belum dijalankan.

### Storyboard → actual core evidence (UX-CORE)
| Screen | Actual check | Core status | Remaining UI / integration |
|---|---|---|---|
| S01 | Initial blank / default DFA adalah state controller, bukan model | Not Executed | initial state, disabled, editor kosong |
| S02 | Model A, token 01 valid, getSnapshot(null) = null | Passed | READY, 0/2, Start enabled hanya graph READY |
| S03 | B abb i=1, {s,f}, RUNNING | Passed | amber dua state, progress, controls |
| S04 | A 01 i=2, {q1}, ACCEPTED | Passed | hasil dan tombol |
| S05 | A 10 i=2, {q0}, REJECTED | Passed | hasil dan tombol |
| S06 | A tanpa q1:1, DFA_INCOMPLETE, tanpa line/column palsu | Passed | diagnostik Indonesia, graf kosong |
| S07 | A 2, INPUT_SYMBOL tokenIndex=1 | Passed | INPUT ERROR, tidak ada sesi, guard |
| S08 | B abb i=1, {s,f}, RUNNING | Passed (snapshot saja) | graph failure/retry dan Reset-only Not Executed |
| S09 | B ba i=1, ∅, RUNNING | Passed | tampil ∅, lanjutkan |
| S10 | A 10 i=1, {q1}, RUNNING | Passed | final prefix bukan accepted |
| S11 | A+ kosong, i=0, {q0}, ACCEPTED | Passed | initial+final, 0/0, Reset-only |
| S12 | B abb i=0, {s}, RUNNING | Passed | Start consumes nothing |
| S13 | Dirty invalidation dikelola controller | Not Executed | clear graph/session/hasil |
| S14 | B ba i=2, ∅, REJECTED | Passed | final dan Backward |

S01/S13 tidak dijadikan pass core karena membutuhkan controller. S08 hanya cocok snapshot matematika; tidak ada graph failure yang dipicu. S02/S06/S07 hanya validasi/kontrak tanpa view. Test menggunakan data manifest HF desktop 14 skenario (12 core applicable); 26 aset desktop/tablet/mobile bukan 26 test runtime. Tidak menguji visual enabled/disabled. SEC-CORE tambahan: `<img src=x onerror=alert(1)>` ditolak parser; ini bukan uji XSS browser. Existing tests mencakup markup script, prototype-like names, oversized definition/input. SEC-001 tetap Not Executed secara penuh.

### PERF-CORE-002 — Node characterization dengan dimensi dan sampling Tahap 04 v1.2
5 warmups + 30 measured repetitions untuk masing-masing enam dataset; nearest-rank p95, median dua nilai tengah. A/B gunakan 01/abb; medium/stress topology dibuat deterministik berdasarkan dimensi yang dikutip di Tahap 04 (bukan mengklaim graph fixture canonical asli). Stress NFA 50 distinct target per state/simbol dengan 2 simbol. Perhitungan timing menggunakan performance.now(); parse dan validate terpisah, Forward dari i=0, Backward dari i=1, Run All dari sesi baru; snapshot final diverifikasi posisi n di luar timing. Ini bukan pengukuran worst-case semua step atau next-paint. Runtime Linux Node 22.16.0, CPU AMD EPYC (5 logical CPUs terlihat), RAM sekitar 6,24 GB; lingkungan bersama tanpa kontrol beban, bukan laptop target. Raw log mencatat environment dan median/p95 semua komponen.

| Dataset | Q / Σ / triples / n | Parse+validate median / p95 (ms) | Forward p95 (ms) | Backward p95 (ms) | Run All median / p95 (ms) |
|---|---|---:|---:|---:|---:|
| small DFA | 2 / 2 / 4 / 2 | 0.028 / 0.077 | 0.0049 | 0.0011 | 0.003 / 0.010 |
| small NFA | 2 / 2 / 3 / 3 | 0.025 / 0.073 | 0.0033 | 0.0006 | 0.004 / 0.011 |
| medium DFA | 20 / 4 / 80 / 500 | 0.385 / 0.936 | 0.0052 | 0.0010 | 0.324 / 0.805 |
| medium NFA | 20 / 4 / 240 / 500 | 0.288 / 0.704 | 0.0047 | 0.0009 | 2.801 / 3.520 |
| stress DFA | 100 / 10 / 1000 / 2000 | 1.107 / 2.724 | 0.0054 | 0.0012 | 0.663 / 1.557 |
| stress NFA | 100 / 2 / 10000 / 2000 | 9.185 / 10.963 | 0.0364 | 0.0053 | 221.096 / 242.369 |

| Target Tahap 04 (kutipan QA Tahap 03) | Small/medium p95 | Stress p95 |
|---|---:|---:|
| Parse + validate | ≤50 ms | ≤200 ms |
| Forward / Backward including next-paint proxy | ≤100 ms | ≤200 ms |
| Run All core + final update | ≤500 ms | ≤2 s |
| Initial graph render | ≤500 ms | ≤2 s |

Nilai Node-only berada di bawah angka referensi waktu yang relevan, tetapi lingkungan dan cakupan berbeda; PERF-001 dan NFR-002 **belum lulus**. Tidak ada next-paint, DOM final update, graf/layout, memory profiling, browser atau perangkat target yang diuji. Benchmark historis sekitar 536 ms memakai satu simbol dan 10k tujuan untuk simbol tersebut, berbeda dari stress NFA dua simbol; jangan mengklaim optimasi produksi atau membandingkan sebagai speedup. Raw evidence `rev04-benchmark.log`. Jalankan `node tests/performance/stage04-core-benchmark.js` untuk reproduksi. Browser/device proposal: Chrome/Firefox/Edge, Playwright Chromium/Firefox/branded Chrome/Edge, WebKit/Safari smoke bila tersedia (bukan bukti Safari aktual), viewport 360/768/1280; real Android bila tersedia. Catat OS/device/browser/viewport/console/screenshot dan 5+30 pengukuran terpisah termasuk adapter/render/layout/interaction.

## Crosswalk QA Tahap 03–04–05 (berdasarkan Master Tahap 04 v1.2)
ID asli tetap; ID UT-CORE/PROP-CORE/IT-CORE/UX-CORE/SEC-CORE/PERF-CORE merupakan evidence lokal, bukan pengganti canonical ID. Rincian per subcase canonical yang tidak tertulis di Master memerlukan dokumen asli QA Tahap 03.

| Canonical group (plan) | Bukti Tahap 05 | Status cakupan |
|---|---|---|
| UT-001/002 | UT-CORE-001/002, UX-CORE S06 | Native subset Passed; exact canonical subcases perlu dokumen asli |
| UT-003 | UT-CORE-003 input; pemetaan rinci perlu dokumen QA asli | Native input tests Passed, canonical group belum disahkan |
| UT-004/005/006 | UT-CORE-004, PROP-CORE-001, UX-CORE snapshots, bounds/history | Native subset Passed; canonical full coverage belum disahkan |
| UT-007 | Graph adapter | Not Executed |
| IT-001 | IT-CORE-001 pipeline parse/validate | Core subset Passed; controller/ports Not Executed |
| IT-002 | IT-CORE-001 simulation and revision | Core subset Passed; invalidation/controls Not Executed |
| IT-003 | renderer revision/epoch and retry | Not Executed |
| E2E-001–004 | No actual browser application | Not Executed |
| SEC-001 | Core grammar negative tests incl img, resource limits, prototype names | Core subset Passed; full security Not Executed |
| PERF-001 | PERF-CORE-001 historical + PERF-CORE-002 current | Characterized Node; full browser protocol Not Executed |
| REL-001 | Guard/history tests available; full reliability scenarios pending | Canonical Not Executed |
| DEP-001 | No repository/deploy | Not Executed |
| OPT-001 | FR-032/033 Could deferred; FR-034 Won’t | Not Executed / deferred |

Urutan gate: unit → integration → build → E2E/visual → performance/security → docs/release smoke. Failure blocks dependent gates; rerun regression after fixes. DV-005A graph spike remains Blocked (file/localhost admin restriction before script/assertions, no screenshot), local Cytoscape 3.33.1 not release pin. Cytoscape ADR-004 retained; Viz.js only after reproducible failed spike and impact review/approval. TBD-08 5–6 participants protocol only, 0 participants tested; TBD-01 lecturer submission confirmation pending.


---

# 05 — Project Handover

FSM Simulator, Teori Bahasa dan Otomata. Source v0.5.0 | baseline 9 Desember 2026; revisi dokumen v1.1 10 Desember 2026 | Approved (with limitations); technical readiness Ready with Limitations.

## Baseline and status
Tahap 01 SRS v1.1 Approved; 02 Approved with limitations (55 reference tests blocked); 03 v1.1 Approved with limitations, 15 decision groups and ADR-001–019 approved; 04 v1.2 Approved (with limitations), UDR-001–022 approved; 05 Approved (with limitations), six core modules implemented and native tested, dependency installation blocked. 20 SR, 34 FR, 14 NFR, 16 BR, 10 US/UC, 48 AC/TC; 38 Must, 7 Should, 2 Could, 1 Won't. Keep IDs and approved documents unchanged. PDF requires text definition, DFA/NFA, interactive graph circles/double final/initial arrow/labeled edges, string, five controls, highlight, final status, GitHub and public deployment. No new CR; optional examples/export deferred; epsilon excluded.

## Stack, source and test status
Vanilla JavaScript ES Modules/JSDoc + HTML/CSS, Vite, Cytoscape, Vitest, Playwright, Node 22 >=22.12, npm, GitHub Pages/Actions. Node 22.16.0/npm 10.9.2 verified. Linux x86_64. npm metadata DNS failure EAI_AGAIN; offline lock ENOTCACHED. Wildcard dependency placeholders not final versions; no lockfile. Pin verified compatible versions/licenses before installation. No frontend or graph modules yet. `src/core/` contains limits/model/parser/validator/tokenizer/simulation.js; `tests/fixtures/` machines/oracle/test-api.js; `tests/unit/` four suites; `tests/integration/core.test.js`; `tests/demo.js`, `tests/benchmark.js`; docs/ design/evidence. `npm run test:native` terbaru 99 pass, 0 fail, 6 files (86 historis + 13 tambahan); Vitest 0 executed (missing dependency). 17 machines, 1007 words, 5393 prefix comparisons with independent oracle, all matched. No observed failing native test. Benchmark dense maximum ~536 ms median, browser risk. No full requirement acceptance claimed.

## Core contracts and grammar
`parseDefinition(raw)` → Result parsed; `validateMachine(parsed,type)` → Result frozen model; `tokenizeInput(raw)` → Result exact code points; `validateInput(tokens,model)` → Result immutable copy; `getNextStates(model,active,symbol)` → frozen state array. `startSimulation(model,tokens,revision)` → Result opaque handle; `stepForward/stepBackward/runAll(session,revision)` → Result same handle on success; `resetSimulation(sessionOrNull)` → null; `getSnapshot(sessionOrNull)` → detached frozen snapshot or null. Model accessors type/states/alphabet/initial/accepting/hasState/hasSymbol/isAccepting/stateRank/targets. Result error diagnostics code/category/message with optional one-based line/column/tokenIndex/section. Snapshot position zero-based, activeStates readonly, status RUNNING/ACCEPTED/REJECTED. Revision `{model,input}` safe nonnegative integer pair. Guard revision mismatch and cursor limits return INVALID_OPERATION without mutation. Core reset returns null, caller drops old handle. Internal builder not application API.

Grammar five exact headers once any order (#states/#initial/#accepting/#alphabet/#transitions), one item/line, `q:a>r,s`; ASCII state names [A-Za-z0-9_] length 1–64, alphabet one ASCII alnum; case-sensitive. Horizontal spaces around operator/line edges, CRLF normalize, initial BOM allowed, lone CR rejected, no comments/escaping, Q and alphabet may overlap. Q nonempty, one initial member, F/Σ may empty, valid refs, exact triple duplicates merge, duplicate members rejected. DFA total no sink/downgrade. NFA sparse pairs empty, union all successors. Epsilon notation rejected. UTF8 256KiB, 100 states, 62 symbols, 10k written targets, 2k code points, 50 diagnostics cap. Raw word no trim. Invalid input not REJECTED. Start consumes nothing; empty word immediately final; nonempty prefix RUNNING even active empty or final reached; only end evaluate intersection. Forward one token, Backward restores history, Run All staged remaining input, Reset returns null and preserves model/draft; snapshots immutable, future cached, sessions independent.

## Integration instructions (next stage only upon explicit instruction)
1. Use Stage 04 v1.2 approved source (included in docs/design/stage04); do not invent colors/layout. Resolve dependency versions and actual lockfile, run Vitest + clean install.
2. Controller owns raw definition, selected type, model, raw word, tokens, revision and session. On definition/type edit increment model revision, drop session/model/graph; on word edit increment input revision, drop session, revalidate word against model. Create parse then validate; failure never publish model. Start only READY with model/tokens valid and graph ready; prevent active-session duplicate Start at controller. Reset assign returned null. Derive status and position from snapshot, not second mutable field.
3. Graph adapter uses model.states / alphabet / targets for every declared state and transition; preserve unreachable states, merge labels losslessly, stable IDs independent of user names, anchor for initial arrow. Graph renderer only visual state; highlight exactly snapshot.activeStates for matching revision. No relayout per step. On graph failure retain math, block simulation controls except Reset, support retry. Perform actual graph spike before acceptance. See Stage 03 graph contract copied in docs/design.
4. Run native regressions and Vitest after every change, then integration/E2E and browser performance/security/accessibility. Full graph/controls/UI/GitHub/deploy still pending. Do not start Stage 06 without user instruction.

## Reproduction and artifacts
Extract root `fsm-simulator`, run `npm run test:native`, `npm run demo`, `npm run benchmark` with Node22. For official stack, verify/pin versions, npm install, npm test, npm ci in clean copy once lock exists. No frontend dev/build scripts yet. Artifacts revisi: `fsm-simulator-stage-05-v1.1.zip`, `05-Core-Engine-Documentation.md`, `05-Core-Test-Report-and-Audit.md`, this file and `05-Core-Engine-Master.md`. Full reports contain limitations, traceability, actual logs. Original Stage 03 ADR/test architecture files still not available directly; Stage 04 v1.2 Master includes their reconciled technical summaries and hashes. UI/UX Master and handover now available and approved. Decisions: native fallback, temporary wildcard package config, integration test and test bridge, private WeakMap/WeakSet/cache, diagnostic overflow summary; no change to user-approved mathematical behavior. Review Tahap 05 disetujui; keterbatasan tetap terbuka.

## Catatan persetujuan final — 9 Desember 2026
Pengguna secara eksplisit menyetujui hasil review Tahap 05 sebagai baseline implementasi core, dengan keterbatasan verifikasi tetap berlaku (pesan persetujuan pada 23.16 WIB, Asia/Jakarta). Status administratif **Approved (with limitations)**; kesiapan teknis **Ready with Limitations**. Source v0.5.0 dipertahankan. SRS v1.1 Approved, System Design v1.1 Approved (with limitations), ADR-001–019, register ID, grammar, model, algoritma, public contracts dan scope tidak diubah. Persetujuan ini tidak mengubah status Tahap 04 dan bukan persetujuan atas aplikasi lengkap. Tahap 06 belum dimulai; mulai hanya atas instruksi eksplisit pengguna. Tidak ada Change Request atau koreksi substantif pada kode saat finalisasi.

## Verifikasi finalisasi — 9 Desember 2026
- Seluruh 30 file source/test/config/desain yang dilindungi identik byte-for-byte dengan ZIP yang direview. Enam modul core, seluruh test bodies, `package.json`, `vitest.config.js`, `.nvmrc`, `.gitignore` dipertahankan. Manifest SHA-256: `docs/evidence/final-baseline-sha256.txt` (path relatif root project). Sepuluh dokumen baseline/design di dalam ZIP juga identik dengan sumber Project yang tersedia.
- Syntax check semua JS core/test/config dan parse manifest: Passed (`final-static-check.log`). Regression `npm run test:native`: 86 Passed, 0 Failed, 0 Skipped, 0 Cancelled; oracle 17 mesin, 1.007 word, 5.393 prefix cocok (`final-native-tests.log`). `npm run demo`: Passed (`final-demo.log`). Benchmark sebelumnya dipertahankan sebagai bukti historis, tidak diulang saat finalisasi.
- `npm view` untuk keempat dependency: Blocked (`EAI_AGAIN`); lock-only offline: Blocked (`ENOTCACHED`); `npm test`: Blocked (`vitest: not found`, exit 127); 86 test bodies Vitest Not Executed. Bukti: `final-dependency-check.log`. `npm ci`, license/security audit dan browser QA Not Executed. Percobaan akses metadata registry melalui web juga tidak berhasil; tidak digunakan untuk mengunci versi.
- Konfigurasi paket difinalisasi sebagai baseline yang dapat digunakan tanpa dependency eksternal untuk test native; konfigurasi rilis eksternal belum final. Entri `*` tetap placeholder yang **tidak boleh digunakan untuk instalasi rilis**. Pin versi eksak yang kompatibel, audit, buat lockfile nyata, dan jalankan Vitest serta clean install di lingkungan dengan akses registry. Jangan mengklaim instalasi atau compatibility pass.
- Tidak ada file frontend, controller, graph adapter/renderer, maupun workflow deployment yang ditambahkan. Pengujian AC/TC aplikasi penuh tetap Not Executed pada finalisasi ini. Hasil native bukan status lulus acceptance aplikasi.
- ZIP hasil finalisasi diverifikasi setelah pengemasan melalui uji CRC, kesamaan hash, ekstraksi bersih dan regression. Bukti eksternal: `archive-audit.log` (di luar ZIP agar tidak menimbulkan referensi hash sirkular).

## Stage 06 — checklist kontrak integrasi (rencana, bukan implementasi)
| Event / kondisi | API dan aturan controller |
|---|---|
| EDIT_DEFINITION / CHANGE_TYPE | Naikkan revision.model; `session=resetSimulation(session)`; buang model/tokens lama, set DIRTY, clear graph/hasil, input UNCHECKED. |
| CREATE (termasuk re-create) | Naikkan revision.model; buang sesi/model lama; `parseDefinition(raw)` lalu `validateMachine(parsed,type)` hanya bila ok. Jika error simpan diagnostics, tidak ada model aktif. Jika valid, tokenisasi dan validasi raw word; renderer port belum siap pada Tahap 06 kecuali test double khusus test; jangan mengklaim graf ready produksi. |
| EDIT_STRING | Naikkan revision.input; reset session; pertahankan model/graph valid; `tokenizeInput(rawWord)` lalu `validateInput(tokens,model)`; invalid tidak boleh menjadi REJECTED. |
| START | Guard READY, model/tokens valid, graph READY, session null, tidak sedang dispatch; `startSimulation(model,tokens,revision)`; simpan value jika ok; snapshot 0. |
| FORWARD / BACKWARD / RUN_ALL | Gunakan handle dan revision saat ini; guard graph READY, session ada, batas posisi; panggil `stepForward` / `stepBackward` / `runAll`. Jangan ubah status/posisi manual. |
| RESET | `session=resetSimulation(session)`; pertahankan draft/type/model/raw word/tokens; snapshot null, clear highlight, READY jika input sah. Reset diizinkan saat graph error; tanpa sesi no-op. |
| getViewState() (read method, bukan event) | `getSnapshot(session)`; dari snapshot ambil posisi, activeStates, status; n dari tokens.length, consumed/unconsumed dari slice; no-session tidak boleh menampilkan active set/hasil lama. |
| Error internal / graph | Expected error gunakan Result; unexpected exception tangkap pada controller, feedback aman; jangan menampilkan raw HTML. Graph error orthogonal terhadap math; pertahankan committed snapshot, blokir Start/Forward/Backward/Run All sampai retry pada revision/epoch yang cocok. |

Imports: `src/core/parser.js`, `validator.js`, `tokenizer.js`, `simulation.js` sesuai API di atas. Jangan mengimpor builder internal sebagai API aplikasi. Jangan menyimpan atau memodifikasi private history, jangan mengeksekusi logika acceptance di DOM. Controller/selector baru mengikuti kontrak `dispatch`, `getViewState`, `deriveControlState`, `deriveViewState` pada desain Tahap 03. UI/UX Tahap 04 v1.2 telah dipulihkan dan approval diverifikasi; ikuti keputusan visual tersebut. Graph renderer/adapter produksi tetap tahap 07. Port test double hanya di tests, tidak menjadi hasil visual final.

Gate Tahap 06: (1) simpan ZIP ini sebagai baseline yang tidak diedit, ekstrak ke workspace kerja; (2) native regression sebagai preflight; (3) gunakan dokumen Tahap 04 v1.2 yang disertakan; upayakan akses dokumen asli ADR dan test architecture untuk detail yang belum tersedia; (4) selesaikan dependency gate; (5) implementasikan controller, selectors, HTML/CSS dan view sesuai instruksi Tahap 06; (6) integration tests revision, invalidation, duplicate Start, guard dan reset; (7) native + Vitest regression dan dokumentasikan blocker. Jangan mulai 07 sampai instruksi berikutnya. Browser benchmark NFA padat, graf nyata, XSS/rendering, accessibility, E2E, publikasi GitHub dan deployment tetap pada tahap sesuai roadmap.


## Handover Tahap 06 — UI/UX v1.2 approved, implementasi belum dimulai

Gunakan `docs/design/stage04/04-UI-UX-Design-Master.md` dan aset `HF-S03-1280/768/360.svg`/PNG, screen-manifest, token dan microcopy sebagai target visual; jangan mengadopsi diagram ilustratif dari chat Tahap 05 sebagai desain final. UDR-001–022 tetap Approved. UI Interactive Automata Laboratory, light theme, workspace max1440, desktop editor 352px + graph/sim kanan, gap16, margin24; stack <1024 px, mobile margin16; header64, panel pad16 radius12, textarea min330, native mono14/20; canvas min196/190, buttons min44. Mobile 2×2 controls + Run All full width. Palette: bg #F1F5F9, surface #FFFFFF, text #0F172A, primary #1D4ED8, active amber #FDE68A outline #92400E, accepted #166534/#DCFCE7, rejected/input error #991B1B/#FEE2E2, focus #2563EB. Full tokens in Master. No extra UI framework. Native fields, semantic landmark, details/summary, focus-visible, status live polite, text equivalent, no page overflow. No static fixture auto-load (guide manual only).

Stage 06 file targets: index.html, src/main.js, src/app/controller.js, src/app/selectors.js, src/ui/view.js, src/ui/styles.css. Ports and canonical signatures from Tahap 03; graph adapter/renderer stage 07. No fake graph-ready or dummy production action. View emits only EDIT_DEFINITION, CHANGE_TYPE, CREATE, EDIT_STRING, START, FORWARD, BACKWARD, RUN_ALL, RESET, RETRY_GRAPH; GET_VIEW_STATE in previous table is read method, **not AppEvent**. `dispatch(event):Result<ViewState>`, `getViewState():ViewState`, `deriveControlState(appState)`, `deriveViewState(appState)`, `bindEvents(emit)`, `render(viewState)`. Controller owns raw/model/revision/session. View never computes transition or acceptance. CREATE revalidates explicit type and clears prior session; edits invalidate per existing contracts. Reset `session=resetSimulation(session)`; old handle must be discarded. UI derives positions, status and active from snapshot, READY/INPUT ERROR separate from snapshot enum. No session means active —; valid empty input 0/0; ∅ only real empty active set. At graph error preserve committed snapshot/status and valid model, disable other simulation controls except Reset when session exists; Retry same model revision and graph epoch. No fake loading or autoplay. Run All staged synchronous final update once, backward retains history. No relayout per step.

Control order (visual and DOM): Start, Reset, Step Backward, Step Forward, Run All. Start primary READY, Forward primary RUNNING. Matrix from Stage 04:

| State | Start | Reset | Backward | Forward | Run All |
|---|---|---|---|---|---|
| Initial/dirty/invalid definition or input invalid | N | N | N | N | N |
| READY + graph ready | Y | N | N | N | N |
| RUNNING i=0 | N | Y | N | Y | Y |
| RUNNING 0<i<n | N | Y | Y | Y | Y |
| Final n>0 | N | Y | Y | N | N |
| Final n=0 | N | Y | N | N | N |
| Graph error, no session | N | N | N | N | N |
| Graph error, session | N | Y | N | N | N |

Native disabled plus direct dispatch guard. Graph Retry separate action; zoom/pan/drag/Fit local visual. Render diagnostics persistently, Indonesian explanation with fixed English labels. Code/category/optional line,column,section,tokenIndex preserved; current English `message` and row-level spans need presentation mapping. Missing DFA pair includes q:s in message but not structured source/symbol fields; do not invent location or silently change contract. For localized details not available structurally, use safe original message as fallback until mapping/possible approved additive change reviewed. For invalid symbol use raw code points and one-based tokenIndex only when present. No silent trim, auto case, epsilon literal or maxlength truncation. Use textContent/DOM text APIs, generated graph IDs, no eval/new Function/user-controlled innerHTML. No data transmission, runtime CDN. Internal token strip scroll, no per-token tab stops, no per-step focus jump. Respect graph text equivalent even renderer unavailable. Test core via 99 cases before coding and after changes. Test doubles only in integration tests. Visual guard/runtime QA remains future gate.

Blockers: BLK-05-007 closed only for source/approval, BLK-05-008 partial (two original Stage 03 docs and evidence archive not accessible directly), BLK-05-001–006 dependency access/pin/lock/Vitest/clean install/license-security remain. Browser/graph spike, user study, E2E and deployment not completed. Do not activate fallback Viz.js merely because spike was Blocked. Prior approval applies to unchanged production baseline; added test evidence and doc revision available for review. No new app implementation in this revision.
