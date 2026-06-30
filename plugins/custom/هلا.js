const handler = async (m) => {
  await m.reply("اهلا وسهلا بيك معانا");
};

handler.command = ["هلا"];
handler.category = "custom";
export default handler;
