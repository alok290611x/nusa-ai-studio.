module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({error:"Method tidak diizinkan."}); }
  const key = process.env.NUSAGATE_API_KEY;
  if (!key) return res.status(500).json({error:"NUSAGATE_API_KEY belum diatur di Vercel."});
  const {topic,style,ratio,duration} = req.body || {};
  if (typeof topic !== "string" || topic.trim().length < 3) return res.status(400).json({error:"Tema terlalu pendek."});
  if (topic.length > 1800) return res.status(400).json({error:"Tema maksimal 1.800 karakter."});
  const prompt = `Buat paket produksi video berbahasa Indonesia dengan struktur: JUDUL; KONSEP SINGKAT; NASKAH VO yang alami, menarik, tidak kaku, siap dibacakan; DAFTAR ADEGAN berisi visual, gerakan kamera, aksi karakter dan durasi; ARAHAN MUSIK DAN SUARA; PROMPT VISUAL UTAMA. Sesuaikan narasi dengan durasi. Jangan mengarang fakta; tandai hal yang perlu diverifikasi.\nTema: ${topic.trim()}\nGaya: ${String(style||"Animasi kartun 3D sinematik").slice(0,100)}\nFormat: ${String(ratio||"Vertikal 9:16").slice(0,40)}\nDurasi: ${String(duration||"30–60 detik").slice(0,40)}`;
  try {
    const upstream = await fetch("https://api.nusagate.com/v1/chat/completions", {
      method:"POST", headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:"gpt-6.2-sol",messages:[{role:"system",content:"Kamu penulis naskah video profesional berbahasa Indonesia."},{role:"user",content:prompt}],temperature:0.8,max_tokens:1800})
    });
    const data = await upstream.json().catch(()=>({}));
    if (!upstream.ok) return res.status(upstream.status).json({error:data?.error?.message||data?.message||`NusaGate HTTP ${upstream.status}`});
    const text = data?.choices?.[0]?.message?.content;
    if (!text) return res.status(502).json({error:"Respons AI kosong atau format tidak dikenali."});
    return res.status(200).json({text});
  } catch (e) { return res.status(502).json({error:"Tidak dapat menghubungi NusaGate. Coba lagi."}); }
};
