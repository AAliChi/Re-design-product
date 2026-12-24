# ThriveWell: Re:Design starter

This is the **as-is** version of ThriveWell, a made-up subscription wellness app with fitness classes, meal planning and a coaching add-on. Every part of it works just as the business brief describes, frustrations included.

In the Re:Design program, each team owns one stage of the subscriber journey and redesigns it:

| Team | What you redesign | Start in the app | Start in the code |
|---|---|---|---|
| **1. Onboarding** | The 7-day free trial: sign-up, setup quiz, first class | Account → **Log out** (or `/#/welcome`) | [onboarding.config.ts](src/onboarding/onboarding.config.ts) |
| **2. Engagement** | The first month: home, classes, what happens after a class | **Today** and **Classes** | [engagement.config.ts](src/engagement/engagement.config.ts) |
| **3. Monetization** | The coaching add-on | Account → **Coaching** | [coaching.config.ts](src/coaching/coaching.config.ts) |
| **4. Retention** | The cancellation flow | Account → **Manage Subscription** | [flow.config.ts](src/cancellation-flow/flow.config.ts) |

This repository is your starting point. You'll make your own copy, run it, and change it into your team's solution.

> 📄 **Read the brief first:** [docs/brief.md](docs/brief.md): the shared company brief, then your team's vertical
> 🧭 **Walkthrough of the current app, vertical by vertical:** [docs/current-flow.md](docs/current-flow.md)
> 🌱 **New to code, Git or the terminal?** Start with [docs/beginners-guide.md](docs/beginners-guide.md). It goes step by step.

---

## 1. Get your own copy

You'll want your own copy on GitHub so that your work stays yours after the program ends.

