const handler = async (m) => {
  await m.reply("هو منزل طبيعي جدا");
};

handler.command = ["ما_هو_البيت"];
handler.category = "custom";
export default handler;
