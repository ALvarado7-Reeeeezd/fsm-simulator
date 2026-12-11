# 07 — Graph Visualization & System Integration

FSM Simulator | v0.7.0 | 11 Desember 2026 | **Approved with Limitations**

## 1. Tujuan dan batas

Tahap 07 melanjutkan source Tahap 06. Tidak ada project baru dan tidak ada penggantian framework. Tujuan implementasi adalah memproyeksikan `MachineModel` tervalidasi ke GraphData, menggambar model itu dengan Cytoscape.js, lalu menyinkronkan tampilan berdasarkan snapshot Core FSM Engine.

Baseline SRS v1.1, ID requirement, grammar, algoritma DFA/NFA, UI/UX Tahap 04 v1.2, dan core Tahap 05 dipertahankan. FR-033 tetap opsional/deferred dan FR-034 epsilon-NFA tetap Won't untuk rilis awal. Tidak ada deployment.

**Batas verifikasi terkini:** dependency berhasil di-install dengan `npm ci` pada Windows 11 menggunakan Node.js v22.16.0; native tests 155/155, Vitest 155/155, Vite production build, dan tiga Playwright Chromium E2E berhasil. E2E membuktikan graph READY dan visible Cytoscape canvas pada Fixture A, Fixture B, dan one-state initial-final machine. Namun, E2E belum menginspeksi pixel geometry seluruh notasi, exact initial-arrow endpoint, semua label/loop/kurva, canvas active fill, atau pointer/touch gestures. Karena itu AC-012–015/024 tetap Pending Visual/Interaction Verification. Tahap 07 telah **Approved with Limitations** berdasarkan persetujuan pengguna pada 11 Desember 2026; kriteria tersebut tetap menjadi carry-over QA dan tidak ditandai Passed.

## 2. Arsitektur

```text
Validated MachineModel (core, authoritative)
             |
             v
    graph/adapter.js
       buildGraphData
             |
             v
      renderer-independent GraphData
             |
             v
    graph/renderer.js <--- Cytoscape.js factory
             |
             v
     #graph-mount canvas

Simulation Snapshot + modelRevision
             |
             v
 updateActiveStates(snapshot, revision)
             |
             v
  Cytoscape node class `active`
```

- `src/core/*` tetap menjadi sumber kebenaran matematika.
- `src/graph/adapter.js` pure; tidak mengakses DOM, Cytoscape, controller, atau sesi.
- `src/graph/renderer.js` hanya mengelola visual graph instance, posisi, gesture, style, highlight, resize dan lifecycle.
- `src/app/controller.js` tetap satu-satunya pemilik application state dan revision. File ini tidak diubah pada tahap 07.
- `src/app/selectors.js` tetap menentukan guard; file ini tidak diubah.
- `src/ui/view.js` tetap pemilik DOM dan text alternative; file ini tidak diubah.
- `src/main.js` memasang adapter + renderer ke graph port controller.

## 3. GraphData contract

`buildGraphData(model, modelRevision)` menerima hanya `MachineModel` yang dibuat validator (`isMachineModel(model)`) dan revision non-negatif safe integer.

```js
{
  modelRevision,
  nodes: [
    { id: 'n0', kind: 'state', stateId: 'q0', label: 'q0', final: false },
    { id: 'aux0', kind: 'initial-anchor' }
  ],
  edges: [
    { id: 'e0', source: 'n0', target: 'n1', kind: 'transition', symbols: ['1'] },
    { id: 'aux-edge', source: 'aux0', target: 'n0', kind: 'initial-arrow', symbols: [] }
  ]
}
```

Ketentuan implementasi:

