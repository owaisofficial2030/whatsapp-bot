const express = require("express");
const { Client, LocalAuth } = require("whatsapp-web.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("WhatsApp Bot Running ✅");
});

const client = new Client({
  authStrategy: new LocalAuth()
});

client.on("qr", (qr) => {
  console.log("QR CODE:");
  console.log(qr);
});

client.on("ready", () => {
  console.log("Bot Ready ✅");
});

client.on("message", async (message) => {
  const msg = message.body.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello")) {
    await message.reply("Assalamualaikum! Welcome to AL ASR MINI MART 😊");
  } 
  else if (msg.includes("price")) {
    await message.reply("Kis product ki price chahiye?");
  } 
  else {
    await message.reply("Aap kya order karna chahte hain? 😊");
  }
});

client.initialize();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
