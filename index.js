require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const { loadCommands } = require('./handlers/commandHandler');
const { loadEvents } = require('./handlers/eventHandler');
const fs = require('fs');

// Create client instance
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

// Load configuration
if (fs.existsSync('./config.json')) {
  client.config = require('./config.json');
} else {
  client.config = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    guildId: process.env.GUILD_ID,
    prefix: process.env.PREFIX || '!',
  };
}

// Validate token
if (!client.config.token) {
  console.error('❌ Error: Bot token is missing!');
  console.error('Please set TOKEN in .env file or config.json');
  process.exit(1);
}

// Initialize commands collection
client.commands = new Collection();

// Load handlers
console.log('\n🔄 Loading handlers...\n');
loadCommands(client);
loadEvents(client);

// Global error handlers
process.on('unhandledRejection', error => {
  console.error('❌ Unhandled promise rejection:', error);
});

process.on('uncaughtException', error => {
  console.error('❌ Uncaught exception:', error);
  process.exit(1);
});

// Login to Discord
client
  .login(client.config.token)
  .catch(error => {
    console.error('❌ Failed to login:', error);
    process.exit(1);
  });
