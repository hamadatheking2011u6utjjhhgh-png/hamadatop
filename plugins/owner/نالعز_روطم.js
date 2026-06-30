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

    // جلب بيانات الجروب
    const groupMetadata = await conn.groupMetadata(m.chat).catch(_ => null);
    if (!groupMetadata) return m.reply("❌ فشل في جلب بيانات المجموعة");
    
    const participants = groupMetadata.participants;

    // الحصول على ID البوت وتنظيفه بشكل صحيح
    const botId = conn.user.jid ? conn.user.jid.split('@')[0] : conn.user.id.split(':')[0] + '@s.whatsapp.net';
    const cleanBotId = botId.split('@')[0];

    // التحقق هل البوت أدمن
   
    // منع طرد المطور نفسه (أو الشخص اللي بيكتب الأمر لو هو المطور)
    if (target.split('@')[0] === m.sender.split('@')[0]) {
        return m.reply("😅 مش هقدر أطردك يا مطور");
    }

    try {
        await conn.groupParticipantsUpdate(m.chat, [target], "remove");
        await m.reply("✅ تم الطرد بنجاح");
    } catch (e) {
        console.error(e);
        await m.reply("❌ حصل خطأ أثناء محاولة الطرد، تأكد من الصلاحيات");
    }
};

handler.command = ["مطور_زعلان", "مطورزعلان", "نالعز_روطم", "نالعزروطم"];
handler.usage = ["مطور زعلان"];
handler.category = "owner";
handler.owner = true;
handler.botAdmin = true; // لو الشاسيه بتاعك شغال صح، السطر ده والسطر اللي تحته بيغنوك عن فحص الأدمن والجروب يدويًا
handler.group = true;

export default handler;