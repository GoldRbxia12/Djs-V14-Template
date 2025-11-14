const fs = require('fs');
const path = require('path');

/**
 * Loads all events from the events directory
 * @param {Client} client - The Discord.js client
 */
function loadEvents(client) {
  const eventsPath = path.join(__dirname, '../events');

  // Check if events directory exists
  if (!fs.existsSync(eventsPath)) {
    console.warn('⚠️  Events directory not found!');
    return;
  }

  const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

  for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);

    try {
      const event = require(filePath);

      // Validate event structure
      if (!event.name || !event.execute) {
        console.warn(`⚠️  Event at ${filePath} is missing required "name" or "execute" property.`);
        continue;
      }

      // Register the event
      if (event.once) {
        client.once(event.name, (...args) => event.execute(...args, client));
      } else {
        client.on(event.name, (...args) => event.execute(...args, client));
      }

      console.log(`✅ Loaded event: ${event.name} (once: ${event.once || false})`);
    } catch (error) {
      console.error(`❌ Error loading event ${file}:`, error);
    }
  }

  console.log(`\n🎉 Event loading complete!\n`);
}

module.exports = { loadEvents };
