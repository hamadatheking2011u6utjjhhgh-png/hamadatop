const handler = async (m, { conn, bot }) => {
    try {
        const isBotOwner = (userId) => {
            if (!bot.config || !bot.config.owners) return false;
            return bot.config.owners.some(owner =>
                owner.jid === userId || owner.lid === userId
            );
        };

        if (!isBotOwner(m.sender)) {
            return m.reply("❌ الأمر ده للمطورين بس");
        }

        if (!m.quoted) return m.reply("🌹 رد علي الرسالة اللي عايز تمسحها يا ذكي");

        await m.quoted.delete();

    } catch (error) {
        await m.reply("❌ " + error.message);
    }
};

handler.command = ["مسح"];
handler.usage = ['مسح'];
handler.category = "admin";
handler.botAdmin = true;

export default handler;