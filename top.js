// commands/top.js

let users = Bot.getProperty("users");
let arr = [];

for (let id in users) {
  arr.push({ id: id, points: users[id].points, code: users[id].code });
}

// Sort qilish bo‘yicha
arr.sort((a, b) => b.points - a.points);

let top10 = arr.slice(0, 10);
let msg = "🏆 Top refererlar:\n";
for (let u of top10) {
  msg += `Kode: ${u.code} — ${u.points} ball\n`;
}

Bot.sendMessage(msg);
