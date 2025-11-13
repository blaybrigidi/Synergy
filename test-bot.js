import dotenv from "dotenv";
dotenv.config();

import TelegramBot from "node-telegram-bot-api";

const token = process.env.TELEGRAM_BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  console.log("Received /start from:", chatId);
  bot.sendMessage(chatId, "Hello! Test bot is working.");
});

bot.on("message", (msg) => {
  console.log("Received message:", msg.text, "from:", msg.chat.id);
});

console.log("Test bot running...");