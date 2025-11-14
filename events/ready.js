const { ActivityType } = require('discord.js');

module.exports = {
  name: 'ready',
  once: true,

  execute(client) {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`✅ Logged in as ${client.user.tag}`);
    console.log(`📊 Serving ${client.guilds.cache.size} guilds`);
    console.log(`👥 Serving ${client.users.cache.size} users`);
    console.log(`${'='.repeat(50)}\n`);

    // Set bot status
    client.user.setPresence({
      activities: [{
        name: `${client.guilds.cache.size} servers | /help`,
        type: ActivityType.Watching
      }],
      status: 'online',
    });
  },
};
