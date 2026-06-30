const MENU_TIMEOUT = 120000;

const CATEGORIES = [
    [1,  'الادمـن',         'admins',   '👨🏻‍⚖️'],
    [2,  'الـ AI',          'ai',       '🤖'],
    [3,  'الـبــنـك',       'bank',     '💰'],
    [4,  'التـحـمـيـل',     'download', '📂'],
    [5,  'الالـعـاب',       'game',     '🎮'],
    [6,  'الـمـجـمـوعـات',  'group',    '🐞'],
    [7,  'الـمـلـصـقـات',   'sticker',  '🌄'],
    [8,  'الـادوات',        'tools',    '🚀'],
    [9,  'الـبـحـث',        'search',   '🌐'],
    [10, 'الـلـوجـوهـات',   'logo',     '🎡'],
    [11, 'الـمـعـلومـات',   'info',     '🗃️'],
    [12, 'الـمـطـوريـن',    'owner',    '🇩🇪'],
    [13, 'الـبـوتـات الفرعي','subs',    '♥️'],
    [14, 'الـالـقـاب',      'guild',    '🫯'],
    [15, 'الاصـوات',        'voices',   '📢'],
    [16, 'الـبـلـاجـنـز',   'plugins',  '🔌'],
];

const COMMANDS = {
    admins: [
        { cmd: 'كتم', desc: 'كتم عضو في الجروب' },
        { cmd: 'فك كتم', desc: 'فك كتم عضو' },
        { cmd: 'طرد', desc: 'طرد عضو من الجروب' },
        { cmd: 'ترقية', desc: 'ترقية عضو لادمن' },
        { cmd: 'تنزيل', desc: 'تنزيل رتبة ادمن' },
    ],
    ai: [
        { cmd: 'ai', desc: 'تكلم مع الذكاء الاصطناعي' },
        { cmd: 'gemini', desc: 'تكلم مع Gemini AI' },
        { cmd: 'imagine', desc: 'توليد صورة بالذكاء الاصطناعي' },
    ],
    bank: [
        { cmd: 'رصيد', desc: 'عرض رصيدك' },
        { cmd: 'تحويل', desc: 'تحويل رصيد لشخص' },
        { cmd: 'يومي', desc: 'مكافأة يومية' },
    ],
    download: [
        { cmd: 'يوتيوب', desc: 'تحميل فيديو من يوتيوب' },
        { cmd: 'تيكتوك', desc: 'تحميل فيديو من تيكتوك' },
        { cmd: 'انستا', desc: 'تحميل من انستغرام' },
        { cmd: 'mp3', desc: 'تحميل صوت من يوتيوب' },
    ],
    game: [
        { cmd: 'خمن', desc: 'لعبة التخمين' },
        { cmd: 'قاموس', desc: 'لعبة القاموس' },
        { cmd: 'نرد', desc: 'رمي النرد' },
        { cmd: 'عشوائي', desc: 'رقم عشوائي' },
        { cmd: 'زواحف', desc: 'لعبة الزواحف العشوائية' },
    ],
    group: [
        { cmd: 'فتح', desc: 'فتح الجروب' },
        { cmd: 'قفل', desc: 'قفل الجروب' },
        { cmd: 'مسح', desc: 'مسح رسالة' },
        { cmd: 'رابط', desc: 'جلب رابط الجروب' },
        { cmd: 'اعضاء', desc: 'عدد اعضاء الجروب' },
        { cmd: 'تقرير', desc: 'تقرير نشاط الجروب' },
    ],
    sticker: [
        { cmd: 'ستيكر', desc: 'تحويل صورة لستيكر' },
        { cmd: 'ستيكر gif', desc: 'تحويل gif لستيكر' },
        { cmd: 'صورة', desc: 'تحويل ستيكر لصورة' },
        { cmd: 'سرق', desc: 'سرقة ستيكر' },
    ],
    tools: [
        { cmd: 'ocr', desc: 'استخراج نص من صورة' },
        { cmd: 'togif', desc: 'تحويل فيديو لـ gif' },
        { cmd: 'tomp3', desc: 'تحويل فيديو لصوت' },
        { cmd: 'نطق', desc: 'تحويل نص لصوت' },
        { cmd: 'ترجمة', desc: 'ترجمة نص' },
    ],
    search: [
        { cmd: 'pinterest', desc: 'بحث في Pinterest' },
        { cmd: 'tiktok', desc: 'بحث في TikTok' },
    ],
    logo: [
        { cmd: 'textpro', desc: 'تصميم نص بـ TextPro' },
    ],
    info: [
        { cmd: 'ping', desc: 'سرعة استجابة البوت' },
        { cmd: 'ram', desc: 'استخدام الذاكرة' },
        { cmd: 'سؤال', desc: 'سؤال ثقافي' },
        { cmd: 'نكتة', desc: 'نكتة عشوائية' },
    ],
    owner: [
        { cmd: 'add', desc: 'اضافة شخص للجروب' },
        { cmd: 'ban', desc: 'حظر مستخدم' },
        { cmd: 'clean', desc: 'تنظيف الملفات المؤقتة' },
        { cmd: 'restart', desc: 'اعادة تشغيل البوت' },
        { cmd: 'join', desc: 'دخول جروب برابط' },
        { cmd: 'leave', desc: 'مغادرة جروب' },
        { cmd: 'إنذار', desc: 'انذار عضو (3 = طرد)' },
        { cmd: 'مطور_زعلان', desc: 'طرد عضو' },
        { cmd: 'ترحيب', desc: 'ترحيب بعضو' },
        { cmd: 'معلومات', desc: 'معلومات شخص' },
    ],
    subs: [
        { cmd: 'بوتات', desc: 'عرض البوتات الفرعية' },
        { cmd: 'اضافة بوت', desc: 'اضافة بوت فرعي' },
        { cmd: 'حذف بوت', desc: 'حذف بوت فرعي' },
        { cmd: 'احصائيات', desc: 'احصائيات البوت' },
    ],
    guild: [
        { cmd: 'لقب', desc: 'تعيين لقب لشخص' },
        { cmd: 'مسح لقب', desc: 'مسح لقب شخص' },
        { cmd: 'الالقاب', desc: 'عرض كل الالقاب' },
    ],
    voices: [
        { cmd: 'tts', desc: 'تحويل نص لصوت' },
        { cmd: 'صوت', desc: 'تغيير الصوت' },
    ],
    plugins: [
        { cmd: 'بلاجنات', desc: 'عرض البلاجنات' },
        { cmd: 'تفعيل', desc: 'تفعيل بلاجن' },
        { cmd: 'تعطيل', desc: 'تعطيل بلاجن' },
    ],
};

