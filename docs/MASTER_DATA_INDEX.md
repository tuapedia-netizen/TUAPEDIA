# TUAPEDIA — Master Data Index

Dokumen ini adalah peta pusat data induk TUAPEDIA. Gunakan dokumen khusus sebagai tempat menyimpan detail agar informasi tidak disalin panjang ke banyak file.

## 1. Urutan acuan

Jika ada informasi yang bertentangan, jangan memilih berdasarkan tebakan. Periksa keputusan terbaru yang disetujui dan gunakan urutan berikut:

1. **Keputusan tertulis terbaru dari pemilik proyek** yang secara eksplisit menyetujui perubahan.
2. **Character Bible** untuk identitas, pakaian, dan aturan karakter.
3. **Visual Style Guide** untuk standar visual seluruh aset.
4. **Project Bible** untuk identitas, visi, dan aturan umum proyek.
5. **Production Stages** dan **Production Workflow** untuk metode kerja.
6. **Production Assistant** sebagai alat pembentuk prompt; kode aplikasi harus mengikuti dokumen acuan, bukan menjadi sumber canon tersendiri.

Jika konflik belum dapat diselesaikan dengan aturan ini, hentikan keputusan terkait dan minta konfirmasi pemilik proyek.

## 2. Keputusan proyek yang sudah dikunci
- Nama proyek: TUAPEDIA.
- Format: serial animasi 3D.
- Karakter utama: Aslan, usia 5 tahun.
- Pakaian final Aslan: jas hitam.
- Identitas visual Aslan: mengikuti foto referensi pemilik proyek dan aset yang disetujui.
- Standar visual semua karakter, properti, objek, lingkungan, material, dan pencahayaan: cinematic semi-realistic 3D animation.
- Premis serial: draft awal bilingual telah dicatat di Project Bible dan belum dikunci sebagai premis final.
- Tema: gabungan pengetahuan umum dan sains dengan pembelajaran kehidupan sehari-hari serta nilai moral.
- Nilai utama: berani mencoba dan belajar dari proses; peduli terhadap orang lain.
- Target penonton: semua kalangan/lintas usia; cerita harus mudah dipahami anak-anak dan tetap bermakna bagi penonton dewasa.
- Dunia utama: Desa Muara Dua, desa fiktif di Indonesia; sungai menjadi batas desa, gunung berada jauh di horizon, sawah dekat perkampungan, pasar kecil di jalan desa, rumah sederhana, dan jembatan beton kecil sebagai penanda desa. Episode boleh memakai lokasi lain.
- Target durasi episode: 5–8 menit sebagai pedoman fleksibel, bukan batas kaku.
- Semua materi produksi yang disetujui wajib tersedia dalam bahasa Inggris dan Indonesia.

Jangan menyimpulkan detail wajah, rambut, proporsi, detail jas, sepatu, aksesori, atau palet warna yang belum divalidasi dari referensi.

## 3. Peta dokumen
| Domain | Dokumen utama |
|---|---|
| Visi dan aturan umum | [Project Bible](PROJECT_BIBLE.md) |
| Karakter dan kontinuitas | [Character Bible](CHARACTER_BIBLE.md) |
| Tampilan visual | [Visual Style Guide](VISUAL_STYLE_GUIDE.md) |
| Alur produksi | [Production Workflow](PRODUCTION_WORKFLOW.md) |
| Persyaratan per tahap | [Production Stages](PRODUCTION_STAGES.md) |
| Daftar aset dan versinya | [Asset Registry](ASSET_REGISTRY.md) |
| Pekerjaan dan keputusan tertunda | [Tasks](TASKS.md) |

## 4. Struktur perpustakaan aset

Folder `assets/` menyimpan README pengarah dan metadata kecil. File produksi biner besar disimpan pada penyimpanan aset eksternal atau Git LFS yang dikonfigurasi secara sengaja.

- `assets/characters/aslan/` — model, rig, ekspresi, tekstur, dan animasi Aslan.
- `assets/characters/supporting/` — karakter pendukung.
- `assets/environments/` — set dan lingkungan.
- `assets/props/` — properti dan objek.
- `assets/materials/` — material dan tekstur bersama.
- `assets/animation/` — gerakan dan library animasi reusable.

## 5. Status aset
Gunakan status yang konsisten:
- **TBD** — belum dibuat atau belum ada data.
- **Draft** — sedang dibuat; belum boleh dianggap acuan.
- **Review** — siap diperiksa.
- **Approved** — sudah diperiksa dan disetujui.
- **Deprecated** — versi lama; jangan dipakai untuk produksi baru.

Perubahan dari Approved ke versi baru harus menyimpan versi sebelumnya dan mencatat alasan perubahan.
