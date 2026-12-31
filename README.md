# TUAPEDIA

TUAPEDIA adalah proyek pengembangan serial animasi 3D dengan tokoh utama Aslan.

## Acuan utama
- Gaya visual: cinematic semi-realistic 3D animation.
- Tokoh utama: Aslan, anak berusia 5 tahun.
- Identitas visual Aslan mengacu pada foto referensi yang diberikan pemilik proyek.
- Jaket kuning merupakan salah satu ciri pakaian Aslan yang telah ditetapkan.
- Konsistensi karakter, aset, lingkungan, pencahayaan, dan kualitas visual harus dijaga di seluruh episode.
- **Semua materi produksi harus tersedia dalam bahasa Inggris dan Indonesia.**

## Production Assistant
Aplikasi pembuat instruksi produksi untuk Claude tersedia di `tools/production-assistant/`.
- Antarmuka berbahasa Indonesia.
- Keluaran prompt: English, Indonesia, atau bilingual.
- Dapat menyalin prompt atau menyimpan sebagai berkas teks.
- Versi awal berjalan di browser dan tidak memerlukan API key.
- Aplikasi tidak mengirim prompt langsung ke Claude; pengguna menyalinnya secara manual.\n- Memiliki pemilihan tahapan produksi: pre-production, modeling, retopology/UV, materials, rigging, animation, camera/lighting, rendering, dan quality control.\n- Prompt mengarahkan Claude bekerja satu tahap per giliran dengan checkpoint dan persetujuan sebelum melanjutkan.\n- Panduan tahap: `docs/PRODUCTION_STAGES.md`.

### Deploy dengan GitHub Pages
1. Buka **Settings → Pages** pada repository.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Pastikan workflow **Deploy TUAPEDIA Production Assistant** berjalan pada tab **Actions**.
4. Setelah berhasil, alamat aplikasi akan tampil di **Settings → Pages** atau ringkasan deployment workflow.

## Dokumen proyek
- [Project Bible](docs/PROJECT_BIBLE.md): ringkasan visi dan aturan dasar proyek.
- [Character Bible](docs/CHARACTER_BIBLE.md): acuan karakter Aslan dan karakter lain.
- [Visual Style Guide](docs/VISUAL_STYLE_GUIDE.md): standar tampilan visual.
- [Production Workflow](docs/PRODUCTION_WORKFLOW.md): alur produksi.
- [Tasks](docs/TASKS.md): daftar pekerjaan dan status.

## Struktur penyimpanan
Repository ini menyimpan dokumentasi, naskah, metadata, skrip, dan berkas pendukung berukuran kecil. Berkas Blender besar, tekstur resolusi tinggi, cache simulasi, dan hasil render sebaiknya disimpan di penyimpanan aset terpisah. Cantumkan tautan atau lokasi aset di dokumentasi tanpa memasukkan kredensial atau tautan privat yang tidak aman.

## Aturan kerja
1. Periksa dokumen proyek sebelum membuat atau mengubah aset.
2. Jangan mengubah desain final karakter tanpa mencatat keputusan dan alasannya.
3. Tandai informasi yang belum diputuskan sebagai **TBD**; jangan mengarang detail.
4. Gunakan nama file yang jelas dan konsisten.
5. Catat perubahan penting agar pekerjaan dapat dilanjutkan oleh ChatGPT, Claude, dan anggota tim lainnya.
