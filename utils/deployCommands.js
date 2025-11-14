require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');

// Load configuration
let config;
if (fs.existsSync('./config.json')) {
  config = require('../config.json');
} else {
  config = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    guildId: process.env.GUILD_ID,
  };
}

const commands = [];
const commandsPath = path.join(__dirname, '../commands');

// Check if commands directory exists
if (!fs.existsSync(commandsPath)) {
  console.error('❌ Commands directory not found!');
  process.exit(1);
}

const commandFolders = fs.readdirSync(commandsPath);

// Load all command data
for (const folder of commandFolders) {
  const folderPath = path.join(commandsPath, folder);

  if (!fs.statSync(folderPath).isDirectory()) continue;

  const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));

  for (const file of commandFiles) {
    const filePath = path.join(folderPath, file);
    const command = require(filePath);

    if (command.data && command.data.toJSON) {
      commands.push(command.data.toJSON());
      console.log(`✅ Loaded command: ${command.data.name}`);
    } else {
      console.warn(`⚠️  Command at ${filePath} is missing required "data" property.`);
    }
  }
}

const rest = new REST().setToken(config.token);

// Deploy commands
(async () => {
  try {
    console.log(`\n🔄 Started refreshing ${commands.length} application (/) commands.\n`);

    // Choose deployment type
    const deployGlobally = process.argv.includes('--global');

    let data;
    if (deployGlobally) {
      // Global deployment (takes up to 1 hour to update)
      console.log('🌍 Deploying commands globally...');
      data = await rest.put(
        Routes.applicationCommands(config.clientId),
        { body: commands }
      );
    } else {
      // Guild deployment (instant update, recommended for testing)
      if (!config.guildId) {
        console.error('❌ Guild ID is missing! Add it to config.json or .env file');
        console.error('Or use --global flag to deploy globally (takes up to 1 hour)');
        process.exit(1);
      }

      console.log(`🏠 Deploying commands to guild: ${config.guildId}...`);
      data = await rest.put(
        Routes.applicationGuildCommands(config.clientId, config.guildId),
        { body: commands }
      );
    }

    console.log(`\n✅ Successfully reloaded ${data.length} application (/) commands!`);
    console.log('\nDeployed commands:');
    data.forEach(cmd => console.log(`  - /${cmd.name}`));
  } catch (error) {
    console.error('❌ Error deploying commands:', error);
  }
})();
