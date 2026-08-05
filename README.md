# AtVC

A Discord bot built on [discord.js](https://discord.js.org) v14.

## Setup

```bash
npm install
cp .env.example .env   # then fill in DISCORD_TOKEN, CLIENT_ID, GUILD_ID
npm run deploy         # register slash commands
npm start
```

`npm run dev` restarts the bot on file changes.

## Layout

```
src/
  index.js             client bootstrap, loads commands + events
  deploy-commands.js   registers slash commands with Discord
  commands/            one file per slash command
  events/              one file per gateway event
```

## Adding a command

Create `src/commands/<name>.js` exporting `data` (a `SlashCommandBuilder`) and
`execute(interaction)`, then run `npm run deploy`.

## Adding an event

Create `src/events/<name>.js` exporting `name` (an `Events.*` value),
`execute(...args)`, and optionally `once = true`.

## Notes

- Enabled intents: `Guilds`, `GuildVoiceStates`. Add more in `src/index.js` if
  a feature needs them (privileged intents also require toggling in the
  Developer Portal).
- `GUILD_ID` registers commands to a single guild, which updates instantly.
  Leave it blank to register globally (propagation can take up to an hour).