- Setiap anggota `Q` menghasilkan tepat satu node real dengan ID generated `n0`, `n1`, ... mengikuti urutan deklarasi.
- `stateId` dan `label` adalah data teks, bukan ID internal atau selector.
- `final` berasal dari `model.isAccepting(stateId)`.
- Tepat satu auxiliary anchor `aux0` dibuat untuk panah initial. Anchor tidak termasuk `Q`, tidak mempunyai `stateId`, dan tidak masuk active-state map.
- Tepat satu initial arrow `aux-edge` mengarah ke node `q₀`.
- Tidak ada synthetic sink.
- Semua state, termasuk unreachable/disconnected, diproyeksikan.
- Transition edge dibuat satu per ordered pair `(source,target)`. Simbol dikumpulkan dalam urutan `model.alphabet`.
- Tidak ada transition dengan tujuan kosong yang ditambahkan sebagai edge.
- Seluruh objek dan array hasil adapter dibekukan.

### Transition preservation invariant

Untuk setiap edge transisi visual, setiap simbol dalam `edge.symbols` dikembangkan kembali menjadi triple `(sourceState, symbol, targetState)`. Kumpulan triple tersebut harus sama persis dengan seluruh triple pada model. Initial arrow dikecualikan karena bukan transisi FSM.

## 4. Graph Adapter

File: `src/graph/adapter.js`

API:

```js
buildGraphData(model, modelRevision) // GraphData; throw hanya untuk pelanggaran kontrak internal
```

Langkah:

1. Memverifikasi provenance model dan revision.
2. Memetakan setiap state ke ID generated `n{index}`.
3. Menyimpan mapping state ID ke node ID menggunakan `Map`.
4. Menambahkan `aux0` dan initial arrow ke node `q₀`.
5. Mengiterasi state sumber, simbol sesuai urutan alfabet, dan target dari `model.targets`.
6. Mengelompokkan simbol berdasarkan pasangan node terarah.
7. Membekukan nodes, edges, symbols, dan GraphData.

Tidak ada mutasi pada model. Nama seperti `__proto__` dan `constructor` tetap menjadi label biasa; nama tersebut tidak pernah menjadi CSS selector.

## 5. Cytoscape Renderer

File: `src/graph/renderer.js`

API hasil `createGraphRenderer({container, cytoscapeFactory, ResizeObserverImpl?})`:

```text
renderGraph(data, epoch, {onError}) -> Promise<Result<void>>
updateActiveStates(snapshotOrNull, modelRevision) -> Result<void>
clear() -> Result<void>
resize() -> Result<void>
fit() -> Result<void>
zoom(direction: 1 | -1) -> Result<void>
destroy() -> Result<void>
```

Cytoscape di-inject dari `src/main.js`, sehingga modul renderer dapat diuji tanpa mengimpor dependency yang belum terpasang. Ini bukan renderer palsu: produksi `main.js` mengirim factory asli dari package `cytoscape`; test double hanya digunakan dalam unit tests.

### Node style

- State real: ellipse 60×60, fill putih, border 2px, label mono 15px.
- Final state: `border-style: double`, border 6px.
- Active state: amber `#FDE68A`, outline `#92400E`.
- Final + active memakai selector khusus agar double border tetap ada.
- Label state lebih dari delapan karakter dipendekkan secara eksplisit di canvas dengan suffix urutan; nama lengkap tetap ada di data dan textual alternative.
- Initial anchor: 1×1, opacity 0, non-selectable dan non-grabbable.

### Edge style

- Transition: directed arrowhead triangle, stroke 2px, label dari `symbols.join(', ')`.
- Self-loop: bezier loop, arah loop di atas node.
- Opposite direction: `unbundled-bezier` dengan control point distance yang sama sehingga kurva berlawanan arah terpisah.
- Single non-loop edge: straight.
- Initial arrow: garis lurus dari auxiliary anchor ke initial node, tanpa label.
- Label menggunakan teks biasa; tidak ada markup dari user.

### Layout dan initial anchor

