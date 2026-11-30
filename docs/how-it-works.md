# What the mod does

Everything stays on your machine: the mod makes no network requests and reads no credentials.
The short version is in [PRIVACY.md](../PRIVACY.md); the details are below.

- **Instructions for Claude.** Each turn the mod adds one section to what Claude is told
  (`prompt.compose`): when to put decisions in the bar, how to word them, and the form the answers
  come back in. It also asks Claude to put the question it ends a turn with in the bar rather than
  in the desktop app's next-step box: the app hides the bar while that box asks something, and the
  box's question is gone once you send anything else. With the setting `closingQuestionInBar` off
  (in `/config`), only while decisions are open. It leaves everything else Claude is told as it
  is.
- **Its own tool.** The mod registers the `decisions` tool and answers it itself (`tool.call`):
  it puts the proposals in the bar, each with agree and disagree or with two to four answers of its
  own, and tells Claude which decisions are open, whether you can see the bar, and,
  for a new chat language, which of the bar's texts to translate. Every other tool call passes
  through unchanged.
- **What it sends as you.** Only when you click Send, Send all or Agree to all, or press Enter in a
  remark field, does the mod submit a message
  in your name (`$.prompt.submit`), to the same conversation. It holds your answers and what they
  answer: a block per decision, blocks apart by a blank line. The first line is
  `<label>: <proposal>`, so the message still says what was answered when the question has left
  Claude's context. Below it, each starting with `↳`, what you decided (`✓ agree`, `✗ disagree`,
  `Answer: <answer>` or `(No decision yet)`) and your remark (`Remark: <remark>`):

  ```text
  C13: Commit the release.
  ↳ Answer: Run the tests first
  ↳ Remark: after lunch
  ```

  A line either starts with a sign that speaks for itself or with a word that names it; "No decision
  yet" is in parentheses, as a state and not an answer. The decision's box in the chat shows the
  same lines under the proposal once it is sent. With the circle just before the field chosen (in a
  menu: "other…") the remark is your answer: `↳ Answer: <your text>`, and the decision leaves the
  bar as with any other answer; without text nothing goes out for it. A decision that stays in the
  bar after sending (only a remark went out) gets an empty field. Label, proposal and answer are the
  ones Claude put in the bar, and an answer is sent exactly as the row shows it (an answer's longer
  text appears below the row as soon as you choose it, as `↳ Answer: …`, the line it will be sent as;
  a long remark shows in full there as `↳ Remark: …`); each is cut to one plain line of limited
  length, without invisible characters (joiners and direction marks that scripts and emoji need
  stay), and a label cannot start with `/`, `!` or `@`. The words (agree, disagree, Answer, No
  decision yet, Remark) follow the chat language; the block's shape and its signs are fixed.
- **Your own prompts** (`prompt.submit`, `prompt.edit`) are only read to keep a remark you were
  typing.
- **The `/decision-bar:restore` command** (`command.run`, `skill.prompt`) brings the decisions you
  hid last back into the bar; the mod answers it itself, and Claude gets no turn. With nothing
  hidden to bring back, the bar may have lost decisions that are still open in the conversation:
  after a rewind, for example, the bar can be empty while the conversation still asks them. Then
  the command runs as the skill it is (`skills/restore`), which only you can run, not Claude. Its
  text is the mod's fixed request to put the open decisions back with the tool, in full, with the
  labels the bar holds now filled in (`skill.prompt`); Claude reads it, the chat does not show it,
  and Claude reads the conversation and does so, leaving out what was answered. Labels you hid
  earlier no longer keep those decisions out. A skill, because a mod's own command cannot start
  Claude's turn: that took a message in your name, which the chat showed.
- **What it keeps.** Decisions, choices and remarks live in the session's state; a proposal Claude
  changes starts again without its choice and remark. The bar's texts in each language Claude
  translated them into are kept in the mod's own store, so a language is translated once. A
  translation only fills in what is still missing, one short line per text, and agree and
  disagree must differ.

## Notes for reviewers

Findings of the plugin directory's scan, and why they are what they are. The code says the same
next to each place the scan points at.

- **"Mod can read the conversation and submit a prompt."** Submitting the answers is the mod's
  purpose. Nothing reaches the message except the label, proposal and chosen answer Claude put in
  the bar, exactly as shown, the bar's own texts and what you typed, and only on your click or
  Enter; no other hook submits. The restore command's request to Claude is no message in your
  name: it is the text of the mod's own skill, fixed, with only the labels now in the bar filled
  in, and only when you run that command. What the
  mod reads (`session.surfaces`) only decides whether Claude is told to ask in its reply as well,
  and never goes into a message. See [What the mod does](#what-the-mod-does) above.
