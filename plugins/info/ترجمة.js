const handler = async (m, { conn, args }) => {
    let text = args.slice(1).join(" ");
    let lang = args[0] || "ar";

    if (!text && m.quoted) {
        text = m.quoted.text || m.quoted.caption || "";
        lang = args[0] || "ar";
    }

    if (!text) return m.reply(`⚠️ اكتب اللغة والنص\nمثال: .ترجمة en مرحبا بالعالم\n\n🌍 *أكواد اللغات:*\nar = عربي\nen = إنجليزي\nfr = فرنسي\nde = ألماني\nes = إسباني\ntr = تركي\nru = روسي`);

    await m.reply("🔄 جاري الترجمة...");

    try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${lang}&dt=t&q=${encodeURIComponent(text)}`;
        const res = await fetch(url);
        const data = await res.json();
        
        const translated = data[0].map(x => x[0]).join("");
        const sourceLang = data[2];

        await conn.sendMessage(m.chat, {
            text: `🌍 *الترجمة*\n\n📝 *الأصل (${sourceLang}):*\n${text}\n\n✅ *الترجمة (${lang}):*\n${translated}`
        }, { quoted: m });

    } catch (e) {
        console.error(e);
        await m.reply("❌ حصل خطأ أثناء الترجمة");
    }
};

handler.command = ["ترجمة", "translate", "tr"];
handler.usage = ["ترجمة (كود اللغة) (النص)"];
handler.category = "tools";
export default handler;
