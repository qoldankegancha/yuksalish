// commands/reset.js

// faqat adminlar uchun
const ADMINS = [@ibrokhimov_org, 8138008398 /* sizning ID */];

if (!ADMINS.includes(user.telegramid)) {
  Bot.sendMessage("❌ Sizda bu buyruqni ishlatish uchun huquq yoʻq.");
} else {
  let users = Bot.getProperty("users");
  for (let id in users) {
    users[id].points = 0;
    users[id].credited = false;
    // kanal a'zo bayroqlarini ham olib tashlash
    let channels = Bot.getProperty("channels");
    for (let ch of channels) {
      Bot.removeProperty(`joined_${ch}_${id}`);
    }
  }
  Bot.setProperty("users", users, "json");
  Bot.sendMessage("🔄 Barcha ballar va referal ma’lumotlari tiklandi.");
}
