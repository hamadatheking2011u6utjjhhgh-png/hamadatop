import { Client } from 'meowsab';
import { group, access } from "./system/control.js";
import UltraDB from "./system/UltraDB.js";
import sub from './sub.js';

/* =========== Client ========== */
const client = new Client({
  phoneNumber: '201069865338', // Bot number
  prefix: [".", "/", "!"],
  fromMe: null, 
  owners: [
  // Owner 1
    { name: "mohamed", lid: "201038638609@lid", jid: "201069865338@s.whatsapp.net" },
  // Owner 2
    { name: "mohamed", lid: "201038638609@lid", jid: "201069865338@s.whatsapp.net" },
  // Owner 3
    { name: "mohamed", jid: "201038638609@s.whatsapp.net", lid: "201038638609@lid" },
  // Owner 4 
   { name: "mohamed", jid: "201038638609@s.whatsapp.net", lid: "201069865338@lid" }
  ],
  settings: { noWelcome: true },
  commandsPath: './plugins'
});

client.onGroupEvent(group);
client.onCommandAccess(access);

/* =========== Database ========== */
if (!global.db) {
    global.db = new UltraDB();
}

/* =========== Config ========== */
const { config } = client;
config.info = { 
  nameBot: "hamadatop", 
  nameChannel: "hamadatop ✦", 
  idChannel: "120363407852524462@newsletter",
  urls: {
    repo: "https://github.com/deveni0/Pomni-AI",
    api: "https://emam-api.web.id",
    channel: "https://whatsapp.com/channel/0029VaQim2bAu3aPsRVaDq3v"
  },
  copyright: { 
    pack: 'EL POP', 
    author: 'D7'
  },
  images: [
    "https://qu.ax/x/nEyra.jpg",
    "https://qu.ax/x/1XCKu.jpg",
    "https://qu.ax/x/6XvLa.jpg"
  ]
};

/* =========== Start ========== */
client.start();

setTimeout(async () => {
if (client.commandSystem) { 
sub(client)
  }
}, 2000);


/* =========== Catch Errors ========== */
process.on('uncaughtException', (e) => {
    if (e.message.includes('rate-overlimit')) {}
});

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err)
});


/* 
=========== Memory Monitor ========== 

setInterval(() => {
    const used = process.memoryUsage().rss / 1024 / 1024
    if (used > 800) {
        console.log(`🔄 Bot memory full (${used.toFixed(1)}MB), restarting...`)
        process.exit(1) 
    }
}, 300_000) 

*/