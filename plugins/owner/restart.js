const test = async (m, { conn, bot }) => {
  m.react("🟢")
  
  conn.msgUrl(m.chat, "هعمل رستارت عشان مطوري حد عنده مشكله 🤙❤️.", { 
    title: "𝐆𝐀𝐑𝐀 𝐁𝐎𝐓",
    body: "بوت جارا هو احدث وافضل بوت في التاريخ 🤙❤️",
    img: "https://qu.ax/x/1XCKu.jpg",
    big: false 
  });
  
  setTimeout(() => {
    bot.restart();
  }, 1000); 
};

test.usage = ["رستارت"]
test.category = "owner";
test.command = ["رستارت", "restart"];
test.owner = true;
export default test;