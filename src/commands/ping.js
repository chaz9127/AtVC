import { SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('ping')
  .setDescription('Check that the bot is alive.');

export async function execute(interaction) {
  await interaction.reply(`Pong! (${Math.round(interaction.client.ws.ping)}ms)`);
}
