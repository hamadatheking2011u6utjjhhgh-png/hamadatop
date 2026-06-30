const handler = async (m, { conn }) => {
    if (!m.isGroup) return m.reply("❌ هذا الأمر للجروبات فقط");

    let target = null;
    if (m.mentionedJid && m.mentionedJid.length > 0) {
        target = m.mentionedJid[0];
    } else if (m.quoted) {
        target = m.quoted.sender;
    } else {
        return m.reply("⚠️ لازم تعمل منشن للشخص أو ترد على رسالته");
    }

    const number = target.split("@")[0];
    const group = await conn.groupMetadata(m.chat);
    const groupName = group.subject;

    let pp = null;
    try {
        pp = await conn.profilePictureUrl(target, 'image');
    } catch {
        pp = null;
    }

    const text = `
╔══════════════════╗
║   🎉 *أهلاً وسهلاً*
╠══════════════════╣
║ 👤 *العضو:* @${number}
║ 👥 *الجروب:* ${groupName}
║ 👨‍👩‍👧‍👦 *عدد الأعضاء:* ${group.participants.length}
╠══════════════════╣
║ 🌟 نورت الجروب يا فندم!
║ 📜 اقرأ قوانين الجروب
╚══════════════════╝
`.trim();

    if (pp) {
        await conn.sendMessage(m.chat, {
            image: { url: pp },
            caption: text,
            mentions: [target]
        }, { quoted: m });
    } else {
        await conn.sendMessage(m.chat, {
            text: text,
            mentions: [target]
        }, { quoted: m });
    }
};

handler.command = ["ترحيب", "welcome"];
handler.usage = ["ترحيب @شخص"];
handler.category = "owner";
handler.owner = true;
handler.group = true;
export default handler;
