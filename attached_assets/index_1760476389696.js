const { 
  Client, 
  GatewayIntentBits, 
  Partials, 
  ActionRowBuilder, 
  StringSelectMenuBuilder, 
  EmbedBuilder,
  MessageFlags,
  AttachmentBuilder
} = require('discord.js');
const express = require('express');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds, 
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

// 🎮 قائمة الألعاب والرتب
const games = [
  { label: '🛸 Among Us', value: 'amongus', role: 'Among Us' },
  { label: '🔫 Call of Duty', value: 'cod', role: 'Call of Duty' },
  { label: '⚔️ Overwatch', value: 'overwatch', role: 'Overwatch' },
  { label: '🏹 PUBG', value: 'pubg', role: 'PUBG' },
  { label: '⛏️ Minecraft', value: 'minecraft', role: 'Minecraft' },
  { label: '💣 Battlefield', value: 'battlefield', role: 'Battlefield' },
  { label: '🧠 Valorant', value: 'valorant', role: 'Valorant' },
  { label: '🧟 Left 4 Dead', value: 'l4d', role: 'Left 4 Dead' },
  { label: '🚗 Rocket League', value: 'rocket', role: 'Rocket League' },
  { label: '🏰 Fortnite', value: 'fortnite', role: 'Fortnite' }
];

client.once('ready', () => {
  console.log(`✅ تم تسجيل الدخول كبوت: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  
  if (message.content.toLowerCase() === '!games' || message.content.toLowerCase() === 'games') {
    try {
      await message.delete();
    } catch (error) {
      console.log('لا يمكن حذف الرسالة:', error);
    }

    const menu = new StringSelectMenuBuilder()
      .setCustomId('game_select')
      .setPlaceholder('اختر لعبتك المفضلة 🎮')
      .addOptions(games.map(g => ({ label: g.label, value: g.value })));

    const row = new ActionRowBuilder().addComponents(menu);

    const attachment = new AttachmentBuilder('./attached_assets/360_F_442215355_AjiR6ogucq3vPzjFAAEfwbPXYGqYVAap_1760464177648.jpg');
    
    const embed = new EmbedBuilder()
      .setTitle('🎮 اختر لعبتك المفضلة')
      .setDescription('اختر اللعبة اللي تلعبها أكثر 🔥\nسيضاف لك رتبة اللعبة المختارة تلقائيًا.')
      .setColor('#5865F2')
      .setImage('attachment://360_F_442215355_AjiR6ogucq3vPzjFAAEfwbPXYGqYVAap_1760464177648.jpg');

    await message.channel.send({ embeds: [embed], components: [row], files: [attachment] });
  }
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'games') {
    const menu = new StringSelectMenuBuilder()
      .setCustomId('game_select')
      .setPlaceholder('اختر لعبتك المفضلة 🎮')
      .addOptions(games.map(g => ({ label: g.label, value: g.value })));

    const row = new ActionRowBuilder().addComponents(menu);

    const attachment = new AttachmentBuilder('./attached_assets/360_F_442215355_AjiR6ogucq3vPzjFAAEfwbPXYGqYVAap_1760464177648.jpg');
    
    const embed = new EmbedBuilder()
      .setTitle('🎮 اختر لعبتك المفضلة')
      .setDescription('اختر اللعبة اللي تلعبها أكثر 🔥\nسيضاف لك رتبة اللعبة المختارة تلقائيًا.')
      .setColor('#5865F2')
      .setImage('attachment://360_F_442215355_AjiR6ogucq3vPzjFAAEfwbPXYGqYVAap_1760464177648.jpg');

    await interaction.reply({ embeds: [embed], components: [row], files: [attachment], flags: MessageFlags.Ephemeral });
  }
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isStringSelectMenu() || interaction.customId !== 'game_select') return;

  try {
    const member = await interaction.guild.members.fetch(interaction.user.id);
    const selected = games.find(g => g.value === interaction.values[0]);

    if (!selected) {
      await interaction.reply({ content: '❌ خطأ: اللعبة المختارة غير صالحة.', flags: MessageFlags.Ephemeral });
      return;
    }

    // احذف كل رتب الألعاب القديمة
    const gameRoles = games.map(g => g.role);
    await member.roles.remove(
      member.roles.cache.filter(r => gameRoles.includes(r.name))
    );

    // أضف الرتبة الجديدة
    const role = interaction.guild.roles.cache.find(r => r.name === selected.role);
    if (role) {
      await member.roles.add(role);
      await interaction.reply({ content: `✅ تمت إضافة رتبة **${selected.role}** إليك!`, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: `⚠️ لم أجد رتبة باسم **${selected.role}** بالسيرفر.`, flags: MessageFlags.Ephemeral });
    }
  } catch (error) {
    console.error('خطأ في إعطاء رتبة اللعبة:', error);
    const errorMsg = '❌ حدث خطأ أثناء إعطاء الرتبة. تأكد أن البوت يملك صلاحية إدارة الرتب.';
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: errorMsg, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: errorMsg, flags: MessageFlags.Ephemeral });
    }
  }
});

const TOKEN = process.env.DISCORD_BOT_TOKEN;
if (!TOKEN) {
  console.error('❌ خطأ: لم يتم العثور على DISCORD_BOT_TOKEN في متغيرات البيئة');
  process.exit(1);
}

client.login(TOKEN);

// 🔹 سيرفر ويب بسيط لتشغيل البوت 24/7
const app = express();
app.get("/", (req, res) => res.send("✅ Bot is running!"));
app.listen(3000, () => console.log("🌐 Web server is live on port 3000"));
import fetch from "node-fetch";

setInterval(() => {
  fetch("https://discord.com/api/gateway")
    .then(() => console.log("🟢 Keeping bot alive"))
    .catch(() => console.log("🔴 Ping failed"));
}, 5 * 60 * 1000); // كل 5 دقايق
