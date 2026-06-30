const handler = async (m, { conn }) => {
    // لازم يكون في جروب أو خاص
    let target = null;

    if (m.mentionedJid && m.mentionedJid.length > 0) {
        target = m.mentionedJid[0];
    } else if (m.quoted) {
        target = m.quoted.sender;
    } else {
        return m.reply("⚠️ لازم تعمل منشن للشخص أو ترد على رسالته");
    }

    // الرقم
    const number = target.split('@')[0];

    // اسم العرض
    let name = "غير متاح";
    try {
        const contact = conn.contacts[target];
        name = contact?.name || contact?.notify || contact?.verifiedName || "غير متاح";
    } catch {}

    // الـ About
    let about = "غير متاح";
    try {
        const status = await conn.fetchStatus(target);
        about = status?.status || "غير متاح";
    } catch {}

    // صورة البروفايل
    let pp = null;
    try {
        pp = await conn.profilePictureUrl(target, 'image');
    } catch {
        pp = null;
    }

    const text = `
╔══════════════════╗
║   📋 *معلومات الشخص*
╠══════════════════╣
║ 📱 *الرقم:* +${number}
║ 👤 *الاسم:* ${name}
║ 💬 *النبذة:* ${about}
╠══════════════════╣
║ ✅ *تم معرفة معلوماتك* 😏
╚══════════════════╝
`.trim();

    if (pp) {
        await conn.sendMessage(m.chat, {
            image: { url: pp },
            caption: text,
            mentions: [target]
        }, { quoted: m });
    } else {
        await m.reply(text);
    }
};

handler.command = ["معلومات", "info"];
handler.usage = ["معلومات @شخص"];
handler.category = "owner";
handler.owner = true;
handler.group = false;
export default handler;
