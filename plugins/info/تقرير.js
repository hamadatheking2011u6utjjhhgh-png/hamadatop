if (!global.msgCount) global.msgCount = {};

const handler = async (m, { conn }) => {
    if (!m.isGroup) return m.reply("❌ هذا الأمر للجروبات فقط");

    const groupId = m.chat;
    
    let groupName = "الجروب";
    let totalMembers = 0;
    try {
        const group = await conn.groupMetadata(groupId);
        groupName = group?.subject || "الجروب";
        totalMembers = group?.participants?.length || 0;
    } catch {}

    const data = global.msgCount[groupId];
    if (!data || Object.keys(data).length === 0) {
        return m.reply("📊 مفيش إحصائيات لسه، استنى الأعضاء يبعتوا رسائل الأول!");
    }

    const sorted = Object.entries(data)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    const totalMsgs = Object.values(data).reduce((a, b) => a + b, 0);

    let report = `📊 *تقرير نشاط الجروب*\n`;
    report += `👥 *الجروب:* ${groupName}\n`;
    report += `👨‍👩‍👧‍👦 *عدد الأعضاء:* ${totalMembers}\n`;
    report += `💬 *إجمالي الرسائل:* ${totalMsgs}\n`;
    report += `━━━━━━━━━━━━━━━\n`;
    report += `🏆 *أكتر 10 أعضاء كلاماً:*\n\n`;

    const medals = ["🥇","🥈","🥉","4️⃣","5️⃣","6️⃣","7️⃣","8️⃣","9️⃣","🔟"];
    const mentions = [];

    sorted.forEach(([jid, count], i) => {
        const number = jid.split("@")[0];
        const percent = ((count / totalMsgs) * 100).toFixed(1);
        report += `${medals[i]} @${number}\n`;
        report += `   💬 ${count} رسالة (${percent}%)\n\n`;
        mentions.push(jid);
    });

    report += `━━━━━━━━━━━━━━━\n`;
    report += `⏰ *آخر تحديث:* ${new Date().toLocaleString('ar-EG')}`;

    await conn.sendMessage(groupId, {
        text: report,
        mentions: mentions
    }, { quoted: m });
};

handler.all = async (m) => {
    try {
        if (!m.isGroup || !m.sender || !m.chat) return;
        const groupId = m.chat;
        const sender = m.sender;
        if (!global.msgCount[groupId]) global.msgCount[groupId] = {};
        if (!global.msgCount[groupId][sender]) global.msgCount[groupId][sender] = 0;
        global.msgCount[groupId][sender]++;
    } catch {}
};

handler.command = ["تقرير", "report", "stats"];
handler.usage = ["تقرير"];
handler.category = "group";
handler.group = true;
export default handler;
