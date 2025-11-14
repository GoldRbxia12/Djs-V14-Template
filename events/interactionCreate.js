module.exports = {
  name: 'interactionCreate',
  once: false,

  async execute(interaction, client) {
    // Handle slash commands
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);

      if (!command) {
        console.error(`❌ No command matching ${interaction.commandName} was found.`);
        return;
      }

      try {
        await command.execute(interaction);
      } catch (error) {
        console.error(`❌ Error executing ${interaction.commandName}:`, error);

        const errorMessage = {
          content: '❌ There was an error while executing this command!',
          ephemeral: true
        };

        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(errorMessage);
        } else {
          await interaction.reply(errorMessage);
        }
      }
    }
    // Handle button interactions
    else if (interaction.isButton()) {
      // Add button handler logic here
      console.log(`Button interaction: ${interaction.customId}`);
    }
    // Handle select menu interactions
    else if (interaction.isStringSelectMenu()) {
      // Add select menu handler logic here
      console.log(`Select menu interaction: ${interaction.customId}`);
    }
  },
};
