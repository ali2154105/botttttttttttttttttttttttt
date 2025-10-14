// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// shared/schema.ts
import { z } from "zod";
var gameSchema = z.object({
  label: z.string(),
  value: z.string(),
  role: z.string(),
  emoji: z.string()
});
var defaultGames = [
  { label: "Among Us", value: "amongus", role: "Among Us", emoji: "\u{1F6F8}" },
  { label: "Call of Duty", value: "cod", role: "Call of Duty", emoji: "\u{1F52B}" },
  { label: "Overwatch", value: "overwatch", role: "Overwatch", emoji: "\u2694\uFE0F" },
  { label: "PUBG", value: "pubg", role: "PUBG", emoji: "\u{1F3F9}" },
  { label: "Minecraft", value: "minecraft", role: "Minecraft", emoji: "\u26CF\uFE0F" },
  { label: "Battlefield", value: "battlefield", role: "Battlefield", emoji: "\u{1F4A3}" },
  { label: "Valorant", value: "valorant", role: "Valorant", emoji: "\u{1F9E0}" },
  { label: "Left 4 Dead", value: "l4d", role: "Left 4 Dead", emoji: "\u{1F9DF}" },
  { label: "Rocket League", value: "rocket", role: "Rocket League", emoji: "\u{1F697}" },
  { label: "Fortnite", value: "fortnite", role: "Fortnite", emoji: "\u{1F3F0}" }
];

// server/storage.ts
var MemStorage = class {
  games;
  constructor() {
    this.games = [...defaultGames];
  }
  async getGames() {
    return this.games;
  }
};
var storage = new MemStorage();

// server/discord-bot.ts
import {
  Client,
  GatewayIntentBits,
  Partials,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  EmbedBuilder,
  MessageFlags,
  AttachmentBuilder,
  REST,
  Routes,
  SlashCommandBuilder
} from "discord.js";
import path from "path";
var client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});
var games = defaultGames.map((g) => ({
  label: `${g.emoji} ${g.label}`,
  value: g.value,
  role: g.role
}));
async function registerSlashCommands(clientId, token) {
  const commands = [
    new SlashCommandBuilder().setName("games").setDescription("Select your favorite game to get a role").toJSON()
  ];
  const rest = new REST().setToken(token);
  try {
    console.log("\u{1F504} Registering slash commands...");
    await rest.put(
      Routes.applicationCommands(clientId),
      { body: commands }
    );
    console.log("\u2705 Slash commands registered successfully!");
  } catch (error) {
    console.error("\u274C Error registering slash commands:", error);
  }
}
client.once("ready", async () => {
  console.log(`\u2705 Bot logged in as: ${client.user?.tag}`);
  if (client.user?.id && process.env.DISCORD_BOT_TOKEN) {
    await registerSlashCommands(client.user.id, process.env.DISCORD_BOT_TOKEN);
  }
});
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (message.content.toLowerCase() === "!games" || message.content.toLowerCase() === "games") {
    try {
      await message.delete();
    } catch (error) {
      console.log("Cannot delete message:", error);
    }
    const menu = new StringSelectMenuBuilder().setCustomId("game_select").setPlaceholder("\u0627\u062E\u062A\u0631 \u0644\u0639\u0628\u062A\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u{1F3AE}").addOptions(games.map((g) => ({ label: g.label, value: g.value })));
    const row = new ActionRowBuilder().addComponents(menu);
    const imagePath = path.join(process.cwd(), "attached_assets/stock_images/gaming_setup_with_co_74b3727f.jpg");
    const attachment = new AttachmentBuilder(imagePath);
    const embed = new EmbedBuilder().setTitle("\u{1F3AE} \u0627\u062E\u062A\u0631 \u0644\u0639\u0628\u062A\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629").setDescription("\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u0639\u0628\u0629 \u0627\u0644\u0644\u064A \u062A\u0644\u0639\u0628\u0647\u0627 \u0623\u0643\u062B\u0631 \u{1F525}\n\u0633\u064A\u0636\u0627\u0641 \u0644\u0643 \u0631\u062A\u0628\u0629 \u0627\u0644\u0644\u0639\u0628\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627.").setColor("#5865F2").setImage("attachment://gaming_setup_with_co_74b3727f.jpg");
    await message.channel.send({ embeds: [embed], components: [row], files: [attachment] });
  }
});
client.on("interactionCreate", async (interaction) => {
  if (interaction.isChatInputCommand() && interaction.commandName === "games") {
    const menu = new StringSelectMenuBuilder().setCustomId("game_select").setPlaceholder("\u0627\u062E\u062A\u0631 \u0644\u0639\u0628\u062A\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u{1F3AE}").addOptions(games.map((g) => ({ label: g.label, value: g.value })));
    const row = new ActionRowBuilder().addComponents(menu);
    const embed = new EmbedBuilder().setTitle("\u{1F3AE} \u0627\u062E\u062A\u0631 \u0644\u0639\u0628\u062A\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629").setDescription("\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u0639\u0628\u0629 \u0627\u0644\u0644\u064A \u062A\u0644\u0639\u0628\u0647\u0627 \u0623\u0643\u062B\u0631 \u{1F525}\n\u0633\u064A\u0636\u0627\u0641 \u0644\u0643 \u0631\u062A\u0628\u0629 \u0627\u0644\u0644\u0639\u0628\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627.").setColor("#5865F2");
    await interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
  }
});
client.on("interactionCreate", async (interaction) => {
  if (!interaction.isStringSelectMenu() || interaction.customId !== "game_select") return;
  try {
    const member = await interaction.guild.members.fetch(interaction.user.id);
    const selected = games.find((g) => g.value === interaction.values[0]);
    if (!selected) {
      await interaction.reply({ content: "\u274C \u062E\u0637\u0623: \u0627\u0644\u0644\u0639\u0628\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629.", flags: MessageFlags.Ephemeral });
      return;
    }
    const gameRoles = games.map((g) => g.role);
    await member.roles.remove(
      member.roles.cache.filter((r) => gameRoles.includes(r.name))
    );
    const role = interaction.guild.roles.cache.find((r) => r.name === selected.role);
    if (role) {
      await member.roles.add(role);
      await interaction.reply({ content: `\u2705 \u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \u0631\u062A\u0628\u0629 **${selected.role}** \u0625\u0644\u064A\u0643!`, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: `\u26A0\uFE0F \u0644\u0645 \u0623\u062C\u062F \u0631\u062A\u0628\u0629 \u0628\u0627\u0633\u0645 **${selected.role}** \u0628\u0627\u0644\u0633\u064A\u0631\u0641\u0631.`, flags: MessageFlags.Ephemeral });
    }
  } catch (error) {
    console.error("Error assigning game role:", error);
    const errorMsg = "\u274C \u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0625\u0639\u0637\u0627\u0621 \u0627\u0644\u0631\u062A\u0628\u0629. \u062A\u0623\u0643\u062F \u0623\u0646 \u0627\u0644\u0628\u0648\u062A \u064A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0631\u062A\u0628.";
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: errorMsg, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: errorMsg, flags: MessageFlags.Ephemeral });
    }
  }
});
function startDiscordBot() {
  const TOKEN = process.env.DISCORD_BOT_TOKEN;
  if (!TOKEN) {
    console.error("\u274C Error: DISCORD_BOT_TOKEN not found in environment variables");
    console.log("\u2139\uFE0F  Please set the DISCORD_BOT_TOKEN environment variable to start the bot");
    return;
  }
  client.login(TOKEN).catch((error) => {
    console.error("\u274C Failed to login to Discord:", error);
  });
}

