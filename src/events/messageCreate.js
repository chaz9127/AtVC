import { Events } from 'discord.js';

const PREFIX = '!';

export const name = Events.MessageCreate;

export async function execute(message) {
  if (message.author.bot || !message.inGuild()) return;
  if (!message.content.startsWith(PREFIX)) return;

  const [commandName, ...args] = message.content.slice(PREFIX.length).trim().split(/\s+/);
  const command = message.client.commands.get(commandName.toLowerCase());
  if (!command) return;

  try {
    await command.execute(message, args);
  } catch (error) {
    console.error(error);
    await message.reply('Something went wrong running that command.');
  }
}
