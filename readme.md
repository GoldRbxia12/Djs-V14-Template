# Discord.js V14 Template

![node-current](https://img.shields.io/node/v/discord.js?style=flat-square)
![license](https://img.shields.io/github/license/GreenScreen410/discord.js-v14-template?style=flat-square)

A comprehensive, well-structured Discord.js V14 bot template with command handlers, event handlers, and best practices built-in.

## Features

- ✅ Discord.js V14 compatible
- 📁 Organized folder structure (commands, events, handlers, utils)
- 🔄 Dynamic command and event loading
- ⚙️ Environment variable support with dotenv
- 🎨 ESLint and Prettier configuration
- 📝 Example commands (ping, help, botinfo, serverinfo)
- 🛡️ Error handling and validation
- 🚀 Slash command support
- 📚 Comprehensive documentation

## Prerequisites

- [Node.js](https://nodejs.org/) v16.11.0 or higher
- A Discord bot token from the [Discord Developer Portal](https://discord.com/developers/applications)

## Installation

1. Clone this repository:
```bash
git clone <repository-url>
cd Djs-V14-Template
```

2. Install dependencies:
```bash
npm install
```

3. Configure your bot (choose one method):

### Method 1: Using .env file (Recommended)
```bash
cp .env.example .env
```
Then edit `.env` and add your bot token:
```env
TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
```

### Method 2: Using config.json
```bash
cp config.example.json config.json
```
Then edit `config.json` and add your credentials:
```json
{
  "token": "YOUR_BOT_TOKEN_HERE",
  "clientId": "YOUR_CLIENT_ID_HERE",
  "guildId": "YOUR_GUILD_ID_HERE"
}
```

## Project Structure

```
Djs-V14-Template/
├── commands/           # Command files organized by category
│   ├── info/          # Information commands
│   │   ├── botinfo.js
│   │   └── serverinfo.js
│   └── utility/       # Utility commands
│       ├── help.js
│       └── ping.js
├── events/            # Event handler files
│   ├── ready.js
│   └── interactionCreate.js
├── handlers/          # Dynamic loaders
│   ├── commandHandler.js
│   └── eventHandler.js
├── utils/             # Utility functions
│   └── deployCommands.js
├── .env.example       # Environment variables template
├── .gitignore        # Git ignore file
├── config.example.json # Config file template
├── index.js          # Main bot file
├── package.json      # Dependencies and scripts
└── README.md         # This file
```

## Deploying Slash Commands

Before your bot can use slash commands, you need to register them with Discord.

### Deploy to a specific server (Instant, recommended for testing):
```bash
node utils/deployCommands.js
```

### Deploy globally (Takes up to 1 hour):
```bash
node utils/deployCommands.js --global
```

> **Note:** Make sure you have set `CLIENT_ID` and `GUILD_ID` in your configuration before deploying.

## Usage

Start the bot:
```bash
npm start
```

For development (with auto-restart):
```bash
npm run dev
```

## Available Commands

| Command | Description | Category |
|---------|-------------|----------|
| `/ping` | Check bot latency and API ping | Utility |
| `/help` | Display all available commands | Utility |
| `/botinfo` | Display bot information | Info |
| `/serverinfo` | Display server information | Info |

## Creating New Commands

1. Create a new file in the appropriate category folder under `commands/`
2. Use this template:

```javascript
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('commandname')
    .setDescription('Command description'),

  async execute(interaction) {
    await interaction.reply('Command response!');
  },
};
```

3. The command will be automatically loaded on bot restart
4. Run `node utils/deployCommands.js` to register the new command with Discord

## Creating New Events

1. Create a new file in the `events/` folder
2. Use this template:

```javascript
module.exports = {
  name: 'eventName',  // Discord.js event name
  once: false,        // true if event should only run once

  execute(arg1, arg2, client) {
    // Event handler code
  },
};
```

3. The event will be automatically loaded on bot restart

## Development Tools

### Linting
```bash
npm run lint        # Check for issues
npm run lint:fix    # Auto-fix issues
```

### Formatting
```bash
npm run format      # Format code with Prettier
```

## Configuration Options

### Gateway Intents

The bot uses the following intents (configured in `index.js`):
- `Guilds` - Required for basic bot functionality
- `GuildMessages` - For message-related events
- `MessageContent` - For reading message content (privileged intent)
- `GuildMembers` - For member-related events (privileged intent)

> **Note:** Privileged intents must be enabled in the [Discord Developer Portal](https://discord.com/developers/applications).

## Troubleshooting

### Bot doesn't respond to commands
- Ensure you've deployed the commands using `node utils/deployCommands.js`
- Check that your bot has the `applications.commands` scope
- Verify the bot has proper permissions in your server

### "Invalid token" error
- Double-check your token in `.env` or `config.json`
- Regenerate your token in the Discord Developer Portal if necessary

### Commands not loading
- Ensure command files are in the correct folder structure
- Check console output for any error messages
- Verify your command files follow the correct structure

## Best Practices

1. **Never commit sensitive data**: Your `.env` and `config.json` files are gitignored
2. **Use environment variables**: Preferred method for production deployments
3. **Test locally first**: Use guild commands for testing before deploying globally
4. **Handle errors**: Always include error handling in your commands
5. **Follow Discord's guidelines**: Respect rate limits and API best practices

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Resources

- [Discord.js Documentation](https://discord.js.org/)
- [Discord.js Guide](https://discordjs.guide/)
- [Discord Developer Portal](https://discord.com/developers/applications)
- [Discord API Documentation](https://discord.com/developers/docs/intro)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you need help or have questions:
- Check the [Discord.js Guide](https://discordjs.guide/)
- Join the [Discord.js Discord Server](https://discord.gg/djs)
- Open an issue in this repository

---

Made with ❤️ using Discord.js V14  

