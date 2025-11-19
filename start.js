// commands/start.js

// Bu kiritma - yangi boshlanganda va referal kod bilan

let users = Bot.getProperty("users"); // Barcha foydalanuvchilar ma’lumotlari (JSON object)
let userId = user.telegramid;

if (!users[userId]) {
  // Agar foydalanuvchi yangi bo‘lsa, uni yarat
  users[userId] = {
    referrer: null,
    code: Math.random().toString(36).substring(2, 10), // random kod
    points: 0,
    credited: false
  };
  Bot.setProperty("users", users, "json");
  
  Bot.sendMessage("👋 Assalomu alaykum! Botga xush kelibsiz.");
} else {
  Bot.sendMessage("😊 Salom! Siz allaqachon roʻyxatdasiz.");
}

// Agar /start bilan param (referal kodi) yuborilgan bo‘lsa:
if (params && params[0]) {
  let ref = params[0];
  // topilgan referer
  let refEntry = Object.entries(users).find(([id, info]) => info.code == ref);
  
  if (refEntry) {
    let [refId, refInfo] = refEntry;
    if (refId != userId && !users[userId].referrer) {
      users[userId].referrer = refId;
      Bot.setProperty("users", users, "json");
    }
  }
}

// Endi kanal a’zolikni tekshirish
// CHANNELS — kerakli kanallar roʻyxati, masalan Bot.getProperty’da saqlanadi
let channels = Bot.getProperty("channels"); 
if (!channels) {
  // Agar hali kanal roʻyxati bor‑bolmasa, misol tariqasida qoʻshing:
  channels = ["qoldan_kegancha", "quuicks"];
  Bot.setProperty("channels", channels, "json");
}

let allOk = true;
for (let ch of channels) {
  Api.getChatMember({
    chat_id: "@" + ch,
    user_id: userId,
    on_result: `/onCheckJoin?ch=${ch}`
  });
  allOk = false; // biz natijani keyingi cmd da kutamiz
}

// Agar kanal roʻyxati bo‘lmasa yoki tekshiruv ketmagan bo‘lsa:
if (allOk) {
  sendReferralLink();
}

// Funksiya: foydalanuvchiga referal havolani yuborish
function sendReferralLink() {
  let code = users[userId].code;
  let link = `https://t.me/${Bot.name}?start=${code}`;
  Bot.sendMessage(`🔗 Sizning referal havolangiz:\n${link}`);
}

// Yakun: foydalanuvchilar ma’lumotini yangilab qoʻyish
Bot.setProperty("users", users, "json");
