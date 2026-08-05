import { readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { Client, Collection, GatewayIntentBits } from 'discord.js';
import 'dotenv/config';

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();

async function loadCommands() {
  const dir = join(__dirname, 'commands');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.js'));

  for (const file of files) {
    const command = await import(pathToFileURL(join(dir, file)).href);
    if (!command.name || !command.execute) {
      console.warn(`[commands] skipping ${file}: missing "name" or "execute" export`);
      continue;
    }
    client.commands.set(command.name, command);
  }
}

async function loadEvents() {
  const dir = join(__dirname, 'events');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.js'));

  for (const file of files) {
    const event = await import(pathToFileURL(join(dir, file)).href);
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args));
    } else {
      client.on(event.name, (...args) => event.execute(...args));
    }
  }
}

await loadCommands();
await loadEvents();

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error('DISCORD_TOKEN is not set. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

await client.login(token);
