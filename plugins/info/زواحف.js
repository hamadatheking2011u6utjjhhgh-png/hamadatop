const handler = async (m, { conn }) => {
    if (!m.isGroup) return m.reply("❌ هذا الأمر للجروبات فقط");

    const group = await conn.groupMetadata(m.chat);
    const participants = group.participants.filter(p => 
        p.id !== conn.user?.jid && p.id !== conn.user?.id
    );

    if (participants.length < 2) return m.reply("❌ مفيش أعضاء كفاية في الجروب!");

    // اختيار عشوائي لاتنين مختلفين
    const shuffled = participants.sort(() => Math.random() - 0.5);
    const person1 = shuffled[0].id;
    const person2 = shuffled[1].id;

    const num1 = person1.split("@")[0];
    const num2 = person2.split("@")[0];

    const زواحف = [
        "سلحفاة", "تمساح", "ضب", "ورل", "حرباء",
        "أفعى", "سحلية", "غكو", "تنين ملتحي", "إيغوانا"
    ];

    const z1 = زواحف[Math.floor(Math.random() * زواحف.length)];
    let z2;
    do {
        z2 = زواحف[Math.floor(Math.random() * زواحف.length)];
    } while (z2 === z1);

    const text = `🦎 *عالم الزواحف* 🐊\n\n` +
        `@${num1} هذا ${z1} 🦎\n` +
        `@${num2} هذا ${z2} 🐊\n\n` +
        `✅ هذا ${z1} مناسب لهذا ${z2} 😂`;

    await conn.sendMessage(m.chat, {
        text: text,
        mentions: [person1, person2]
    }, { quoted: m });
};

handler.command = ["زواحف", "reptiles"];
handler.usage = ["زواحف"];
handler.category = "fun";
handler.group = true;
export default handler;
