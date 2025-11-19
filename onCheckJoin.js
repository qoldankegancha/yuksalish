// commands/onCheckJoin.js

// params: `ch` — qaysi kanalni tekshiryapmiz
let channel = request.data.ch;
let result = options.result; // getChatMember natijasi
let status = result.status;

let users = Bot.getProperty("users");
let userId = user.telegramid;

if (["member", "administrator", "creator"].includes(status)) {
  // Agar user kanalga a'zo bo'lsa
  // Endi tekshirish uchun barcha kanallar toʻliq a'zo ekanligi kerak
  let channels = Bot.getProperty("channels");
  let joinedAll = true;
  for (let ch of channels) {
    let prop = `joined_${ch}_${userId}`;
    if (!Bot.getProperty(prop)) {
      joinedAll = false;
      break;
    }
  }
  
  // Agar birinchi kanal uchun bo‘lsa — belgilaymiz
  Bot.setProperty(`joined_${channel}_${userId}`, true, "boolean");
  
  // Agar hozir barcha kerakli kanallar a'zosiga toʻgʻri kelsa:
  joinedAll = true;
  for (let ch of channels) {
    if (!Bot.getProperty(`joined_${ch}_${userId}`)) {
      joinedAll = false;
      break;
    }
  }
  
  if (joinedAll) {
    // Ball berish
    let info = users[userId];
    if (info.referrer && !info.credited) {
      let refId = info.referrer;
      users[refId].points += 1;
      info.credited = true;
      Bot.setProperty("users", users, "json");
      
      Bot.sendMessage(refId, `🎉 Siz +1 ball oldingiz! ${user.first_name} kanallarga qoʻshildi.`);
      Bot.sendMessage(userId, "✅ Doʻstingiz qoʻshilishi muvaffaqiyatli qayd qilindi!");
    }
    sendReferralLink();
  } else {
    // Hali hamma kanalga a'zo emas
    Bot.sendMessage(userId, `❗ Iltimos, qolgan kanallarga ham qo‘shiling: @${channels.join(', @')}`);
  }
} else {
  // Agar a‘zo bo‘lmasa:
  Bot.sendMessage(userId, `❌ Siz @${channel} kanaliga hozirda a'zo emassiz. Iltimos qo'siling.`);
}

// referal havola yuboruvchi funksiya
function sendReferralLink() {
  let code = users[userId].code;
  let link = `https://t.me/${Bot.name}?start=${code}`;
  Bot.sendMessage(userId, `🔗 Sizning referal havolangiz:\n${link}`);
}
