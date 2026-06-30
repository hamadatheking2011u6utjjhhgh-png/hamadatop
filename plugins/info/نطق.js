import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

const handler = async (m, { conn, args }) => {
    let text = args.join(" ");
    
    if (!text && m.quoted) {
        text = m.quoted.text || m.quoted.caption || "";
    }
    
    if (!text) return m.reply("⚠️ اكتب النص اللي عايز أقوله بعد الأمر\nمثال: .نطق أهلاً بالعالم");

    await m.reply("🔄 جاري تحويل النص لصوت...");

    const tmpFile = path.join('./tmp', `tts_${Date.now()}.mp3`);
    
    try {
        // استخدام edge-tts
        await execAsync(`edge-tts --voice ar-EG-SalmaNeural --text "${text.replace(/"/g, "'")}" --write-media ${tmpFile}`);
        
        const audio = fs.readFileSync(tmpFile);
        
        await conn.sendMessage(m.chat, {
            audio: audio,
            mimetype: 'audio/mp4',
            ptt: true
        }, { quoted: m });

        fs.unlinkSync(tmpFile);
    } catch (e) {
        console.error(e);
        await m.reply("❌ حصل خطأ أثناء تحويل النص");
        if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
    }
};

handler.command = ["نطق", "tts"];
handler.usage = ["نطق (النص)"];
handler.category = "tools";
export default handler;
