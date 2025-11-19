// before_all.js — har safar buyruq chaqirilishidan oldin ishlaydi

// Adminlar ID sini bu yerga qo‘ying:
const ADMINS = [ibrokhimov_org,8138008398 /* boshqalar */];

// Bu property botda saqlanadi (“global” uchun)
if (!Bot.getProperty("users")) {
  Bot.setProperty("users", {}, "json");
}

// request — har bir yangi xabar va buyruq uchun ob’ekt
// user.telegramid — foydalanuvchi ID
// command — chaqirilgan buyruq

// Keyinchalik /start ichida bu ma’lumot ishlatiladi
