// نظام تخزين الإنذارات
if (!global.warnings) global.warnings = {};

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

    const groupId = m.chat;
    const number = target.split("@")[0];

    // تهيئة الإنذارات
    if (!global.warnings[groupId]) global.warnings[groupId] = {};
    if (!global.warnings[groupId][target]) global.warnings[groupId][target] = 0;

    global.warnings[groupId][target]++;
    const count = global.warnings[groupId][target];

    if (count >= 3) {
        // طرد بعد 3 إنذارات
        global.warnings[groupId][target] = 0;
        
        try {
            await conn.sendMessage(groupId, {
                text: `⛔ *تم طرد @${number}*\nوصل لـ 3 إنذارات!`,
                mentions: [target]
            }, { quoted: m });
            
            await conn.groupParticipantsUpdate(groupId, [target], "remove");
        } catch (e) {
            await m.reply("❌ مش قادر أطرده، تأكد إني أدمن");
        }
    } else {
        const emoji = count === 1 ? "⚠️" : "🚨";
        await conn.sendMessage(groupId, {
            text: `${emoji} *إنذار للعضو @${number}*\n\n📊 عدد الإنذارات: ${count}/3\n${count === 2 ? "⚠️ إنذار أخير قبل الطرد!" : ""}`,
            mentions: [target]
        }, { quoted: m });
    }
};

handler.command = ["إنذار", "انذار", "warn"];
handler.usage = ["إنذار @شخص"];
handler.category = "owner";
handler.owner = true;
handler.group = true;
handler.botAdmin = true;
export default handler;
