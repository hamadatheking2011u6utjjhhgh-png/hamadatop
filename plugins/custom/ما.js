const handler = async (m) => {
  await m.reply("هو البيت هو منزل طبيعي جدا");
};

handler.command = ["ما"];
handler.category = "custom";
export default handler;
