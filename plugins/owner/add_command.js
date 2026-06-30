/*
  أمر "امر اضف" - إضافة أوامر جديدة ديناميكيًا (للأونرز فقط)
  الاستخدام: .امر اضف [اسم_الأمر] [الرد]
  مثال: .امر اضف هلا اهلا وسهلا بيك معانا
*/

import fs from 'fs';
import path from 'path';

const commandsFolder = path.join(process.cwd(), 'plugins', 'custom');

const handler = async (m, { conn, bot, text }) => {
  try {
    const isBotOwner = (userId) => {
      if (!bot.config || !bot.config.owners) return false;
      return bot.config.owners.some(owner =>
        owner.jid === userId || owner.lid === userId
      );
    };

    if (!isBotOwner(m.sender)) {
      return m.reply("❌ الأمر ده للمطورين بس");
    }

    if (!text) {
      return m.reply("❌ الاستخدام الصحيح:\n.امر اضف [اسم_الأمر] [الرد]");
    }

    const args = text.trim().split(/\s+/);
    const action = args[0]?.toLowerCase();

    if (action !== 'اضف' && action !== 'add') {
      return m.reply("❌ الاستخدام الصحيح:\n.امر اضف [اسم_الأمر] [الرد]");
    }

    if (args.length < 3) {
      return m.reply("❌ الاستخدام الصحيح:\n.امر اضف [اسم_الأمر] [الرد]");
    }

    const cmdName = args[1].toLowerCase();
    const cmdReply = args.slice(2).join(' ');

    if (!fs.existsSync(commandsFolder)) {
      fs.mkdirSync(commandsFolder, { recursive: true });
    }

    const filePath = path.join(commandsFolder, `${cmdName}.js`);

    if (fs.existsSync(filePath)) {
      return m.reply("❌ الأمر ده موجود بالفعل يا غالي");
    }

    const cmdTemplate = `const handler = async (m) => {
  await m.reply(${JSON.stringify(cmdReply)});
};

handler.command = [${JSON.stringify(cmdName)}];
handler.category = "custom";
export default handler;
`;

    fs.writeFileSync(filePath, cmdTemplate, 'utf-8');
    return m.reply(`✅ تم إضافة الأمر *.${cmdName}* بنجاح!\n\n⚠️ لازم تعيد تشغيل البوت عشان الأمر الجديد يتفعل`);

  } catch (error) {
    await m.reply("❌ " + error.message);
  }
};

handler.command = ["امر"];
handler.usage = ['امر اضف [اسم] [الرد]'];
handler.category = "admin";
export default handler;