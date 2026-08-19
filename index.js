const { Client, GatewayIntentBits, ActivityType } = require("discord.js");

const token = process.env.DISCORD_TOKEN;

if (!token) {
  console.error("❌ Chưa có DISCORD_TOKEN trong Environment Variables.");
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`✅ Bot đã online: ${client.user.tag}`);

  client.user.setPresence({
    status: "online",
    activities: [
      {
        name: "Discord 24/7",
        type: ActivityType.Playing
      }
    ]
  });

  console.log("🎮 Trạng thái: Playing Discord 24/7");
});

client.on("error", (error) => {
  console.error("Discord client error:", error);
});

process.on("unhandledRejection", (error) => {
  console.error("Unhandled rejection:", error);
});

client.login(token);
