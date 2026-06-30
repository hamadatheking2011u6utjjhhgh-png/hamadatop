import axios from 'axios';

const geminiSessions = {};

let handler = async (m, { conn, text, usedPrefix, command }) => {
    if (!text) {
        return m.reply(`📌 *الاستخدام:*\n${usedPrefix + command} <سؤالك>\n\n💡 *مثال:*\n${usedPrefix + command} ما هو الذكاء الاصطناعي؟\n\n🔄 *لإعادة تعيين المحادثة:*\n${usedPrefix + command} إعادة`);
    }

    const userId = m.sender;

    if (text.trim().toLowerCase() === 'إعادة' || text.trim().toLowerCase() === 'reset') {
        delete geminiSessions[userId];
        await m.react('✅');
        return m.reply(`🔄 *تم إعادة تعيين المحادثة بنجاح!*\nيمكنك بدء محادثة جديدة مع Gemini.`);
    }

    await m.react('⏳');

    try {
        const sessionId = geminiSessions[userId] || null;
        const apiUrl = `https://johan-vex-apis.vercel.app/api/ai/gemini?prompt=${encodeURIComponent(text)}${sessionId ? `&session_id=${sessionId}` : ''}`;
        const response = await axios.get(apiUrl, { timeout: 60000 });

        if (!response.data?.success) {
            throw new Error(response.data?.error || 'فشل الحصول على رد');
        }

        const reply = response.data.reply || 'عذراً، لم أستطع توليد رد.';
        const newSessionId = response.data.session_id;

        if (newSessionId) {
            geminiSessions[userId] = newSessionId;
        }

        if (reply.length > 4000) {
            const parts = reply.match(/[\s\S]{1,4000}/g) || [];
            for (const part of parts) {
                await m.reply(part);
            }
        } else {
            await m.reply(`🤖 *Gemini AI:*\n\n${reply}`);
        }

        await m.react('✅');
    } catch (error) {
        console.error(error);
        await m.react('❌');
        await m.reply(`❌ حدث خطأ: ${error.message}`);
    }
};

handler.help = ['جيمناي <سؤال>'];
handler.tags = ['ai'];
handler.command = /^(جيمناي|gemini|جيمي)$/i;
handler.limit = 3;
export default handler;
