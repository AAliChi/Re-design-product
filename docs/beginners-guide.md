# Beginner's guide

This guide is for you if you haven't used a terminal, Git or code editors in a while, or ever. Follow the steps in order. Each one only needs doing once.

---

## 1. A few words you'll see


| Word                  | What it means                                                                                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Terminal**          | A window where you type commands instead of clicking. On Mac it's the *Terminal* app; on Windows use *PowerShell*. VS Code also has one built in (**View → Terminal**). |
| **Repository (repo)** | A project folder whose history Git keeps track of.                                                                                                                      |
| **Git**               | Software that saves snapshots (versions) of your project.                                                                                                               |
| **GitHub**            | A website that stores your repos online.                                                                                                                                |
| **Clone**             | Download a repo from GitHub to your computer.                                                                                                                           |
| **Commit**            | Save a snapshot of your changes, with a short message.                                                                                                                  |
| **Push**              | Upload your commits to GitHub.                                                                                                                                          |
| **Node.js / npm**     | Software that runs the app on your computer. `npm` comes with Node.js.                                                                                                  |
| **localhost**         | An address that means "this computer". The app runs at `http://localhost:5173`.                                                                                         |
| **AI agent**          | An AI assistant that can read and change your project's files when you ask it in plain words. Claude Code is one. See [section 7](#7-making-changes-with-an-ai-agent-such-as-claude-code). |
| **Extension**         | An add-on you install into your code editor. Claude Code is installed as an extension.                                                                                 |
| **Diff**              | A view that shows what changed in a file: red lines removed, green lines added.                                                                                         |




## 2. Install Node.js

