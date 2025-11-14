const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Replies with bot latency and API ping'),

  async execute(interaction) {
    const sent = await interaction.reply({
      content: 'Pinging...',
      fetchReply: true,
      ephemeral: true
    });

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('🏓 Pong!')
      .addFields(
        { name: '📡 Websocket Latency', value: `${interaction.client.ws.ping}ms`, inline: true },
        { name: '🔄 Roundtrip Latency', value: `${sent.createdTimestamp - interaction.createdTimestamp}ms`, inline: true }
      )
      .setTimestamp();

    await interaction.editReply({
      content: '',
      embeds: [embed]
    });
  },
};
