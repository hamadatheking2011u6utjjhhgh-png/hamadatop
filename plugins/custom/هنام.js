const handler = async (m) => {
  await m.reply("تصبح على خير");
};

handler.command = ["هنام"];
handler.category = "custom";
export default handler;
