NUSA AI STUDIO — prototipe antarmuka awal

Isi:
- index.html: antarmuka web responsif untuk HP.
- Form tema, gaya visual, durasi, naskah VO, unggah MP3/WAV, dan rencana render.

PENTING:
Ini baru prototipe tampilan yang bisa dibuka di browser. Tombol pembuatan naskah dan video belum terhubung ke layanan AI.
Jangan masukkan API key NusaGate ke index.html atau ke browser. Integrasi harus memakai backend/server agar kunci API tidak terlihat oleh pengguna lain.

Tahap integrasi berikutnya:
1. Backend aman untuk memanggil NusaGate.
2. Endpoint untuk membuat naskah dan storyboard.
3. Penyedia video generatif dengan API yang mendukung pembuatan klip.
4. Penyatuan klip + VO MP3 + subtitle + musik menjadi MP4.
