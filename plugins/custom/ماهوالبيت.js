const handler = async (m) => {
  await m.reply("هو منزل يعيش في أسرة وعبارة عن صخور و اسمنت");
};

handler.command = ["ماهوالبيت"];
handler.category = "custom";
export default handler;