const getCat = n => CATEGORIES.find(c => c[0] === n);
if (!global.menus) global.menus = {};

const clean = () => {
    const now = Date.now();
    Object.keys(global.menus).forEach(k => {
        if (now - global.menus[k].time > MENU_TIMEOUT) delete global.menus[k];
    });
};

const getImg = (bot) => {
    const { images } = bot.config.info;
    return Array.isArray(images) ? images[Math.floor(Math.random() * images.length)] : images;
};

const context = (jid, img, botName) => ({
    mentionedJid: [jid],
    isForwarded: true,
    forwardingScore: 1,
    forwardedNewsletterMessageInfo: {
        newsletterJid: '120363407450718199@newsletter',
        newsletterName: 'EL POP channel',
        serverMessageId: 0
    },
    externalAdReply: {
        title: botName || "DA7OAM BOT",
        body: "بوت دحوام - اقوى بوت واتساب",
        thumbnailUrl: img,
        sourceUrl: '',
        mediaType: 1,
        renderLargerThumbnail: true
    }
});

const menu = async (m, { conn, bot }) => {
    clean();
    const img = getImg(bot);
    const botName = bot.config.info.nameBot;
    const now = new Date().toLocaleString('ar-EG');

    const half = Math.ceil(CATEGORIES.length / 2);
    const col1 = CATEGORIES.slice(0, half);
    const col2 = CATEGORIES.slice(half);

    let rows = '';
    for (let i = 0; i < half; i++) {
        const c1 = col1[i];
        const c2 = col2[i];
        const left  = c1 ? `${c1[3]} ${String(c1[0]).padStart(2,'0')} ~ ${c1[1]}` : '';
        const right = c2 ? `${c2[3]} ${String(c2[0]).padStart(2,'0')} ~ ${c2[1]}` : '';
        rows += `┃ ${left}\n`;
        if (right) rows += `┃ ${right}\n`;
    }

    const txt = `
┏━━━━━━━━━━━━━━━━━━┓
┃   🤖 *${botName}*
┣━━━━━━━━━━━━━━━━━━┫
${rows}┣━━━━━━━━━━━━━━━━━━┫
┃ 📅 *${now}*
┗━━━━━━━━━━━━━━━━━━┛
> ✏️ *رد على الرسالة برقم القسم*`.trim();

    const msg = await conn.sendMessage(m.chat, {
        text: txt,
        contextInfo: context(m.sender, img, botName)
    }, { quoted: m });

    global.menus[msg.key.id] = { chatId: m.chat, time: Date.now() };
};

menu.before = async (m, { conn, bot }) => {
    clean();
    const menuData = global.menus[m.quoted?.id];
    if (!menuData) return false;

    const cat = getCat(parseInt(m.text));
    if (!cat) {
        await conn.sendMessage(m.chat, { text: '❌ *اختار رقم صح من القائمة*' }, { quoted: m });
        return true;
    }

    const cmds = COMMANDS[cat[2]];
    if (!cmds?.length) {
        await conn.sendMessage(m.chat, { text: '❌ *القسم فاضي*' }, { quoted: m });
        return true;
    }

    delete global.menus[m.quoted.id];

    const img = getImg(bot);
    const botName = bot.config.info.nameBot;

    const cmdsList = cmds.map(c =>
        `┃ ${cat[3]} *.${c.cmd}*\n┃   ↳ ${c.desc}`
    ).join('\n┃\n');

    await conn.sendMessage(m.chat, {
        text: `
┏━━━━━━━━━━━━━━━━━━┓
┃ ${cat[3]} *قسم ${cat[1]}*
┣━━━━━━━━━━━━━━━━━━┫
┃
${cmdsList}
┃
┣━━━━━━━━━━━━━━━━━━┫
┃ 🤖 *${botName}*
┗━━━━━━━━━━━━━━━━━━┛`.trim(),
        contextInfo: context(m.sender, img, botName)
    }, { quoted: m });

    return true;
};

menu.command = ['اوامر', 'الاوامر', 'القائمة', 'قائمة', 'menu'];
export default menu;
