// ===== أمر طيارة =====
export default {
    name: 'طيارة',
    description: 'طرد شخص من الجروب',
    async execute({ msg, chat, client, args }) {
        // الأمر يشتغل في الجروبات فقط
        if (!chat.isGroup) {
            return msg.reply('الأمر دة بيشتغل في الجروبات بس.');
        }

        // تحديد الهدف: منشن أو رد على رسالة
        let targetId = null;

        const mentions = await msg.getMentions();
        if (mentions.length > 0) {
            targetId = mentions[0].id._serialized;
        } else if (msg.hasQuotedMsg) {
            const quotedMsg = await msg.getQuotedMessage();
            targetId = quotedMsg.author || quotedMsg.from;
        }

        if (!targetId) {
            return msg.reply('لازم تعمل منشن للشخص أو ترد على رسالته عشان تستخدم الأمر دة.');
        }

        // التأكد إن البوت نفسه أدمن في الجروب
        const botId = client.info.wid._serialized;
        const participants = chat.participants;
        const botParticipant = participants.find(p => p.id._serialized === botId);

        if (!botParticipant || !botParticipant.isAdmin) {
            return msg.reply('لازم أكون أدمن في الجروب عشان أقدر أنفذ الأمر دة.');
        }

        // منع طرد البوت نفسه
        if (targetId === botId) {
            return msg.reply('مش هطرد نفسي 😅');
        }

        try {
            await chat.removeParticipants([targetId]);
            msg.reply('✅ تم الطرد بنجاح.');
        } catch (err) {
            console.error(err);
            msg.reply('❌ حصل خطأ، يمكن البوت مش أدمن أو الشخص غير موجود.');
        }
    }
};
