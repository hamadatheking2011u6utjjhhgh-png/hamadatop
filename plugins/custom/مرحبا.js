const handler = async (m) => {
  await m.reply("كيف يمكنني مساعدك");
};

handler.command = ["مرحبا"];
handler.category = "custom";
export default handler;
