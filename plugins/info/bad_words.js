/*
  أمر حماية من الشتايم
  - حط كلماتك المسيئة في القايمة BAD_WORDS تحت
  - أول مرة: تحذير 1 + حذف الرسالة
  - تاني مرة: تحذير 2 + حذف الرسالة
  - تالت مرة: طرد + حذف الرسالة
*/

const BAD_WORDS = [
  // "عرص",
  // "خول",
];

if (!global.badWordsWarns) global.badWordsWarns = {};

const handler = async (m, { conn }) => {};

handler.before = async (m, { conn, bot }) => {
  try {
    if (!m.isGroup) return;
    if (!m.text) return;
    if (BAD_WORDS.length === 0) return;

    const isBotOwner = (userId) => {
      if (!bot.config || !bot.config.owners) return false;
      return bot.config.owners.some(owner =>
        owner.jid === userId || owner.lid === userId
      );
    };

    if (isBotOwner(m.sender)) return;

    const text = m.text.toLowerCase();
    const found = BAD_WORDS.some(word => text.includes(word.toLowerCase()));
    if (!found) return;

    try { await m.delete(); } catch (e) {}

    const key = `${m.chat}_${m.sender}`;
    global.badWordsWarns[key] = (global.badWordsWarns[key] || 0) + 1;
    const count = global.badWordsWarns[key];

    if (count >= 3) {
      await conn.sendMessage(m.chat, {
        text: `🚫 @${m.sender.split('@')[0]} تم طردك بسبب تكرار الشتايم (3 مرات)`,
        mentions: [m.sender]
      });
      await conn.groupParticipantsUpdate(m.chat, [m.sender], 'remove');
      delete global.badWordsWarns[key];
    } else {
      await conn.sendMessage(m.chat, {
        text: `⚠️ @${m.sender.split('@')[0]} تحذير ${count}/3 من الشتايم، المرة الجاية هتتطرد`,
        mentions: [m.sender]
      });
    }

    return true;
  } catch (error) {
    console.error("❌ bad_words error:", error.message);
  }
};

handler.command = [];
handler.category = "admin";
handler.botAdmin = true;
export default handler;