- Hanya node `kind=state` yang masuk circular layout; anchor tidak ikut perhitungan layout.
- Urutan state mengikuti declaration order; `animate:false` dan `fit:false` pada layout.
- Setelah layout stop, anchor diletakkan radial di luar `q₀`, lalu graph di-fit satu kali.
- Event `position` pada `q₀` memperbarui posisi anchor ketika node digeser.
- Tidak ada layout ulang saat Forward, Backward, Run All, atau Reset.

### Interaksi

- Mouse wheel/trackpad dan pinch zoom diserahkan ke gesture bawaan Cytoscape.
- Background drag melakukan pan.
- State real dapat di-drag.
- Anchor tidak dapat dipilih atau di-drag.
- Tombol Zoom In/Out memakai faktor 1.2 dengan batas zoom 0.25–3.
- Tombol Fit memuat semua elemen termasuk anchor.
- Zoom/Fit buttons merupakan native HTML buttons dengan accessible names.
- Daftar state/transisi textual alternative tetap tersedia dan tidak bergantung pada canvas.

## 6. Active-state synchronization

Renderer hanya membaca `snapshot.activeStates`; ia tidak menghitung `δ`.

1. Cocokkan `modelRevision` dengan revision graph.
2. Validasi semua state aktif mempunyai node mapping.
3. Dalam satu `cy.batch`, hapus class `active` dari seluruh node real.
4. Tambahkan class hanya ke node pada snapshot.
5. Anchor tidak pernah di-highlight.

Perilaku:

- Start → `q₀` aktif.
- DFA → satu node aktif.
- NFA → semua state pada himpunan aktif.
- `activeStates=[]` → tidak ada node aktif.
- Snapshot `null` → semua highlight dibersihkan.
- Backward → highlight dari snapshot sebelumnya.
- Reset/string edit → highlight dibersihkan, graph tetap.
- Definition/type edit → graph lama di-clear.

## 7. Lifecycle, revision safety dan error

- Controller mengubah graph state ke LOADING dan memberi view kesempatan menampilkan mount dengan ukuran sebelum `renderGraph` dipanggil.
- Renderer menghancurkan instance/observer lama sebelum render baru.
- Layout callback menutup dengan generation token dan render epoch. Callback lama tidak dapat mengubah graph baru.
- Promise render baru sukses hanya setelah layout stop, anchor diposisikan, observer dipasang, dan fit pertama selesai.
- `ResizeObserver` memanggil `cy.resize()` tanpa mengubah zoom/pan atau memulai layout baru. Fallback window resize dipakai bila ResizeObserver tidak tersedia.
- `clear()` membatalkan layout pending, disconnect observer, melepas handler q₀, menghancurkan Cytoscape, dan membersihkan mount.
- `destroy()` bersifat terminal.
- Error graf tidak mengubah MachineModel, string, atau snapshot matematis. Controller tetap mengunci Start/Forward/Backward/Run All sampai retry sukses; Reset tetap tunduk pada selector baseline.
- Error graf tidak pernah ditampilkan sebagai REJECTED atau INPUT ERROR.

## 8. Integrasi frontend

`src/main.js` kini:

1. Mengimpor Cytoscape factory.
2. Membuat view Tahap 06.
3. Membuat renderer dengan `view.graphMount`.
4. Menggabungkan `buildGraphData` dan renderer methods sebagai graph port.
5. Membuat controller dengan graph port tersebut.
6. Mengikat event view dan melakukan initial render.

`bootstrap(document, graphPort)` tetap menerima graph port eksplisit untuk isolated tests. Argumen eksplisit `null` mempertahankan mode tanpa renderer untuk test; production bootstrap tanpa argumen membuat graph port Cytoscape sungguhan.

## 9. Dependency dan instalasi

Versi yang dipilih dan dicantumkan secara exact dalam `package.json`:

| Package | Version | License metadata |
|---|---:|---|
| cytoscape | 3.35.0 | MIT |
| vite | 8.4.2 | MIT |
| vitest | 5.1.2 | MIT |
| @playwright/test | 1.65.2 | Apache-2.0 |

