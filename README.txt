NUSA AI STUDIO — integrasi AI naskah
Isi paket: index.html (frontend baru), api/generate.js (backend Vercel), README.txt.

PASANG:
1) GitHub repo nusa-ai-studio > buka index.html > ikon pensil > ganti seluruh isi dengan index.html dari paket ini > Commit changes.
2) Repo > Add file > Create new file > nama: api/generate.js > tempel isi file api/generate.js dari paket ini > Commit changes.
3) Vercel > Project nusa-ai-studio > Settings > Environment Variables:
   Name: NUSAGATE_API_KEY
   Value: API key NusaGate kamu (jangan pernah kirim ke chat atau commit ke GitHub)
   Environment: Production (boleh tambahkan Preview)
   Save.
4) Setelah commit, tunggu Vercel deploy otomatis. Jika tidak, Deployments > Redeploy.
5) Buka website dan uji tombol Buat konsep & naskah VO.

Backend memakai endpoint resmi https://api.nusagate.com/v1/chat/completions dan model gpt-6.2-sol.
Tahap ini hanya mengaktifkan naskah/storyboard. Belum menghasilkan video MP4.
Situs publik memiliki endpoint AI yang dapat dipakai pengunjung; sebelum membagikan URL, tambahkan proteksi akses/rate limit agar saldo API tidak disalahgunakan.
