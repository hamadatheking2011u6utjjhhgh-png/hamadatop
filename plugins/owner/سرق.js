const handler = async (m, { conn }) => {
    if (!m.quoted) return m.reply("⚠️ رد على ستيكر عشان تسرقه!");
    
       await m.reply("🔄 جاري سرقة الستيكر...");

    try {
        const media = await m.quoted.download();
        
        await conn.sendMessage(m.chat, {
            sticker: media
        }, { quoted: m });

    } catch (e) {
        console.error(e);
        await m.reply("❌ حصل خطأ أثناء سرقة الستيكر");
    }
};

handler.command = ["سرق", "steal"];
handler.usage = ["سرق (رد على ستيكر)"];
handler.category = "tools";
handler.group = false;
export default handler;
