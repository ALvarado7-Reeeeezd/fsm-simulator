# Referensi dan Atribusi

## 1. Sumber requirement dan keputusan project

1. **TUGAS PROJECT.pdf** — brief tugas dosen untuk mata kuliah Teori Bahasa dan Otomata; sumber requirement primer.
2. **01-SRS.md v1.1** — Software Requirements Specification yang telah disetujui.
3. **01-Requirements-Traceability-Matrix.md** — pemetaan requirement, AC, dan planned TC.
4. **03-System-Design-and-Architecture.md** — arsitektur dan keputusan teknis yang disetujui.
5. **03-FSM-Data-Model-and-Input-Grammar.md** — grammar dan data model.
6. **03-FSM-Algorithms-and-Simulation-Engine.md** — algoritma formal dan simulasi.
7. **05-Core-Engine-Documentation.md**, **06-Frontend-Implementation.md**, **07-graph-implementation.md** — dokumentasi implementasi per tahap.
8. **08-QA-Focused-Verification-Report.md** dan arsip evidence Tahap 08 — hasil QA aktual serta keterbatasannya.

## 2. Referensi aplikasi

Noam FSM Simulator tercatat sebagai referensi aplikasi dalam dokumen analisis project:

- https://ivanzuzak.info/noam/webapps/fsm_simulator/

Referensi tersebut adalah sumber inspirasi/analisis yang dicatat pada dokumen project. Perilaku runtime referensi tidak diperlakukan sebagai bukti pengujian aplikasi ini.

## 3. Dependency pihak ketiga

Metadata dependency langsung dicatat dalam `THIRD_PARTY_NOTICES.md`. Versi pada lockfile:

| Package | Version | License declared in notice | Role |
|---|---:|---|---|
| Cytoscape.js | 3.35.0 | MIT | Graph rendering |
| Vite | 8.4.2 | MIT | Development/build tooling |
| Vitest | 5.1.2 | MIT | Test runner |
| Playwright Test | 1.65.2 | Apache-2.0 | Browser E2E tooling |

Sumber metadata package yang dicatat:
- https://www.npmjs.com/package/cytoscape
- https://www.npmjs.com/package/vite
- https://www.npmjs.com/package/vitest
- https://www.npmjs.com/package/@playwright/test

Daftar di atas tidak menggantikan file license package yang terpasang dan bukan audit lisensi transitive lengkap. Lakukan audit dependency menyeluruh sebelum release.

## 4. Lisensi project

Lisensi source code project sendiri belum diputuskan. Jangan menyimpulkan bahwa project menggunakan MIT hanya karena beberapa dependency langsung menggunakan lisensi MIT.
