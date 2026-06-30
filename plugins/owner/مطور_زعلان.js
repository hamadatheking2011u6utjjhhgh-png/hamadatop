const handler = async (m, { conn }) => {
    // لازم يكون في جروب
    if (!m.isGroup) return m.reply("❌ هذا الأمر للجروبات فقط");
    // تحديد الهدف: منشن أو رد على رسالة
    let target = null;
    if (m.mentionedJid && m.mentionedJid.length > 0) {
        target = m.mentionedJid[0];
    } else if (m.quoted) {
        target = m.quoted.sender;
    }
    if (!target) {
        return m.reply("⚠️ لازم تعمل منشن للشخص أو ترد على رسالته");
    }
    // التأكد إن البوت أدمن في الجروب
    const group = await conn.groupMetadata(m.chat);
   const botAdmin = group.participants.some(p => 
    p.id.replace(/:\d+/, '') === (conn.user?.jid || '').replace(/:\d+/, '') && p.admin
);
if (!botAdmin) {
    return m.reply("⚠️ لازم أكون أدمن في الجروب عشان أقدر أنفذ الأمر ده");
}
    // منع طرد المطور نفسه
    if (target === m.sender && m.isOwner) {
        return m.reply("😅 مش هقدر أطردك يا مطور");
    }
    try {
        await conn.groupParticipantsUpdate(m.chat, [target], "remove");
        await m.reply("✅ تم الطرد بنجاح");
    } catch (e) {
        await m.reply("❌ حصل خطأ، يمكن الشخص غير موجود أو أنا مش أدمن");
    }
};
handler.command = ["مطور_زعلان", "مطورزعلان"];
handler.usage = ["مطور زعلان"];
handler.category = "owner";
handler.owner = true;
handler.botAdmin = true;
handler.group = true;
export default handler;
