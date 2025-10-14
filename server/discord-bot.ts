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
} from 'discord.js';
import { defaultGames } from '@shared/schema';
import path from 'path';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds, 
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

const games = defaultGames.map(g => ({
  label: `${g.emoji} ${g.label}`,
  value: g.value,
  role: g.role
}));

async function registerSlashCommands(clientId: string, token: string) {
  const commands = [
    new SlashCommandBuilder()
      .setName('games')
      .setDescription('Select your favorite game to get a role')
      .toJSON()
  ];

  const rest = new REST().setToken(token);

  try {
    console.log('🔄 Registering slash commands...');
    await rest.put(
      Routes.applicationCommands(clientId),
      { body: commands }
    );
    console.log('✅ Slash commands registered successfully!');
  } catch (error) {
    console.error('❌ Error registering slash commands:', error);
  }
}

client.once('ready', async () => {
  console.log(`✅ Bot logged in as: ${client.user?.tag}`);
  
  if (client.user?.id && process.env.DISCORD_BOT_TOKEN) {
    await registerSlashCommands(client.user.id, process.env.DISCORD_BOT_TOKEN);
  }
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  
  if (message.content.toLowerCase() === '!games' || message.content.toLowerCase() === 'games') {
    try {
      await message.delete();
    } catch (error) {
      console.log('Cannot delete message:', error);
    }

    const menu = new StringSelectMenuBuilder()
      .setCustomId('game_select')
      .setPlaceholder('اختر لعبتك المفضلة 🎮')
      .addOptions(games.map(g => ({ label: g.label, value: g.value })));

    const row = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(menu);

    const imagePath = path.join(process.cwd(), 'attached_assets/stock_images/gaming_setup_with_co_74b3727f.jpg');
    const attachment = new AttachmentBuilder(imagePath);
    
    const embed = new EmbedBuilder()
      .setTitle('🎮 اختر لعبتك المفضلة')
      .setDescription('اختر اللعبة اللي تلعبها أكثر 🔥\nسيضاف لك رتبة اللعبة المختارة تلقائيًا.')
      .setColor('#5865F2')
      .setImage('attachment://gaming_setup_with_co_74b3727f.jpg');

    await message.channel.send({ embeds: [embed], components: [row], files: [attachment] });
  }
});

client.on('interactionCreate', async (interaction) => {
  if (interaction.isChatInputCommand() && interaction.commandName === 'games') {
    const menu = new StringSelectMenuBuilder()
      .setCustomId('game_select')
      .setPlaceholder('اختر لعبتك المفضلة 🎮')
      .addOptions(games.map(g => ({ label: g.label, value: g.value })));

    const row = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(menu);
    
    const embed = new EmbedBuilder()
      .setTitle('🎮 اختر لعبتك المفضلة')
      .setDescription('اختر اللعبة اللي تلعبها أكثر 🔥\nسيضاف لك رتبة اللعبة المختارة تلقائيًا.')
      .setColor('#5865F2');

    await interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
  }
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isStringSelectMenu() || interaction.customId !== 'game_select') return;

  try {
    const member = await interaction.guild!.members.fetch(interaction.user.id);
    const selected = games.find(g => g.value === interaction.values[0]);

    if (!selected) {
      await interaction.reply({ content: '❌ خطأ: اللعبة المختارة غير صالحة.', flags: MessageFlags.Ephemeral });
      return;
    }

    const gameRoles = games.map(g => g.role);
    await member.roles.remove(
      member.roles.cache.filter(r => gameRoles.includes(r.name))
    );

    const role = interaction.guild!.roles.cache.find(r => r.name === selected.role);
    if (role) {
      await member.roles.add(role);
      await interaction.reply({ content: `✅ تمت إضافة رتبة **${selected.role}** إليك!`, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: `⚠️ لم أجد رتبة باسم **${selected.role}** بالسيرفر.`, flags: MessageFlags.Ephemeral });
    }
  } catch (error) {
    console.error('Error assigning game role:', error);
    const errorMsg = '❌ حدث خطأ أثناء إعطاء الرتبة. تأكد أن البوت يملك صلاحية إدارة الرتب.';
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: errorMsg, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: errorMsg, flags: MessageFlags.Ephemeral });
    }
  }
});

export function startDiscordBot() {
  const TOKEN = process.env.DISCORD_BOT_TOKEN;
  if (!TOKEN) {
    console.error('❌ Error: DISCORD_BOT_TOKEN not found in environment variables');
    console.log('ℹ️  Please set the DISCORD_BOT_TOKEN environment variable to start the bot');
    return;
  }

  client.login(TOKEN).catch((error) => {
    console.error('❌ Failed to login to Discord:', error);
  });
}

export { client };
