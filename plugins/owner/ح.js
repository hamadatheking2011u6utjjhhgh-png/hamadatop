import fs from 'fs';
import path from 'path';

const handler = async (m, { conn }) => {
    // لازم يكون رد على رسالة فيها كود
    let code = '';
    let fileName = '';

    if (m.quoted) {
        code = m.quoted.text || m.quoted.caption || '';
    }

    if (!code) return m.reply("⚠️ رد على رسالة فيها كود JS عشان أحفظه\n\nمثال:\n.ح اسم_الملف\n(رد على رسالة فيها الكود)");

    // اسم الملف من النص بعد الأمر
    const args = m.text?.split(' ').slice(1);
    fileName = args?.join('_')?.trim();

    if (!fileName) return m.reply("⚠️ اكتب اسم الملف بعد الأمر\nمثال: *.ح نكتة*");

    // إضافة .js لو مش موجودة
    if (!fileName.endsWith('.js')) fileName += '.js';

    const pluginsPath = './plugins/custom';

    // إنشاء فولدر custom لو مش موجود
    if (!fs.existsSync(pluginsPath)) {
        fs.mkdirSync(pluginsPath, { recursive: true });
    }

    const filePath = path.join(pluginsPath, fileName);

    try {
        fs.writeFileSync(filePath, code, 'utf8');
        await m.reply(`✅ *تم حفظ الملف بنجاح!*\n\n📁 *الاسم:* ${fileName}\n📂 *المسار:* ${filePath}\n\n🔄 ريستارت البوت عشان يشتغل الأمر الجديد`);
    } catch (e) {
        console.error(e);
        await m.reply(`❌ حصل خطأ أثناء الحفظ: ${e.message}`);
    }
};

handler.command = ["ح", "حفظ", "save"];
handler.usage = ["ح اسم_الملف (رد على كود)"];
handler.category = "owner";
handler.owner = true;
export default handler;
