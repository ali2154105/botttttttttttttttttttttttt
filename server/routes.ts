import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { startDiscordBot, client } from "./discord-bot";
import fetch from "node-fetch";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/", (req, res) => {
    const botStatus = client.isReady() ? 'online' : 'offline';
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Discord Game Bot</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              margin: 0;
              background: linear-gradient(135deg, #5865F2 0%, #3b4cc5 100%);
              color: white;
            }
            .container {
              text-align: center;
            }
            .status {
              display: inline-block;
              width: 12px;
              height: 12px;
              border-radius: 50%;
              margin-right: 8px;
              background: ${botStatus === 'online' ? '#3ba55c' : '#ed4245'};
            }
            h1 { margin: 0 0 20px 0; }
            .info { opacity: 0.9; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>🎮 Discord Game Bot</h1>
            <p><span class="status"></span>Bot Status: ${botStatus}</p>
            <p class="info">The bot is running and monitoring Discord servers</p>
          </div>
        </body>
      </html>
    `);
  });

  app.get("/api/status", (req, res) => {
    res.json({
      status: client.isReady() ? 'online' : 'offline',
      uptime: client.uptime,
      guilds: client.guilds.cache.size,
    });
  });

  app.get("/api/games", async (req, res) => {
    const games = await storage.getGames();
    res.json(games);
  });

  startDiscordBot();

  setInterval(() => {
    fetch("https://discord.com/api/gateway")
      .then(() => console.log("🟢 Keeping bot alive"))
      .catch(() => console.log("🔴 Ping failed"));
  }, 5 * 60 * 1000);

  const httpServer = createServer(app);
  return httpServer;
}
