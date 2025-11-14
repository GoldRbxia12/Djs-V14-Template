const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Displays all available commands'),

  async execute(interaction) {
    const commands = interaction.client.commands;

    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('📚 Bot Commands')
      .setDescription('Here are all available commands:')
      .setTimestamp()
      .setFooter({ text: `Requested by ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() });

    // Group commands by category (folder name)
    const categories = {};

    for (const [name, command] of commands) {
      // Extract category from file path or use 'General'
      const category = command.category || 'General';

      if (!categories[category]) {
        categories[category] = [];
      }

      categories[category].push({
        name: command.data.name,
        description: command.data.description
      });
    }

    // Add fields for each category
    for (const [category, cmds] of Object.entries(categories)) {
      const commandList = cmds
        .map(cmd => `\`/${cmd.name}\` - ${cmd.description}`)
        .join('\n');

      embed.addFields({
        name: `${category} Commands`,
        value: commandList || 'No commands',
        inline: false
      });
    }

    await interaction.reply({ embeds: [embed] });
  },
};
