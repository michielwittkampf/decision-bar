# decision-bar

Work through (many) decisions without losing track, at your own pace and in your own order. A
[Claude Code](https://claude.com/claude-code) mod.

When Claude needs your input, the questions no longer get buried in its reply. Every decision it
asks for goes into one bar above the prompt, and shows in context in the chat as well, the two
kept in sync. Each stays clearly open until you answer it or it no longer applies. Meanwhile you
keep working: dig into one, ask Claude to change something, come back to the rest. Then agree,
disagree or add a remark, and send one or all at once.

![The decision bar with three decisions: one with two answers of its own and the chosen answer's full text below it, one with a remark shown in full, and one with a menu of answers](docs/main.png)

## Install

Add the marketplace `michielwittkampf/decision-bar`, then install the plugin `decision-bar`.

### In the desktop app

In a new session in the Code tab, send the pompt:

```text
/plugin marketplace add michielwittkampf/decision-bar
```

The app opens a dialog to add the marketplace: click **`Sync`**, then **`Add to this computer`** next
to 'Decision bar', and **`Continue`**. Every step with a screenshot:
[Install in the desktop app](docs/install-desktop-app.md).

### From a shell

A quick way to install is using a shell or command prompt. Yet, this requires the
`claude` command to be available in your shell
([setup](https://code.claude.com/docs/en/setup)) and git (Git for Windows on Windows).

```bash
claude plugin install decision-bar --marketplace michielwittkampf/decision-bar
```

After a (re)start of your claude app the plugin will be available in all new claude code sessions (in the desktop app and claude terminal).

### Other ways

Other ways, such as `/plugin` in a terminal session, are in
[Install and manage plugins](https://code.claude.com/docs/en/plugins/install).

### After installing

After installing, new sessions have the bar right away; in a session that was already open, run
`/reload-plugins` once.

The installer may report "1 userConfig option not yet set". You can ignore it: that option is on
by default, and you can turn it off in `/config`.

The plugin works in the desktop app (Code tab) and in the terminal, and on mobile with buttons only. Not yet
in a side chat of the desktop app, where Claude asks in the chat instead
([#103429](https://github.com/anthropics/claude-code/issues/103429)).

Claude Code does not update it on its own: see [Updates](#updates).

## How to use it

You don't have to do anything different then you always have. Claude sessions will automatically use the bar when it thinks it will help the decision process.

See below for more details (`Why use it`).

## Why use it

- **One overview instead of questions scattered through the text.** However many decisions are
  open, they are together in one place, each with its own choice and remark, and a heading that
  counts what is open and what is chosen. New questions join the list instead of replacing it.
- **Your order, your pace.** Nothing blocks the conversation. Answer one decision now and leave
  the rest while you dig into them; Claude can keep working in the meantime.
- **Decide in context.** The decisions also appear in the chat, right next to Claude's
  reasoning. Answer there while you read, or later in the bar. Afterwards the box keeps showing
  what you decided and which remark went with which decision, so scrolling back shows each answer
  next to its question. In the terminal you type a remark in the bar; the box in the chat shows
  it.

  ![A decision box in the chat between two paragraphs of Claude's reply: one decision already answered, one with a remark, one with a menu of answers, and Send all](docs/box.png)

- **Nothing gets lost.** A decision stays visibly open until you answer it. Answered it in the
  chat, or has it been overtaken? Claude takes it off the list. Hidden decisions come back with
  `/decision-bar:restore` (type `/restore` and pick it); with nothing hidden, it has Claude put the
  decisions still open in the conversation back, for when the bar lost them (after a rewind, for
  example).
- **More than yes or no.** Agree or disagree with a remark, or send just a remark: it goes out
  with the decision it is about, so Claude knows exactly what it refers to. Where the answer is
  not yes or no, Claude gives the decision its own answers ("Commit now", "Run the tests first",
  "Not yet"): two as buttons, more in a menu. An answer can carry a longer text, which the row
  shows in full once you choose it, and which is what is sent. None of them fits? Choose the circle
  just before the remark field (in a menu: "other…") and type your own answer in the field: it is sent as the answer, and the
  decision leaves the bar.
- **Out of the way when you need the room.** The bar starts collapsed: a single line with the
  state of every decision, so the conversation keeps its space. Click the heading to open it, and
  again to fold it away; it stays as you left it for the rest of the session.

  ![Collapsed, the bar shrinks to one line with the state of every decision and leaves the space above it free for the conversation](docs/collapsed.png)

- **In your language.** Buttons, counts and answers follow the language of the chat.

  ![The bar in Dutch, with three decisions, the menu of answers of one of them open, and the counts in the heading](docs/many.png)

## Updates

Claude Code does not update plugins from this marketplace on its own: automatic updates are off
for marketplaces other than Anthropic's own. Three ways to stay up to date:

- **In a terminal session:** run `/plugin`, go to the **Marketplaces** tab, choose
  **michielwittkampf** and switch auto-update on. The desktop app has no switch for this.
- **In your settings,** for the terminal and the desktop app alike: in `~/.claude/settings.json`,
  give the marketplace `"autoUpdate": true`. Adding the marketplace already put an entry under
  `extraKnownMarketplaces`; add the key there, or add the whole entry if it is missing:

  ```json
  "extraKnownMarketplaces": {
    "michielwittkampf": {
      "source": { "source": "github", "repo": "michielwittkampf/decision-bar" },
      "autoUpdate": true
    }
  }
  ```

- **By hand,** from a shell: `claude plugin update decision-bar@michielwittkampf`.

After a manual update or a settings change, run `/reload-plugins` or start a new session. What
changed in each version is in the [changelog](CHANGELOG.md).

## What it can see and send

For anyone who wants to check before installing: a mod runs inside Claude Code, so here is
everything this one reads, changes and sends in your name. Everything stays on your machine:
no network requests, no credentials read.

| Hook | What it does |
|---|---|
| Sends as you (`$.prompt.submit`) | Only when you click Send, Send all or Agree, or press Enter in a remark field: one message to the same conversation, a block per decision (`<label>: <proposal>`, then `↳` lines with your answer and remark). Nothing else from the session goes in. |
| `tool.call` | Answers its own `decisions` tool itself: the mod is that tool, nothing stands behind it. Every other tool call passes through unchanged. |
| `prompt.compose` | Adds one section to what Claude is told: how to use the bar. Everything else passes through unchanged. |
| `command.run`, `skill.prompt` | Only for `/decision-bar:restore`: brings hidden decisions back, or gives Claude the mod's fixed request to put the open ones back, with the labels now in the bar filled in. |

## More

- [What the mod does](docs/how-it-works.md): every hook in detail, what it keeps, and notes for
  the plugin directory's reviewers. The short version is in [PRIVACY.md](PRIVACY.md).
- [What would make it better](docs/what-would-make-it-better.md): what the mod works around in
  Claude Code today, each with its issue.
- [Developing](DEVELOPING.md): files, running and testing a checkout, and the pitfalls of the mod
  API.
- [Changelog](CHANGELOG.md).

## License

MIT — see [LICENSE](LICENSE).
