export const name = 'vc';
export const description = 'Ping everyone else in your current voice channel.';
export const cooldown = 10; // seconds, per user

const MAX_CONTENT = 2000;

// Defang @everyone/@here so a note can't fake a mass ping.
function sanitize(text) {
  return text.replace(/@(everyone|here)/gi, '$1').trim();
}

export async function execute(message, args = []) {
  const channel = message.member?.voice?.channel;
  if (!channel) {
    await message.reply('You need to be in a voice channel to use that.');
    return;
  }

  const others = channel.members.filter((m) => m.id !== message.author.id && !m.user.bot);
  if (others.size === 0) {
    await message.reply(`You're the only one in ${channel}.`);
    return;
  }

  const ids = [...others.keys()];
  const mentions = ids.map((id) => `<@${id}>`).join(' ');
  const note = sanitize(args.join(' '));

  const content = note ? `${mentions} ${note}` : mentions;

  await message.reply({
    content: content.slice(0, MAX_CONTENT),
    allowedMentions: { users: ids },
  });
}
