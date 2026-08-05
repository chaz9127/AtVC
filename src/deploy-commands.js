import { readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { REST, Routes } from 'discord.js';
import 'dotenv/config';

const __dirname = dirname(fileURLToPath(import.meta.url));

const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;

if (!DISCORD_TOKEN || !CLIENT_ID) {
  console.error('DISCORD_TOKEN and CLIENT_ID must be set in .env');
  process.exit(1);
}

const dir = join(__dirname, 'commands');
const files = (await readdir(dir)).filter((f) => f.endsWith('.js'));

const body = [];
for (const file of files) {
  const command = await import(pathToFileURL(join(dir, file)).href);
  if (command.data) body.push(command.data.toJSON());
}

const rest = new REST().setToken(DISCORD_TOKEN);

// Guild-scoped commands register instantly; global ones can take up to an hour.
const route = GUILD_ID
  ? Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID)
  : Routes.applicationCommands(CLIENT_ID);

const data = await rest.put(route, { body });
console.log(`Registered ${data.length} command(s) ${GUILD_ID ? `to guild ${GUILD_ID}` : 'globally'}.`);