1. Go to [nodejs.org](https://nodejs.org) and download the **LTS** version.
2. Open the installer and accept the defaults.
3. Check that it worked: open a **new** terminal window and type:
  ```bash
   node -v
  ```
   You should see a version number like `v22.x.x` or `v24.x.x`. Anything **20.19 or newer** works.



## 3. Install a code editor

Install **[VS Code](https://code.visualstudio.com)** or **[Cursor](https://cursor.com)**. Both are free to start, and every step in this guide works in either one. Cursor is VS Code with AI built in, so menus have the same names. If you'd like an AI agent such as Claude Code to make changes for you, see [section 7](#7-making-changes-with-an-ai-agent-such-as-claude-code).

## 4. Install Git (and optionally GitHub Desktop)

- **Mac:** open Terminal and type `git --version`. If Git isn't installed, your Mac will offer to install it. Click **Install**.
- **Windows:** download from [git-scm.com](https://git-scm.com/download/win) and accept the defaults.

If you'd rather click than type commands, also install **[GitHub Desktop](https://desktop.github.com)** and sign in with your GitHub account.

## 5. Get the project onto your computer

First make your own copy on GitHub. See ["Get your own copy" in the README](../README.md#1-get-your-own-copy).

**With GitHub Desktop:**

1. **File → Clone repository** and pick your copy.
2. Click **Clone**.
3. Click **Open in Visual Studio Code**.

**With the terminal:**

```bash
cd ~/Documents
git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
code .
```

`code .` opens the folder in VS Code. If that doesn't work, open VS Code and use **File → Open Folder**.

**Then, in VS Code's terminal** (**View → Terminal**):

```bash
npm install
npm run dev
```

`npm install` downloads everything the app needs. It takes a minute and you only do it once. `npm run dev` starts the app and opens it in your browser. Leave that terminal running while you work.

## 6. Making changes

1. Open a file in VS Code. A good first one is your team's settings file: `src/onboarding/onboarding.config.ts`, `src/engagement/engagement.config.ts`, `src/coaching/coaching.config.ts` or `src/cancellation-flow/flow.config.ts`.
2. Change some text, for example a quiz question, the "Great job!" title, the coaching intro or `'Manage Subscription'`.
3. Save with `Cmd + S` (Mac) or `Ctrl + S` (Windows).
4. Look at the browser. It updates by itself.

If the page goes blank or red, read the message. It names the file and line with the problem. Undo with `Cmd/Ctrl + Z` and save again.

**Reading the code:** files ending in `.tsx` are screens. The parts that look like HTML (`<Button>`, `<div>`) describe what's on the screen. The words inside `className="…"` are Tailwind styles: `p-4` is padding, `rounded-xl` is rounded corners, `bg-card` is the card colour, `text-sm` is small text. You don't have to memorise them. Hover over one in VS Code, or ask your AI assistant.

## 7. Making changes with an AI agent such as Claude Code

### What is an AI agent?

An **AI agent** is an assistant that can work on your project for you. You write what you want in plain words, the way you'd message a colleague. The agent then:

1. reads the project files to find the right place,
2. makes the change in the code,
3. tells you what it changed and why.

It always asks you before it changes anything, so you stay in control.

This section uses **Claude Code** inside **Cursor**. The steps are the same in VS Code. Other agents, such as Cursor's own **Agent** panel, work in a similar way.

### Step 1: Install Claude Code (once)

You need a Claude account on a paid plan (Pro, Max, Team or Enterprise). Ask your facilitator if you're not sure.

1. Open **Cursor**.
2. Open the **Extensions** panel. Press `Cmd + Shift + X` on Mac, or `Ctrl + Shift + X` on Windows.
3. In the search box, type **Claude Code**.
4. Pick the one made by **Anthropic**. Click **Install**.

### Step 2: Open your project and start Claude Code

1. In Cursor, choose **File → Open Folder** and pick the project folder.
2. Start the app as usual. In the terminal (**View → Terminal**), type `npm run dev` and press **Enter**. Leave it running.
3. Open any file in the project, for example your team's settings file.
4. Click the **Claude icon** (a small spark ✳) at the top right of the file.
   *Can't find it?* Press `Cmd + Shift + P` (Mac) or `Ctrl + Shift + P` (Windows), type **Claude Code**, and choose **Claude Code: Open in New Tab**.
5. The first time only: Claude asks you to sign in. A browser window opens. Sign in, then go back to Cursor.

You'll now see a **chat panel** with a box at the bottom. This is where you talk to the agent.

> **Tip:** put Cursor and your browser side by side, so you can chat on one side and see the app change on the other.

### Step 3: Ask for a change

Type your request in the chat box and press **Enter**. Be specific. A good request says:

- **which team** you're on,
- **which screen** you mean,
- **what you want to change**.

✅ **Clear:** *"I'm on the onboarding team. On the payment screen, make the small print about the price bigger and easier to read."*

❌ **Too vague:** *"Make the payment better."*

### Step 4: Check and approve the change

1. Claude reads the files and tells you what it plans to do.
2. When it wants to change a file, it shows you a **diff**: the lines in **red** will be removed, the lines in **green** will be added.
3. It asks for your permission. Choose:
   - **Yes / Accept** to let it make the change, or
   - **No / Reject**, then tell it what you'd like instead.
4. It may also ask to run a command, such as `npm run check`. That's normal. It's checking that nothing broke.
5. When it's done, it writes a short summary of what it changed.

### Step 5: Look at the result

Look at the app in your browser. It updates by itself.

Not quite right? Just reply in the same chat, like you would in a conversation:

- *"Make it a little smaller."*
- *"Use the brand colour instead."*
- *"That's not the screen I meant. I meant the one after the quiz."*
- *"Undo that."*

You don't need to explain how the project works. The repo has a file called [AGENTS.md](../AGENTS.md) that Claude reads by itself. It tells Claude where each team's files are and to keep changes small.

### Tips for getting good results

| Do this | Why | Example |
| --- | --- | --- |
| **Ask for a plan first** on bigger changes | You can check the idea before any code changes | *"Before changing anything, tell me how you'd do this."* Then: *"Go ahead."* |
| **Make one change at a time** | Easier to check, and easier to undo | Ask for the headline, check it, then ask for the button |
| **Point at a file** | Claude knows exactly where to look | Type `@` in the chat and pick a file, e.g. `@onboarding.config.ts` |
| **Point at code** | Claude sees the lines you selected | Select some lines, then ask *"What does this do?"* |
| **Ask it to explain** | You learn the project as you go | *"Explain what you changed, in simple words."* |
| **Ask where to change it yourself** | Next time you can do small edits by hand | *"Which file would I edit to change this text myself?"* |
| **Start a new chat** when things get confusing | A fresh chat forgets the mix-ups | Open a new Claude Code tab and describe the task again |

### Ideas to try for each team

| Team | Try asking |
| --- | --- |
| Onboarding | *"On the payment screen, tell the member when they'll be charged and how much."* |
| Engagement | *"After the 'Great job!' screen, suggest one next class instead of only going back home."* |
| Monetization | *"Show a short coaching teaser on the Today screen that links to the coaching page."* |
| Retention | *"Make the cancel link on Manage Subscription easier to find."* |

### Undoing a change

Made a change you don't like? You have two easy options:

- **Ask the agent:** *"Undo your last change."*
- **Do it yourself:** click **Source Control** in the left sidebar (the icon that looks like a branch). It lists every changed file. Right-click a file and choose **Discard Changes** to put it back the way it was.

Nothing goes to GitHub until you commit and push (next section). So feel free to experiment.

## 8. Saving your work to GitHub

**GitHub Desktop:** your changed files appear on the left. Type a summary at the bottom left, such as `Rename settings entry`, click **Commit to main**, then **Push origin**.

**VS Code:** click the **Source Control** icon in the left sidebar (it looks like a branch). Type a message, click **Commit**, then **Sync Changes**. If it asks to stage all changes, click **Yes**.

**Terminal:**

```bash
git add .
git commit -m "Rename settings entry"
git push
```



## 9. Next time you sit down to work

1. Open the project folder in VS Code or Cursor.
2. In the terminal: `npm run dev`
3. If you're using Claude Code, open its panel and start a new chat.
4. Work, save, commit, push.



## 10. Getting help

- Paste the error message into Claude Code (or your AI assistant) and ask *"What does this mean and how do I fix it?"*
- Check the [Troubleshooting table in the README](../README.md#9-troubleshooting).
- Ask your Re:Design group or facilitator. Everyone gets stuck, and that's part of learning.

