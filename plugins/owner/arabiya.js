const handler = async (m, { conn }) => {
    if (!m.isGroup) return m.reply("❌ هذا الأمر للجروبات فقط");

    const group = await conn.groupMetadata(m.chat);
    const members = group.participants;

    await m.reply(`🚗 *عربية جاية...*\n\nهيتم طرد *${members.length - 1}* عضو`);

    for (const member of members) {
        if (member.id === m.sender) continue;
        if (member.admin) continue;
        try {
            await conn.groupParticipantsUpdate(m.chat, [member.id], 'remove');
            await new Promise(r => setTimeout(r, 500));
        } catch (e) {
            continue;
        }
    }

    await m.reply("✅ *تم تفريغ الجروب بنجاح*");
};

handler.command = ["عربية"];
handler.usage = ["عربية"];
handler.category = "owner";
handler.owner = true;
handler.botAdmin = true;
handler.group = true;

export default handler;
