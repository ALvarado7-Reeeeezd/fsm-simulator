# Panduan Developer

## 1. Struktur repository

```text
fsm-simulator/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vitest.config.js
├── playwright.config.js
├── .nvmrc
├── .gitignore
├── README.md
├── THIRD_PARTY_NOTICES.md
├── src/
│   ├── main.js
│   ├── core/
│   ├── app/
│   ├── graph/
│   └── ui/
├── tests/
│   ├── fixtures/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── audit/
│   ├── browser/
│   └── performance/
└── docs/
    ├── design/
    ├── evidence/
    └── panduan dan laporan project
```

## 2. Prinsip dependency

- `core/` tidak mengimpor DOM, UI, controller, atau Cytoscape.
- `app/` mengorkestrasi Core dan berkomunikasi dengan view/renderer melalui kontrak.
- `graph/adapter.js` mengubah MachineModel menjadi GraphData tanpa mengatur DOM.
- `graph/renderer.js` hanya bertanggung jawab pada tampilan graf.
- `ui/view.js` menangani event dan rendering tampilan; tidak menghitung fungsi transisi.
- `main.js` melakukan bootstrap dan wiring.

Pertahankan arah dependency ini saat mengubah kode.

## 3. Kontrak hasil dan diagnostik

Core menggunakan pola Result:

```js
{ ok: true, value: ... }
{ ok: false, diagnostics: [...] }
```

Diagnostik dapat memiliki `code`, `category`, `message`, dan lokasi opsional seperti `line`, `column`, `section`, atau `tokenIndex`. Kesalahan input yang diharapkan dikembalikan sebagai Result; exception dicadangkan untuk misuse kontrak atau invariant yang tidak terduga.

## 4. Kontrak simulasi

API Core utama:
- `parseDefinition(raw)`
- `validateMachine(parsed, type)`
- `tokenizeInput(raw)`
- `validateInput(tokens, model)`
- `getNextStates(model, active, symbol)`
- `startSimulation(model, tokens, revision)`
- `stepForward(session, revision)`
- `stepBackward(session, revision)`
- `runAll(session, revision)`
- `resetSimulation(sessionOrNull)`
- `getSnapshot(sessionOrNull)`

Revision memiliki bentuk `{ model: number, input: number }`. Perubahan definisi/tipe dan string menaikkan revision terkait sehingga session usang tidak bisa digunakan.

## 5. Menjalankan pemeriksaan lokal

```bash
npm ci
npm run test:native
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Perintah di atas adalah urutan reproduksi yang disarankan untuk environment developer. Jangan menganggap hasilnya lulus sebelum log aktual diperiksa.

## 6. Test locations

| Folder | Fokus |
|---|---|
| `tests/unit/` | Parser, validator, tokenizer, simulation, adapter, renderer, selectors |
| `tests/integration/` | Core, controller, graph integration, UI stage tests |
| `tests/e2e/` | Workflow browser dan graph |
| `tests/fixtures/` | Mesin A/B dan oracle test |
| `tests/audit/` | Static audit |
| `tests/browser/` | Browser smoke/eksperimen khusus |
| `tests/performance/` dan `tests/benchmark.js` | Pengukuran Core |

## 7. Perubahan yang aman

1. Baca requirement dan kontrak modul terkait sebelum mengubah source.
2. Pertahankan ID requirement, AC, TC, dan keputusan baseline.
3. Buat perubahan kecil dan catat file yang terdampak.
4. Jalankan regression test yang relevan dan simpan log aktual.
5. Bedakan `Passed`, `Failed`, `Blocked`, dan `Not Run`.
6. Jangan mengubah README/QA status tanpa mencocokkan laporan terbaru.
7. Jangan memasukkan `node_modules/`, `dist/`, `coverage/`, atau hasil Playwright ke source repository.

## 8. Dependency dan lisensi

Versi langsung yang dikunci pada `package-lock.json`:
- `cytoscape` 3.35.0
- `vite` 8.4.2
- `vitest` 5.1.2
- `@playwright/test` 1.65.2

`THIRD_PARTY_NOTICES.md` mencatat metadata lisensi dependency langsung. Dokumen tersebut bukan audit lengkap dependency transitive. Lisensi project sendiri belum diputuskan.
