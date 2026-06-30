const handler = async (m, { conn }) => {
  // مفيش أمر أساسي هنا، الرد بيتم من خلال before فقط
};

handler.before = async (m, { conn }) => {
  if (!m.text) return;

  const text = m.text.trim().toLowerCase();
  if (text !== "بوت") return;

  await m.reply("عيون بوت");
  return true;
};

handler.command = [];
handler.category = "fun";
export default handler;