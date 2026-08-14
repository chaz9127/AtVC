import { Events } from 'discord.js';

const PREFIXES = ['!', '-'];

// `${command}:${userId}` -> { expires, warned }
const cooldowns = new Map();

export const name = Events.MessageCreate;

export async function execute(message) {
  if (message.author.bot || !message.inGuild()) return;
  const prefix = PREFIXES.find((p) => message.content.startsWith(p));
  if (!prefix) return;

  const [commandName, ...args] = message.content.slice(prefix.length).trim().split(/\s+/);
  const command = message.client.commands.get(commandName.toLowerCase());
  if (!command) return;

  if (command.cooldown) {
    const key = `${command.name}:${message.author.id}`;
    const now = Date.now();
    const entry = cooldowns.get(key);

    if (entry && now < entry.expires) {
      // Warn once per window, so spamming the command can't spam the channel.
      if (!entry.warned) {
        entry.warned = true;
        const seconds = Math.ceil((entry.expires - now) / 1000);
        await message.reply({
          content: `Slow down — try \`${prefix}${command.name}\` again in ${seconds}s.`,
          allowedMentions: { parse: [] },
        });
      }
      return;
    }

    cooldowns.set(key, { expires: now + command.cooldown * 1000, warned: false });
  }

  try {
    await command.execute(message, args);
  } catch (error) {
    console.error(error);
    await message.reply('Something went wrong running that command.');
  }
}
