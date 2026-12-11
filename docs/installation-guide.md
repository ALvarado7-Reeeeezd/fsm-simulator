# Instalasi dan Menjalankan FSM Simulator

## 1. Prasyarat

| Komponen | Ketentuan |
|---|---|
| Node.js | `>=22.12 <23` |
| npm | Versi yang disertakan bersama Node.js yang kompatibel |
| Browser | Browser modern |
| Sistem operasi | Tidak dikunci ke satu OS; dependency harus dipasang ulang pada OS target |

`.nvmrc` berisi major version `22`. `package.json` menetapkan rentang engine `>=22.12 <23`. Environment QA terakhir menggunakan Node.js `v22.16.0` dan npm `10.9.2`.

## 2. Instalasi bersih

Ekstrak atau clone source project, lalu jalankan perintah dari root folder yang berisi `package.json`.

```bash
npm ci
```

Gunakan `npm ci` agar instalasi mengikuti `package-lock.json`. Jangan menyalin `node_modules` dari OS lain. Folder `node_modules/` dan `dist/` tidak perlu dimasukkan ke repository.

## 3. Menjalankan development server

```bash
npm run dev
```

Vite menampilkan alamat lokal pada terminal. Buka alamat tersebut di browser. Aplikasi tidak memerlukan backend atau database.

## 4. Membuat production build lokal

```bash
npm run build
npm run preview
```

`npm run build` membuat folder `dist/`; `npm run preview` menyajikan hasil build untuk pemeriksaan lokal. Keberhasilan perintah pada komputer pengguna harus dicatat sebagai hasil eksekusi environment tersebut. Laporan QA Tahap 08 tidak mengklaim fresh build berhasil pada environment pemeriksaan terakhir.

## 5. Menjalankan pengujian

```bash
npm run test:native
npm test
npm run test:e2e
```

Untuk E2E Chromium jika browser Playwright belum dipasang:

```bash
npx playwright install chromium
npm run test:e2e
```

Perintah tambahan:

```bash
npm run demo
npm run benchmark
```

`npm run demo` menjalankan fixture DFA/NFA. `npm run benchmark` mengukur jalur komputasi Core FSM, bukan performa rendering graf atau seluruh browser.

## 6. Daftar script package

| Script | Fungsi |
|---|---|
| `dev` | Vite development server |
| `build` | Production build |
| `preview` | Preview production build |
| `test:native` | Node built-in test runner untuk unit/integration test |
| `test` | Vitest |
| `test:e2e` | Playwright Test |
| `demo` | Menjalankan fixture demonstrasi |
| `benchmark` | Benchmark Core FSM |

## 7. Troubleshooting

**`vite: not found` atau `vitest: not found`**  
Dependency belum terpasang dengan benar. Periksa versi Node.js, koneksi registry npm, lalu ulangi `npm ci`.

**Native binding error / Rolldown binding tidak ditemukan**  
Jangan gunakan `node_modules` yang disalin dari sistem operasi lain. Hapus dependency lokal yang tidak cocok dan pasang ulang dari lockfile pada OS yang sedang digunakan.

**Browser E2E tidak berjalan**  
Pastikan dependency Playwright terpasang dan browser Chromium telah diunduh dengan `npx playwright install chromium`.

**Graf gagal dimuat**  
Periksa diagnostik graf. Jika tombol `Retry Graph` tersedia, gunakan untuk mencoba kembali. Model matematika dan status graf merupakan bagian terpisah; kontrol simulasi menunggu graf READY.

## 8. Catatan deployment

Panduan ini hanya mencakup instalasi dan pengujian lokal. Push GitHub, konfigurasi CI/CD, GitHub Pages/Vercel/Netlify, penetapan base path produksi, release commit SHA, dan public smoke test adalah pekerjaan Tahap 10. Belum ada URL publik yang boleh dicantumkan pada dokumen ini.
