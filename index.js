
const { Client, GatewayIntentBits } = require('discord.js');
const {
  joinVoiceChannel,
  VoiceConnectionStatus
} = require('@discordjs/voice');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

const GUILD_ID = '1569339137343889459';
const CHANNEL_ID = '1584392928045039798';

client.once('ready', async () => {
  console.log(`Bot conectado: ${client.user.tag}`);

  const guild = await client.guilds.fetch(GUILD_ID);
  const channel = await guild.channels.fetch(CHANNEL_ID);

  if (!channel || !channel.isVoiceBased()) {
    console.log('Canal de voz não encontrado.');
    return;
  }

  const connection = joinVoiceChannel({
    channelId: CHANNEL_ID,
    guildId: GUILD_ID,
    adapterCreator: guild.voiceAdapterCreator,
    selfMute: true,
    selfDeaf: true
  });

  connection.on(VoiceConnectionStatus.Ready, () => {
    console.log('Bot conectado à call 24/7!');
  });

  connection.on(VoiceConnectionStatus.Disconnected, () => {
    console.log('Conexão de voz interrompida.');
  });
});

client.login(process.env.DISCORD_TOKEN);
