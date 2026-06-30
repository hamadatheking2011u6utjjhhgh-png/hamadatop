const handler = async (m) => {
  await m.reply("اتكلم زي رجالة 🤨🤨");
};

handler.command = ["يب"];
handler.category = "custom";
export default handler;
