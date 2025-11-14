const { Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

/**
 * Loads all commands from the commands directory
 * @param {Client} client - The Discord.js client
 */
function loadCommands(client) {
  client.commands = new Collection();

  const commandsPath = path.join(__dirname, '../commands');

  // Check if commands directory exists
  if (!fs.existsSync(commandsPath)) {
    console.warn('⚠️  Commands directory not found!');
    return;
  }

  const commandFolders = fs.readdirSync(commandsPath);

  for (const folder of commandFolders) {
    const folderPath = path.join(commandsPath, folder);

    // Skip if not a directory
    if (!fs.statSync(folderPath).isDirectory()) continue;

    const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
      const filePath = path.join(folderPath, file);

      try {
        const command = require(filePath);

        // Validate command structure
        if (!command.data || !command.execute) {
          console.warn(`⚠️  Command at ${filePath} is missing required "data" or "execute" property.`);
          continue;
        }

        // Set the command in the collection
        client.commands.set(command.data.name, command);
        console.log(`✅ Loaded command: ${command.data.name} from ${folder}/${file}`);
      } catch (error) {
        console.error(`❌ Error loading command ${file}:`, error);
      }
    }
  }

  console.log(`\n📦 Total commands loaded: ${client.commands.size}\n`);
}

module.exports = { loadCommands };
