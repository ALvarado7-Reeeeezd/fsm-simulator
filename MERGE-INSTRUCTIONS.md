# Cara Memasang Dokumentasi ke Project

Paket ini berisi dokumentasi Tahap 09. Paket tidak mengubah source code aplikasi.

## Isi paket

- `README.md` — README baru untuk root repository.
- `docs/*.md` — panduan pengguna, grammar, teori, arsitektur, developer, QA, traceability, limitations, dan referensi.
- `docs/evidence/stage08/` — screenshot aktual terpilih dan arsip evidence QA.
- `word/Dokumentasi-FSM-Simulator-Tahap-09.docx` — dokumen formal yang dapat dibuka dan diedit di Microsoft Word.

## Cara memasang

1. Buat salinan/backup folder project sebelum menggabungkan file.
2. Salin `README.md` dari paket ini ke root project untuk menggantikan README lama yang masih memuat status tahap sebelumnya.
3. Gabungkan isi folder `docs/` dari paket ke folder `docs/` project.
4. Pertahankan folder historis `docs/design/`, dokumentasi Tahap 05–08, dan evidence yang sudah ada. Jangan menghapus log lama.
5. Untuk `docs/evidence/stage08/README.md`, gunakan versi dari paket ini sebagai indeks evidence; pertahankan file log dan metadata yang sudah ada.
6. Buka file Word untuk review akademik dan isi identitas mahasiswa bila memang diperlukan.

## Batas perubahan

- Source code tidak diubah.
- `package.json` dan `package-lock.json` tidak diubah.
- Tidak ada GitHub push atau deployment pada Tahap 09.
- Status QA dan limitation harus tetap disajikan apa adanya.
- Tahap 10 hanya dimulai setelah dokumentasi disetujui.