1. Sign in to [github.com](https://github.com). Create a free account if you don't have one.
2. On this repository's page, click the green **Use this template** button, then **Create a new repository**.
3. Give it a name, for example `thrivewell-redesign-yourname`, and click **Create repository**.

You now have your own copy, completely separate from the original. Nothing you do can break anyone else's.

## 2. Run it on your computer

You need **Node.js** (version 20.19 or newer) and **Git**. [The beginner's guide](docs/beginners-guide.md) shows how to install both.

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
npm install      # only the first time: downloads what the app needs
npm run dev      # starts the app and opens it in your browser
```

To stop the app, click in the terminal and press `Ctrl + C`. To start it again later, run `npm run dev`.

📱 **To try it on your phone:** when `npm run dev` is running, the terminal shows a `Network:` address such as `http://192.168.1.20:5173`. Open that address on your phone. Your phone must be on the same Wi-Fi.

## 3. Try the current app

Walk through your team's part first, then skim the others. [docs/current-flow.md](docs/current-flow.md) has the step-by-step for each. **Refresh the page** at any point to reset the demo.

- **Onboarding:** go to **Account → Log out**, or open `/#/welcome`. Sign up, pick a plan, enter the (fake, pre-filled) card and answer the 12-question quiz. Notice that the app never tells you you're on a trial: that's part of the as-is problem. **Log in** on the welcome screen takes you back to the demo member.
- **Engagement:** on **Today**, open a class and press ▶. Time runs fast, so it finishes in under a minute. See where "Great job!" takes you, then try to find a class under 20 minutes.
- **Monetization:** look for coaching anywhere outside **Account**. Then go to **Account → Coaching** and subscribe. To start the app as someone who already has coaching, set `hasCoaching: true` in [src/data/member.ts](src/data/member.ts).
- **Retention:** go to **Account → Manage Subscription** and try to cancel. Count the screens and time it. The brief's benchmark is a median of **4–6 screens and about 3 minutes**. Measure your redesign the same way.

![The current cancellation flow: Account Settings → Manage Subscription → Discount offer → Required survey → Confirm](docs/images/as-is-cancellation-flow.png)

**Testing as your own persona:** the app has no built-in personas; each team brings its own. Open [src/data/member.ts](src/data/member.ts) and edit `EXISTING_MEMBER` (name, state, how long they've subscribed, how active they are, whether they have coaching), then save.

## 4. Where things live

| I want to change… | Look in |
|---|---|
| **The cancellation steps** (remove, reorder, rename) | [src/cancellation-flow/flow.config.ts](src/cancellation-flow/flow.config.ts) ← start here |
| The Manage Subscription screen (pause offer, faint cancel link) | [src/cancellation-flow/ManageSubscription.tsx](src/cancellation-flow/ManageSubscription.tsx) |
| One cancellation screen (discount, survey, confirm) | [src/cancellation-flow/steps/](src/cancellation-flow/steps/) |
| The screens shown at the end (cancelled, paused…) | [src/cancellation-flow/OutcomePage.tsx](src/cancellation-flow/OutcomePage.tsx) |
| Different rules for different US states | [src/state-rules/stateRules.ts](src/state-rules/stateRules.ts) |
| Account Settings list | [src/screens/Account.tsx](src/screens/Account.tsx) |
| **Sign-up and the free trial** (quiz questions, plans, small print) | [src/onboarding/onboarding.config.ts](src/onboarding/onboarding.config.ts) ← start here for onboarding |
| **Home catalog, class player, "Great job!" screen** | [src/engagement/engagement.config.ts](src/engagement/engagement.config.ts) ← start here for engagement |
| **Coaching add-on** (price, bios, Subscribe wording) | [src/coaching/coaching.config.ts](src/coaching/coaching.config.ts) ← start here for coaching |
| The class catalog (lengths, dates, captions) | [src/data/content.ts](src/data/content.ts) |
| The signed-in member (edit to match your persona) | [src/data/member.ts](src/data/member.ts) |
| Colours, fonts, corner radius | [src/styles/index.css](src/styles/index.css) |
| Other screens (Today, Classes, Meals, Account) | [src/screens/](src/screens/) |
| Buttons, cards, inputs (shadcn/ui building blocks) | [src/components/ui/](src/components/ui/) |
| Which screen appears at which address | [src/App.tsx](src/App.tsx) |

## 5. Built with

- **[React](https://react.dev)** for the screens, written in TypeScript (`.tsx` files).
- **[shadcn/ui](https://ui.shadcn.com)** for the buttons, cards, drawers and other ready-made components. They're copied into `src/components/ui/`, so you can open and change them.
- **[Tailwind CSS](https://tailwindcss.com)** for styling. The class names such as `rounded-xl bg-card p-4` describe the look directly in the code.
- **[Lucide](https://lucide.dev/icons)** for icons. Browse the site, then use an icon by name, e.g. `import { Heart } from 'lucide-react'`.
- **[Vite](https://vite.dev)** runs the app while you work.

There's **no real backend**. All the data is made up, and refreshing the page resets everything.

**Adding more shadcn/ui components:** run `npx shadcn@latest add <name>`, for example `npx shadcn@latest add checkbox`. You'll find the full list at [ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components).

## 6. Working with an AI assistant

You're encouraged to use Claude, Cursor, Copilot or similar tools. This repo includes an [AGENTS.md](AGENTS.md) file that tells AI tools how the project is organised, so they give better help. Using Cursor? The [beginner's guide](docs/beginners-guide.md#7-making-changes-with-an-ai-agent-such-as-claude-code) shows how to set up an AI agent such as Claude Code there and make changes by chatting with it. Some prompts to try:

- *"Explain what happens, file by file, when a new user signs up at /#/welcome."* (Onboarding)
- *"Show trial users how many days are left and what they'll be charged, on the home screen."* (Onboarding)
- *"After the Great job! screen, suggest one short class to do next instead of going straight home."* (Engagement)
- *"Add a filter on the Classes tab for classes under 20 minutes."* (Engagement)
- *"Add a 'What a coach does each week' section to the coaching page, using shadcn/ui components."* (Monetization)
- *"Rename Manage Subscription to Cancel or pause subscription and make Cancel a clear button instead of a grey link."* (Retention)
- *"Use src/state-rules/stateRules.ts so users in Colorado skip the discount offer."* (Retention)

**Tip:** ask for one change at a time, check the result in the browser, then save your work (below) before the next change.

## 7. Save your work

Saving a file only changes it on the computer you're working on. To store a version on GitHub, you **commit** (take a snapshot) and **push** (upload it).

- **In VS Code or Cursor:** open the **Source Control** panel (the branching icon on the left), type a short message such as `Remove survey step`, click **Commit**, then **Sync / Push**.
- **In the terminal:**
  ```bash
  git add .
  git commit -m "Remove survey step"
  git push
  ```

Commit often. Each commit is a checkpoint you can go back to.

## 8. Share your version

To get a link you can send to your team or put in a presentation:

1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account. It's free.
2. Click **Add New → Project** and pick your repository.
3. Leave all the settings as they are and click **Deploy**.

After a minute you'll have a public link. Every time you push a change, the link updates automatically. [Netlify](https://netlify.com) works the same way (build command `npm run build`, publish folder `dist`).

## 9. Troubleshooting

| Problem | Try this |
|---|---|
| `npm: command not found` | Node.js isn't installed. See [the beginner's guide](docs/beginners-guide.md#2-install-nodejs). |
| Error mentioning the Node version | Install the current LTS version from [nodejs.org](https://nodejs.org). |
| `Port 5173 is in use` | The app is already running in another terminal. Use that one, or close it with `Ctrl + C`. |
| The page is blank or shows an error | Read the terminal; it usually names the file and line. Undo your last change, or ask your AI assistant to explain the error. |
| The app is in a strange state | Refresh the page. |
| Something is very broken | In Source Control, discard your changes since the last commit. Or in the terminal: `git restore .` |
| Missing packages after pulling changes | Run `npm install` again. |

Useful commands:

| Command | What it does |
|---|---|
| `npm run dev` | Start the app while you work |
| `npm run build` | Build the app for sharing (what Vercel runs) |
| `npm run check` | Check the code for type mistakes |

---

### For facilitators

- Turn on **Settings → General → Template repository** for this repo, so the **Use this template** button appears.
- The as-is app follows each vertical's "What exists today" list step by step. [docs/current-flow.md](docs/current-flow.md) lists, per vertical, where the app had to fill in details the brief doesn't give (such as the annual and coaching prices), plus points worth clarifying with participants.
- [docs/brief.md](docs/brief.md) is a copy of the facilitators' Notion brief. If the Notion page changes, update this copy too.
