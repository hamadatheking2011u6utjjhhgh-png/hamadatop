// لعبة اكس أو (Tic-Tac-Toe) بين عضوين
// الاستخدام: .اكسو  -> أول حد يبعتها يفضل في الانتظار، وأول حد تاني يبعتها يبدأ معاه اللعب
// كل لاعب يبعت رقم من 1 لـ 9 لاختيار الخلية في دوره

const EMPTY = '➖';
const SYMBOLS = { X: '❌', O: '⭕' };
const GAME_TIMEOUT = 5 * 60 * 1000; // 5 دقايق بدون رد = انتهاء اللعبة

if (!global.xoGames) global.xoGames = {};
if (!global.xoWaiting) global.xoWaiting = {};

const cleanOld = () => {
    const now = Date.now();
    Object.keys(global.xoGames).forEach(chat => {
        if (now - global.xoGames[chat].time > GAME_TIMEOUT) delete global.xoGames[chat];
    });
    Object.keys(global.xoWaiting).forEach(chat => {
        if (now - global.xoWaiting[chat].time > GAME_TIMEOUT) delete global.xoWaiting[chat];
    });
};

const renderBoard = (board) => {
    const cells = board.map((v, i) => (v === null ? `${i + 1}️⃣` : SYMBOLS[v]));
    return [
        cells.slice(0, 3).join(' '),
        cells.slice(3, 6).join(' '),
        cells.slice(6, 9).join(' '),
    ].join('\n');
};

const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];

const checkWinner = (board) => {
    for (const line of WIN_LINES) {
        const [a, b, c] = line;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    if (board.every(c => c !== null)) return 'draw';
    return null;
};

const context = (jid, img) => ({
    mentionedJid: [jid],
    isForwarded: true,
    forwardingScore: 1,
    forwardedNewsletterMessageInfo: {
        newsletterJid: '120363407450718199@newsletter',
        newsletterName: 'EL POP channel',
        serverMessageId: 0
    },
    externalAdReply: {
        title: "DA7OAM BOT",
        body: "بوت دحوام - اقوى بوت واتساب",
        thumbnailUrl: img,
        sourceUrl: '',
        mediaType: 1,
        renderLargerThumbnail: true
    }
});

const getImg = (bot) => {
    const { images } = bot.config.info;
    return Array.isArray(images) ? images[Math.floor(Math.random() * images.length)] : images;
};

const xo = async (m, { conn, bot }) => {
    cleanOld();

    const chat = m.chat;

    // فيه لعبة شغالة في الجروب ده
    if (global.xoGames[chat]) {
        await conn.sendMessage(chat, {
            text: '*❌ فيه لعبة اكس أو شغالة في الجروب ده بالفعل*'
        }, { quoted: m });
        return;
    }

    // مفيش لاعب أول لسه واقف بينتظر
    if (!global.xoWaiting[chat]) {
        global.xoWaiting[chat] = { player: m.sender, time: Date.now() };
        await conn.sendMessage(chat, {
            text: `*🎮 ${SYMBOLS.X} بدأ لعبة اكس أو وفي انتظار لاعب تاني*\n> *اكتب .اكسو عشان تلعب معاه*`,
            contextInfo: context(m.sender, getImg(bot))
        }, { quoted: m });
        return;
    }

    // نفس الشخص اللي بينتظر مش يقدر يلعب مع نفسه
    if (global.xoWaiting[chat].player === m.sender) {
        await conn.sendMessage(chat, {
            text: '*⚠️ انت بالفعل في انتظار لاعب تاني، محتاج حد غيرك يلعب معاك*'
        }, { quoted: m });
        return;
    }

    // اللاعب التاني دخل، تبدأ اللعبة
    const playerX = global.xoWaiting[chat].player;
    const playerO = m.sender;
    delete global.xoWaiting[chat];

    global.xoGames[chat] = {
        board: Array(9).fill(null),
        playerX,
        playerO,
        turn: 'X',
        time: Date.now(),
    };

    const game = global.xoGames[chat];

    await conn.sendMessage(chat, {
        text: `*🎮 بدأت اللعبة!*\n\n${SYMBOLS.X} @${playerX.split('@')[0]}\n${SYMBOLS.O} @${playerO.split('@')[0]}\n\n${renderBoard(game.board)}\n\n> *دور ${SYMBOLS.X} @${playerX.split('@')[0]}، ابعت رقم من 1 لـ 9*`,
        mentions: [playerX, playerO],
        contextInfo: context(m.sender, getImg(bot))
    }, { quoted: m });
};

// قبل أي رسالة، نفحص هل هي رقم خلية لمباراة شغالة في الجروب ده
xo.before = async (m, { conn, bot }) => {
    cleanOld();

    const chat = m.chat;
    const game = global.xoGames[chat];
    if (!game) return false;

    const text = (m.text || '').trim();
    if (!/^[1-9]$/.test(text)) return false; // مش رقم خلية، سيب الرسالة تكمل لباقي البوت

    const currentPlayer = game.turn === 'X' ? game.playerX : game.playerO;

    if (m.sender !== currentPlayer) return false; // مش دوره، اتجاهل بصمت

    const cellIndex = parseInt(text) - 1;

    if (game.board[cellIndex] !== null) {
        await conn.sendMessage(chat, {
            text: '*❌ الخلية دي محجوزة، اختار رقم تاني*'
        }, { quoted: m });
        return true;
    }

    game.board[cellIndex] = game.turn;
    game.time = Date.now();

    const result = checkWinner(game.board);

    if (result === 'draw') {
        await conn.sendMessage(chat, {
            text: `*${renderBoard(game.board)}*\n\n*🤝 تعادل! اللوحة اتملت بدون فايز*`,
            contextInfo: context(m.sender, getImg(bot))
        }, { quoted: m });
        delete global.xoGames[chat];
        return true;
    }

    if (result === 'X' || result === 'O') {
        const winnerId = result === 'X' ? game.playerX : game.playerO;
        await conn.sendMessage(chat, {
            text: `*${renderBoard(game.board)}*\n\n*🏆 فاز ${SYMBOLS[result]} @${winnerId.split('@')[0]}!*`,
            mentions: [winnerId],
            contextInfo: context(m.sender, getImg(bot))
        }, { quoted: m });
        delete global.xoGames[chat];
        return true;
    }

    // اللعبة مستمرة، الدور يتقلب
    game.turn = game.turn === 'X' ? 'O' : 'X';
    const nextPlayer = game.turn === 'X' ? game.playerX : game.playerO;

    await conn.sendMessage(chat, {
        text: `*${renderBoard(game.board)}*\n\n> *دور ${SYMBOLS[game.turn]} @${nextPlayer.split('@')[0]}، ابعت رقم من 1 لـ 9*`,
        mentions: [nextPlayer],
        contextInfo: context(m.sender, getImg(bot))
    }, { quoted: m });

    return true;
};

xo.command = ['اكسو', 'اكس او', 'xo'];
export default xo;