Sumber metadata: [Cytoscape npm](https://www.npmjs.com/package/cytoscape), [Vite npm](https://www.npmjs.com/package/vite), [Vitest npm](https://www.npmjs.com/package/vitest), [Playwright Test npm](https://www.npmjs.com/package/@playwright/test). Persyaratan Node Vitest 5 adalah `^22.12.0` atau versi utama yang lebih baru; Node proyek `22.16.0` memenuhi batas tersebut. [Vitest migration guide](https://vitest.dev/guide/migration/).

**Runtime installation verified:** `package-lock.json` lockfileVersion 3 is included and matches the exact direct versions in `package.json`. The project owner ran `npm ci` successfully (40 packages added, 41 audited, 0 vulnerabilities). `npm test`, `npm run build`, and `npm run test:e2e` also passed on Node.js v22.16.0. The successful local run does not by itself constitute a full transitive license audit or multi-browser compatibility audit.

## 10. Pengujian dan batas bukti

- `tests/unit/adapter.test.js`: 11 native tests, including the maximum approved 100-state/62-symbol/10,000-triple boundary.
- `tests/unit/renderer.test.js`: 9 native tests memakai Cytoscape factory test double.
- `tests/integration/graph-integration.test.js`: 6 native tests untuk adapter/controller snapshot contract.
- `tests/e2e/graph.spec.js`: 3 Playwright Chromium E2E scenarios executed and passed (DFA A, NFA B, one-state initial-final).
- `playwright.config.js`: Chromium project dan Vite webServer.
- `npm run test:native`: 155 passed, 0 failed, 0 skipped.
- JavaScript syntax check: passed.
- Stage 06 static audit script: passed, 12 modules; geometry tetap NOT VERIFIED.
- `npm test`: 11 test files, 155 tests passed; `npm run build`: passed; `npm run test:e2e`: 3 passed.
- Playwright E2E confirms a visible Cytoscape canvas and core DFA/NFA simulation synchronization in Chromium. It does not yet verify all rendered notation geometry or actual canvas highlight colors.
- CSS-only Chromium smoke passed at 360/768/1280 px; this remains separate from the actual application E2E.

Rincian aktual, bug register, requirement status, dan blockers ada di `07-graph-test-report-and-audit.md`.


## 8. Completion hardening tests

`ADAPTER-11` constructs the maximum approved model boundary (100 states, 62 symbols, 10,000 transition triples) and verifies that GraphData contains exactly 100 real state nodes plus one auxiliary anchor, one initial arrow, and a lossless expanded transition set. `RENDERER-07–09` verify unsafe ID rejection before factory creation, zero-sized viewport rejection, and cancellation of obsolete pending layout when a newer render starts. These renderer tests use a Cytoscape factory test double and do not replace browser verification.


## 11. Local runtime verification update (10 Desember 2026)

The project owner supplied a successful Windows PowerShell run using Node.js v22.16.0 and npm 10.9.2. `npm ci` installed 40 packages and audited 41 with 0 vulnerabilities; native tests passed 155/155; Vitest passed 155 tests across 11 files; Vite 8.4.2 production build passed; Playwright Chromium E2E passed 3/3. Browser download used Chrome for Testing 159.0.8154.6. Full summary: `docs/evidence/stage07/runtime-verification-2026-12-10.md`.

The current executable path resolved to the standalone Node installation rather than the NVM shim; the runtime version itself meets the project engine range. NVM default/shim configuration is an environment-maintenance item, not a blocker for the recorded project test run.

The E2E scope is limited to graph READY/canvas visibility, DFA and NFA simulation flows, one-state initial-final startup, and invocation of zoom/fit controls. Detailed visual acceptance remains pending. Keep AC-012–015 and AC-024 Pending until screenshots/geometry and interaction evidence cover their full SRS wording.
