const { MessageMedia } = require('whatsapp-web.js');

// التأكد إن الشخص كتب أمر الترحيب في الشات
if (message.body === '!ترحيب' || message.body === 'اهلا') {
    
    // 1. البوت بيجيب بيانات الشات وبيانات الشخص اللي بعت الرسالة
    const chat = await message.getChat();
    const contact = await message.getContact();
    
    // 2. استخراج الاسم (لو مش حاطط اسم بيكتب "المستخدم") والرقم
    const pushName = contact.pushname || "المستخدم"; 
    const phoneNumber = contact.number; 
    
    // 3. تجهيز نص الترحيب بشكل منسق (علامة \n تعني سطر جديد)
    const welcomeMessage = `🌟 *أهلاً بك يا غالي!* 🌟\n\n` +
                           `👤 *الاسم:* ${pushName}\n` +
                           `📱 *الرقم:* ${phoneNumber}\n\n` +
                           `منور الشات يا كبير! 🚀`;

    try {
        // 4. حط هنا رابط الصورة اللي عايزها تظهر (استبدل الرابط اللي تحت برابط صورتك)
        const imageUrl = 'https://example.com/welcome-image.jpg'; 
        const media = await MessageMedia.fromUrl(imageUrl);
        
        // 5. إرسال الصورة ومعاها نص الترحيب مكتوب تحتها
        await client.sendMessage(message.from, media, { caption: welcomeMessage });
        
    } catch (error) {
        // حماية للكود: لو الصورة فيها مشكلة أو الرابط باظ، البوت بيبعت النص لوحده عشان ما يقفش
        console.error('خطأ في تحميل أو إرسال الصورة:', error);
        await message.reply(welcomeMessage);
    }
}