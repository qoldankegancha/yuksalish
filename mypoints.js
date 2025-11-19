// commands/mypoints.js

let users = Bot.getProperty("users");
let info = users[user.telegramid];
if (!info) {
  Bot.sendMessage("Siz hali roʻyxatdan oʻtmadingiz. /start yozing.");
} else {
  Bot.sendMessage(`📊 Sizda ${info.points} ball bor.\nSizning kodingiz: ${info.code}`);
}