// server/routes.ts
import fetch from "node-fetch";
async function registerRoutes(app2) {
  app2.get("/", (req, res) => {
    const botStatus = client.isReady() ? "online" : "offline";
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
              background: ${botStatus === "online" ? "#3ba55c" : "#ed4245"};
            }
            h1 { margin: 0 0 20px 0; }
            .info { opacity: 0.9; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>\u{1F3AE} Discord Game Bot</h1>
            <p><span class="status"></span>Bot Status: ${botStatus}</p>
            <p class="info">The bot is running and monitoring Discord servers</p>
          </div>
        </body>
      </html>
    `);
  });
  app2.get("/api/status", (req, res) => {
    res.json({
      status: client.isReady() ? "online" : "offline",
      uptime: client.uptime,
      guilds: client.guilds.cache.size
    });
  });
  app2.get("/api/games", async (req, res) => {
    const games2 = await storage.getGames();
    res.json(games2);
  });
  startDiscordBot();
  setInterval(() => {
    fetch("https://discord.com/api/gateway").then(() => console.log("\u{1F7E2} Keeping bot alive")).catch(() => console.log("\u{1F534} Ping failed"));
  }, 5 * 60 * 1e3);
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path3 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path2 from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      ),
      await import("@replit/vite-plugin-dev-banner").then(
        (m) => m.devBanner()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path2.resolve(import.meta.dirname, "client", "src"),
      "@shared": path2.resolve(import.meta.dirname, "shared"),
      "@assets": path2.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path2.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path2.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path3.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path3.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path3.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path4 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path4.startsWith("/api")) {
      let logLine = `${req.method} ${path4} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
