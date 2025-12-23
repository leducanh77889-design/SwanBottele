const TelegramBot = require("node-telegram-bot-api");
const axios = require("axios");

const TOKEN = process.env.BOT_TOKEN;
const bot = new TelegramBot(TOKEN, { polling: true });

console.log("🤖 Bot đang chạy...");

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;

  try {
    const res = await axios.get("https://ipinfo.io/json", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile Safari/604.1"
      }
    });

    bot.sendMessage(
      chatId,
      `📱 User-Agent: iPhone\n🌍 IP: ${res.data.ip}\n🏳️ Country: ${res.data.country}`
    );
  } catch (e) {
    bot.sendMessage(chatId, "❌ Lỗi gọi API");
  }
});
