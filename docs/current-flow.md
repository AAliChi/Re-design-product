# The current (as-is) app, vertical by vertical

This page shows how each team's **"What exists today"** list from the [brief](brief.md) appears in the app, and which file to open to change it. Each vertical has one settings file to start from (marked ←).

- [Vertical 1: Onboarding](#vertical-1-onboarding-the-first-week)
- [Vertical 2: Engagement](#vertical-2-engagement-building-the-habit)
- [Vertical 3: Monetization](#vertical-3-monetization-the-coaching-upgrade)
- [Vertical 4: Retention](#vertical-4-retention-the-cancellation-flow)

Refreshing the page resets the app to its starting state.

---

## Vertical 1: Onboarding, the first week

**How to get there:** Account → **Log out**, or open `/#/welcome`. **Log in** on the welcome screen takes you back to the demo member.
**Start here:** [src/onboarding/onboarding.config.ts](../src/onboarding/onboarding.config.ts) ← plans, card-screen wording and small print, the 12 quiz questions

| # | What the brief says | What you see in the app | File |
|---|---|---|---|
| 1 | Create an account with email, Apple or Google. | A welcome screen with three buttons. Email asks for first name, email and password. Apple and Google skip the form. | [Welcome.tsx](../src/onboarding/Welcome.tsx), [SignUpEmail.tsx](../src/onboarding/SignUpEmail.tsx) |
| 2 | Choose monthly or annual. Both have the same 7-day trial. | Two plan cards under "Try 7 days free". Annual is selected by default. | [ChoosePlan.tsx](../src/onboarding/ChoosePlan.tsx) |
| 3 | Card details required. "Free for 7 days" is large; price and auto-renewal are in small print. | A huge green "Free for 7 days". The price and "automatically renews" are in tiny, faint text under the button. The card fields are pre-filled with a fake test card. | [Payment.tsx](../src/onboarding/Payment.tsx) |
| 4 | A 12-question setup quiz. Every question is required. | One question per screen with "Question 6 of 12" and a progress bar. **Continue** stays greyed out until you answer, and there's no Skip. | [SetupQuiz.tsx](../src/onboarding/SetupQuiz.tsx) |
| 5 | A home screen with the full class catalog. | The normal home screen, the same for everyone. The quiz answers are saved but never used. | [Today.tsx](../src/screens/Today.tsx) |
| 6 | One welcome email on day 1. | Not in the app: emails go to the inbox. | — |
| 7 | Charged automatically at the end of day 7, then a receipt email. | Nothing in the app warns about it. **Manage Subscription** just shows "Next payment" 7 days from sign-up, with the price. | [ManageSubscription.tsx](../src/cancellation-flow/ManageSubscription.tsx) |
| 8 | To avoid the charge, cancel through the same flow as paying subscribers. | Exactly that: the Retention flow below, unchanged. | [src/cancellation-flow/](../src/cancellation-flow/) |

| Problem from the brief | Where to see it in the app |
|---|---|
| Drop-off around question 6 or 7 | Count the taps. Every question needs an answer, and there's no way to skip or come back later. |
| Quiz answers aren't used | Finish the quiz with any answers: home looks identical every time. |
| Over half never start a first class | Home lands you on a full catalog of mostly 45+ minute classes, with nothing to say where to begin. |
| Meal planning and coaching never introduced | Nothing in the sign-up screens or on home points to Meals or Coaching. |
| Surprised to be charged on day 8 | The small print on the card screen is the only mention of the price and auto-renewal. |

**Details the app had to fill in:**
- **Prices:** monthly is $19.99 (the existing plan price). The brief gives no annual price, so the app uses **$179.99/year**.
- **The quiz questions** are a plausible set covering goals, fitness level, diet, schedule and equipment. Edit them in `onboarding.config.ts`.
- **Apple / Google sign-in** is pretend and uses the placeholder name "Sam".
- **Location:** a new member gets the same city and state as the demo member (Denver, CO).
- **Time doesn't pass.** The app can't jump to day 8, so the automatic charge and the emails aren't simulated.

---

## Vertical 2: Engagement, building the habit

**How to get there:** the **Today** tab (home), the **Classes** tab, and any class.
**Start here:** [src/engagement/engagement.config.ts](../src/engagement/engagement.config.ts) ← catalog order, "Great job!" wording. The catalog itself is in [src/data/content.ts](../src/data/content.ts).

| # | What the brief says | What you see in the app | File |
|---|---|---|---|
| 1 | After a class, a "Great job!" screen, then back to home. | Tap a class, then ▶ to start it. Time runs fast (1 second = 1 minute), or tap **End class**. You get "Great job!" with one button: **Back to home**. | [ClassPlayer.tsx](../src/engagement/ClassPlayer.tsx), [ClassComplete.tsx](../src/engagement/ClassComplete.tsx) |
| 2 | Home shows the same catalog every visit, newest first. | A dark "Just added" card (simply the newest class, the same for everyone), a "This week" activity card, then the rest of the catalog, newest first. | [Today.tsx](../src/screens/Today.tsx) |
| 3 | No suggested plan, no scheduling, no reminders. | None of these exist. The bell icon says "No new notifications". | — |
| 4 | Most classes are 45+ minutes; the few under 20 are hard to find. | 13 of the 18 classes are 45 minutes or longer. The 3 under 20 minutes are the oldest, so they're the last three in the list, and there's no filter by length. | [content.ts](../src/data/content.ts), [Classes.tsx](../src/screens/Classes.tsx) |

| Problem from the brief | Where to see it in the app |
|---|---|
| No next step after the first class | "Great job!" offers only **Back to home**. |
| Can't find 15–20 minute classes | Scroll to the very bottom of home or Classes. Classes can be filtered by category but not by length. |
| No support for irregular schedules | There's no way to plan, schedule or be reminded. The app is the same whatever your week looks like. |
| Small text and missing captions (support tickets) | In the class player, the coach name and timer are tiny. Older classes have no captions: the captions button says so. |

**Details the app had to fill in:**
- **The class catalog:** titles, lengths, coaches, dates and which videos have captions are made up.
- **The "This week" card** (streak and minutes) isn't in the brief. It updates when you finish a class.
- **The player** is a coloured box, not a real video.

---

## Vertical 3: Monetization, the coaching upgrade

**How to get there:** Account → **Coaching** (the last row in the Account group).
**Start here:** [src/coaching/coaching.config.ts](../src/coaching/coaching.config.ts) ← price, coach bios, page wording, which coach is assigned

| # | What the brief says | What you see in the app | File |
|---|---|---|---|
| 1 | Coaching is a paid add-on. | The demo member doesn't have it. After subscribing, Manage Subscription shows a "Coaching add-on" line. | [member.ts](../src/data/member.ts) (`hasCoaching`), [ManageSubscription.tsx](../src/cancellation-flow/ManageSubscription.tsx) |
| 2 | The only way to find it is a "Coaching" tab in the Profile menu. | There's no Coach tab and nothing on home. The only entry is a "Coaching" row in Account. | [Account.tsx](../src/screens/Account.tsx) |
| 3 | Coach bios and a price, with a "Subscribe" button. No way to try it. | "1:1 Coaching", three coach cards, then **$29.99/month** and **Subscribe**. No trial and no "what to expect". | [CoachingPage.tsx](../src/coaching/CoachingPage.tsx) |
| 4 | A promotional email once a quarter. | Not in the app: emails go to the inbox. | — |

**Testing as a member who already has coaching**, either:
- **In the app:** Account → Coaching → **Subscribe** → confirm. The page turns into the chat with your coach. A refresh undoes it.
- **In the code:** set `hasCoaching: true` in `EXISTING_MEMBER` in [src/data/member.ts](../src/data/member.ts) and save. The app then starts with coaching, even after a refresh.

| Problem from the brief | Where to see it in the app |
|---|---|
| Most subscribers don't know it exists | Count the places coaching is mentioned outside Account: none. |
| Can't tell what a coach does week to week | The page has bios and a price, nothing else. |
| Coach capacity is limited | Not simulated. Every subscriber gets the same coach, and there's no waiting list. |

**Details the app had to fill in:**
- **The price:** the brief gives none, so the app uses **$29.99/month**.
- **The coaches and bios** are made up (they're also the class instructors).
- **The confirmation dialog** after tapping Subscribe.
- **Assigned coach:** you can't choose; everyone gets Jordan Ellis.
- **"Profile menu"** in the brief is the **Account** tab in this app.

---

## Vertical 4: Retention, the cancellation flow

**How to get there:** Account → **Manage Subscription**.
**Start here:** [src/cancellation-flow/flow.config.ts](../src/cancellation-flow/flow.config.ts) ← steps, labels, discount, survey options

![The as-is flow, screen by screen](images/as-is-cancellation-flow.png)

| # | What the brief says | What you see in the app | File |
|---|---|---|---|
| 1 | User finds **"Manage Subscription"** in Account Settings. It's not labelled "Cancel", on purpose. | **Account** tab → a settings list. "Manage Subscription" sits in the middle of the *Account* group, between "Connected devices" and "Payment methods". | [Account.tsx](../src/screens/Account.tsx), label set in [flow.config.ts](../src/cancellation-flow/flow.config.ts) |
| 2 | A **"Pause Instead"** offer comes first; **Cancel** is a secondary, less prominent link. | The plan card, then a large lilac "Need a break? Pause instead." card with a black button. "Cancel subscription" is small, light grey text at the very bottom of the page. | [ManageSubscription.tsx](../src/cancellation-flow/ManageSubscription.tsx) |
| 3 | A **discount offer**: "Stay for 30% off your next 3 months". | A green offer card with the discounted price. "Claim 30% off" is the big button; "No thanks, continue cancelling" is tiny grey text. | [steps/DiscountOffer.tsx](../src/cancellation-flow/steps/DiscountOffer.tsx) |
| 4 | A **required survey** before the cancel button works. | "Why are you leaving?" with a *Required* badge. **Continue** stays greyed out until a reason is picked. | [steps/ReasonSurvey.tsx](../src/cancellation-flow/steps/ReasonSurvey.tsx) |
| 5 | Only then does **"Confirm Cancellation"** appear. | "Are you sure?" with a list of what you'll lose. **Keep my membership** is the main black button; **Confirm Cancellation** is the outlined secondary one. | [steps/ConfirmCancel.tsx](../src/cancellation-flow/steps/ConfirmCancel.tsx) |
| ✓ | — | A result screen: cancelled, paused, discount applied or kept. | [OutcomePage.tsx](../src/cancellation-flow/OutcomePage.tsx) |

Counting from Account Settings, cancelling takes **5 screens**. That's within the brief's "median of 4–6 screens".

| Problem from the brief | Where to see it in the app |
|---|---|
| "Couldn't find cancel" / "a maze" | No "Cancel" wording anywhere in Account Settings; the cancel link is small, grey text at the bottom of the page. |
| 4–6 screens, ~3 minutes | Count the screens and time yourself going from Account to the result screen. |
| Random survey answers | The survey is required and blocks progress, so picking any answer is the fastest way through. |
| Same flow everywhere | [stateRules.ts](../src/state-rules/stateRules.ts) exists but nothing uses it. A member in Colorado gets exactly the same flow as a member in Texas. Change the member's `stateCode` in [member.ts](../src/data/member.ts) to try different states. |
| Chargebacks after failed cancellations | Not simulated. |

**Details the app had to fill in:**
- **The pause flow:** "Pause my membership" leads to a single screen to choose 1, 2 or 3 months, then a confirmation.
- **When access ends after cancelling:** at the end of the current billing period (for a trial user, the end of the trial).
- **What happens after accepting the discount:** the discount is applied straight away and the user lands on a "Discount applied!" screen.
- **The survey reasons:** a plausible list, editable in `flow.config.ts`.
- **Prices:** ThriveWell Plus is $19.99/month, so the 30% offer is $13.99/month.

**Two points in the brief worth discussing:**
1. **"Abandon partway" and churn.** The brief says about a third of monthly churn comes from users who start cancelling, give up partway, and leave anyway later. One reading: they give up and then cancel some other way, for example by disputing the charge with their bank. That connects to the chargeback problem.
2. **The pause story.** Support tickets say some users "tried to pause during a busy month and gave up partway through." But in the flow described, the pause option is the first thing shown. Perhaps they didn't see the pause option and went down the cancel path instead, or perhaps the pause path has its own friction. That's a useful research question.
