# AtVC

A Discord bot built on [discord.js](https://discord.js.org) v14. Commands are
prefix-based, triggered with `!` or `-`.

## Setup

```bash
npm install
cp .env.example .env   # then fill in DISCORD_TOKEN
npm start
```

`npm run dev` restarts the bot on file changes.

## Commands

| Command | Effect |
| --- | --- |
| `!vc` | Mentions everyone else in your current voice channel. |
| `!vc <note>` | Same, with your note appended: `@alice @bob hello there`. |

`-vc` works identically — `!` and `-` are interchangeable.

Rate limited to once per 10 seconds per user. A command opts in by exporting
`cooldown` (in seconds); the dispatcher in `src/events/messageCreate.js`
enforces it and warns once per window.

## Layout

```
src/
  index.js             client bootstrap, loads commands + events
  commands/            one file per command
  events/              one file per gateway event
```

## Adding a command

Create `src/commands/<name>.js` exporting `name` (the trigger, without the `!`)
and `execute(message, args)`.

## Adding an event

Create `src/events/<name>.js` exporting `name` (an `Events.*` value),
`execute(...args)`, and optionally `once = true`.

## Notes

- Enabled intents: `Guilds`, `GuildVoiceStates`, `GuildMessages`,
  `MessageContent`. **`MessageContent` is privileged** — it must also be
  toggled on in the Developer Portal under Bot → Privileged Gateway Intents,
  or the bot will fail to log in with `Used disallowed intents`.
- Accepted prefixes are set in `PREFIXES` in `src/events/messageCreate.js`.
