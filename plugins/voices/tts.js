import axios from "axios";

const isArabic = (text) => /[\u0600-\u06FF]/.test(text);

const splitText = (text, maxLen = 180) => {
  const parts = [];
  let current = "";
  for (const word of text.split(" ")) {
    if ((current + " " + word).trim().length > maxLen) {
      parts.push(current.trim());
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  }
  if (current) parts.push(current);
  return parts;
};

const handler = async (m, { conn, text }) => {
  try {
    if (!text) return m.reply("اكتب الكلام اللي عايز تحوله صوت .انطق [الكلام]");

    const lang = isArabic(text) ? "ar" : "en";
    const chunks = splitText(text);

    const buffers = [];
    for (const chunk of chunks) {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk)}&tl=${lang}&client=tw-ob`;
      const res = await axios.get(url, {
        responseType: "arraybuffer",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          "Referer": "https://translate.google.com/"
        }
      });

      console.log("TTS chunk size:", res.data.length, "bytes | content-type:", res.headers['content-type']);

      buffers.push(Buffer.from(res.data));
    }

    const audioBuffer = Buffer.concat(buffers);
    console.log("Total audio buffer size:", audioBuffer.length, "bytes");

    if (audioBuffer.length < 1000) {
      return m.reply("الصوت رجع فاضي تقريبا حجمه " + audioBuffer.length + " بايت بس المشكلة في خدمة جوجل");
    }

    await conn.sendMessage(m.chat, {
      audio: audioBuffer,
      mimetype: "audio/mpeg",
      ptt: true
    }, { quoted: m });

  } catch (error) {
    console.error("TTS error:", error.message);
    await m.reply("خطأ: " + error.message);
  }
};

handler.command = ["انطق"];
handler.usage = ["انطق [الكلام]"];
handler.category = "voices";
export default handler;
