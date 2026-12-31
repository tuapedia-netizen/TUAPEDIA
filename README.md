# TUAPEDIA

TUAPEDIA adalah proyek pengembangan serial animasi 3D dengan tokoh utama Aslan.

## Acuan utama
- Gaya visual: **cinematic semi-realistic 3D animation** untuk seluruh karakter, properti, objek, lingkungan, material, dan pencahayaan.
- Tokoh utama: Aslan, anak berusia 5 tahun.
- Identitas visual Aslan mengacu pada foto referensi yang diberikan pemilik proyek.
- **Pakaian final Aslan: jas hitam.** Detail wajah, rambut, proporsi, dan detail pakaian tetap mengikuti referensi/aset yang disetujui; jangan mengarang detail yang belum ditetapkan.
- Konsistensi karakter, aset, lingkungan, pencahayaan, dan kualitas visual harus dijaga di seluruh episode.
- **Semua materi produksi wajib tersedia dalam bahasa Inggris dan Indonesia.**

## Sumber acuan dan urutan dokumen
Gunakan [Master Data Index](docs/MASTER_DATA_INDEX.md) sebagai peta dokumen dan aturan prioritas. Detail karakter berada di [Character Bible](docs/CHARACTER_BIBLE.md), sedangkan standar visual berada di [Visual Style Guide](docs/VISUAL_STYLE_GUIDE.md). Jika ditemukan pertentangan, tandai dan ikuti keputusan proyek terbaru yang tercatat—jangan menebak.

## Production Assistant
Aplikasi pembuat instruksi produksi untuk Claude tersedia di `tools/production-assistant/`.
- Antarmuka berbahasa Indonesia.
- Keluaran prompt: English, Indonesia, atau bilingual.
- Dapat menyalin prompt atau menyimpan sebagai berkas teks.
- Berjalan di browser dan tidak memerlukan API key.
- Aplikasi tidak mengirim prompt langsung ke Claude; pengguna menyalinnya secara manual.
- Memiliki pemilihan tahapan produksi: pre-production, modeling, retopology/UV, materials, rigging, animation, camera/lighting, rendering, dan quality control.
- Prompt mengarahkan Claude bekerja satu tahap per giliran dengan checkpoint dan persetujuan sebelum melanjutkan.
- Panduan tahap: `docs/PRODUCTION_STAGES.md`.

### Deploy dengan GitHub Pages
1. Buka **Settings → Pages** pada repository.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Pastikan workflow **Deploy TUAPEDIA Production Assistant** berjalan pada tab **Actions**.
4. Setelah berhasil, alamat aplikasi akan tampil di **Settings → Pages** atau ringkasan deployment workflow.

## Dokumen proyek
- [Master Data Index](docs/MASTER_DATA_INDEX.md): peta data induk dan urutan acuan.
- [Project Bible](docs/PROJECT_BIBLE.md): visi dan aturan dasar proyek.
- [Character Bible](docs/CHARACTER_BIBLE.md): acuan karakter.
- [Visual Style Guide](docs/VISUAL_STYLE_GUIDE.md): standar tampilan visual.
- [Production Workflow](docs/PRODUCTION_WORKFLOW.md): alur produksi.
- [Production Stages](docs/PRODUCTION_STAGES.md): persyaratan tiap tahap produksi.
- [Asset Registry](docs/ASSET_REGISTRY.md): daftar aset, versi, status, dan lokasi.
- [Tasks](docs/TASKS.md): daftar pekerjaan dan status.

## Penyimpanan aset
Folder `assets/` menampung README dan metadata pengarah. File Blender besar, tekstur resolusi tinggi, cache simulasi, audio master, dan hasil render disimpan di penyimpanan aset terpisah atau Git LFS bila memang disiapkan. Catat lokasi dan versi di [Asset Registry](docs/ASSET_REGISTRY.md). Jangan memasukkan kredensial atau tautan privat yang tidak aman.

## Aturan kerja
1. Periksa dokumen proyek sebelum membuat atau mengubah aset.
2. Jangan mengubah desain final karakter tanpa mencatat keputusan dan alasannya.
3. Tandai informasi yang belum diputuskan sebagai **TBD**; jangan mengarang detail.
4. Gunakan nama file yang jelas dan konsisten.
5. Catat perubahan penting agar pekerjaan dapat dilanjutkan oleh ChatGPT, Claude, dan anggota tim lainnya.
6. Jangan menandai aset sebagai approved/final sebelum diperiksa dan disetujui.
