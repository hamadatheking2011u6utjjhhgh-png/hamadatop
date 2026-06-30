const handler = async (m, { conn }) => {
    const number = m.sender.split("@")[0];

    const text = `
╔══════════════════╗
║   👋 *أهلاً وسهلاً*
╠══════════════════╣
║ 📱 *رقمك:* +${number}
╠══════════════════╣
║ 🤖 أنا *حمادة توب*
║ بوت واتساب ذكي وسريع!
╠══════════════════╣
║ 📋 لو عايز مساعدة اكتب:
║ *.اوامر*
╚══════════════════╝
`.trim();

    await conn.sendMessage(m.chat, {
        text: text,
        mentions: [m.sender]
    }, { quoted: m });
};

handler.command = ["توب", "start", "هاي", "مرحبا"];
handler.usage = ["توب"];
handler.category = "info";
export default handler;
