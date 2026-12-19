# Install in the desktop app

How to install decision-bar from the Claude desktop app, without a terminal. Back to the
[README](../README.md#install).

## 1. Add the marketplace

Start a new session in the Code tab and type this command in the prompt box, then send it:

```text
/plugin marketplace add michielwittkampf/decision-bar
```

<img src="install/1-command.png" width="560" alt="The prompt box of a new session with the command typed in it">

The app opens the **Add marketplace** dialog with the repository filled in. Click **Sync**.

<img src="install/2-add-marketplace.png" width="420" alt="The Add marketplace dialog with michielwittkampf/decision-bar as URL, and the Sync button">

## 2. Add the plugin

The app now lists the plugins in that marketplace. Next to **Decision bar**, click **Add to this
computer**.

<img src="install/3-plugin-listed.png" width="700" alt="The plugin list with Decision bar by Michiel Wittkampf and the button Add to this computer">

The app warns that a plugin can run code on your computer. Click **Continue**. What this plugin
reads, changes and sends is listed under
[What it can see and send](../README.md#what-it-can-see-and-send).

<img src="install/4-trust.png" width="420" alt="The warning that the Decision bar plugin may include components that run code, with Cancel and Continue">

The plugin now shows as **Added**, with its version.

<img src="install/5-added.png" width="700" alt="Decision bar marked as Added, version 1.7.0">

## 3. Try it

Start a new session and ask Claude for a few test questions in the decision bar, for example
"ask me three test questions in the decision bar". The decisions appear in the chat and in the bar
above the prompt.

<img src="install/6-test.webp" width="540" alt="A session where Claude asked three test questions: a box with the decisions in the chat, and the collapsed bar above the prompt">

## Remove it

Open **Settings ▸ Plugins**, click the **⋯** next to Decision bar and choose **Remove**.

<img src="install/7-remove.webp" width="700" alt="Settings, Plugins: the menu next to Decision bar with Remove">
