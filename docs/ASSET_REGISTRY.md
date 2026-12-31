# TUAPEDIA — Asset Registry

Daftar ini mencatat aset yang dibuat untuk TUAPEDIA. Catatan registry tidak berarti file asetnya sudah tersedia atau selesai.

## Status
- **TBD:** belum dibuat atau belum diverifikasi.
- **Draft:** sedang dikerjakan.
- **Review:** menunggu pemeriksaan.
- **Approved:** sudah diperiksa dan disetujui.
- **Deprecated:** versi lama, tidak untuk produksi baru.

## Registry

| Asset ID | Nama aset | Kategori | Versi | Status | Lokasi file / URL | Referensi dan catatan |
|---|---|---|---|---|---|---|
| CHAR-ASL-001 | Aslan — master character | Character | TBD | TBD | TBD | Identitas berdasarkan foto referensi pemilik proyek; pakaian final jas hitam. Model Blender lama harus diperiksa sebelum diputuskan sebagai master. |

## Hasil pemeriksaan repository

**Bahasa Indonesia:** Pemeriksaan struktur repository pada folder `assets/characters/aslan/` hanya menemukan `README.md`. Tidak ada file model Blender (`.blend`), model sheet, expression sheet, tekstur, atau rig yang terlacak di GitHub. Ini hanya menjelaskan isi repository; file yang mungkin tersimpan di laptop atau penyimpanan eksternal belum diperiksa. Karena itu, aset master Aslan tetap berstatus **TBD**.

**English:** The repository scan of `assets/characters/aslan/` found only `README.md`. No Blender model (`.blend`), model sheet, expression sheet, texture, or rig files are tracked on GitHub. This describes repository contents only; files that may exist on the user's computer or external storage have not been inspected. Therefore, Aslan's master asset remains **TBD**.

## Template entri baru

Salin baris berikut untuk setiap aset baru:

| ASSET-ID | Nama aset | Kategori | Versi | Status | Lokasi file / URL | Referensi dan catatan |
|---|---|---|---|---|---|---|
| TBD | TBD | Character / Environment / Prop / Material / Animation | v0.1 | Draft | TBD | Catat sumber referensi, dependensi, tanggal, dan persetujuan. |

## Aturan pencatatan
1. Setiap aset harus memiliki Asset ID unik.
2. Gunakan versi eksplisit, misalnya `v0.1`, `v0.2`, dan `v1.0`.
3. Jangan menulis Approved sebelum hasil visual dan file sumber diperiksa.
4. Catat aplikasi dan versi perangkat lunak yang digunakan bila diketahui.
5. Simpan file sumber dan backup; jangan menimpa versi Approved tanpa membuat versi baru.
6. Jangan mencatat token, password, API key, atau tautan privat yang tidak aman.
