# ThriveWell business briefs

Every team works on the same company, ThriveWell, but each team owns a different part of the product. Read the shared company brief and the user details first, then your team's vertical.

- **Shared brief and user details:** everyone reads these. They are the same for every team.
- **Your vertical:** your team's problem, goal and constraints for the next six weeks.
- **Other verticals:** worth a skim. Your decisions will touch theirs, and in Week 5 you will give feedback on another team's work.

How each "What exists today" list shows up in the app is in [current-flow.md](current-flow.md).

---

## Shared company brief

ThriveWell is a mid-size subscription wellness app with three features: on-demand fitness classes, meal planning and 1:1 coaching. It has a loyal user base, and many people have subscribed for several years.

| Fact | Value |
|---|---|
| Active subscribers | About 340,000, across all 50 US states |
| Average subscriber tenure | 14 months |
| Monthly voluntary churn | 4.2% |
| How most people join | A 7-day promotional free trial |
| Trials that don't convert to paid | About 40% |

### This year's company goal

Leadership wants sustainable growth: more people joining, staying and getting value, without relying on tricks or dark patterns. Recent complaints, bad app store reviews and new consumer regulations have made this a priority.

### Constraints for every team

- Small product team and limited engineering capacity this quarter
- Changes should be ready to roll out within the current quarter or should have a plan ready in-case changes are too widespread
- No pricing changes
- A real legal team exists and will review final directions. Focus on product and experience decisions, not legal text.

### How the teams fit together

Each team owns one stage of the subscriber journey: onboarding, engagement, monetization and retention. Stay inside your own area, but name any place where your decision affects another team. Those handoffs are part of the work.

## What we know about users

These are raw details from ThriveWell's data, support tickets and app reviews.

### From usage data

- Most subscribers are 25 to 45 years old.
- About 60% use only the mobile app. The rest also use the web app.
- Most people use one feature, usually fitness classes. Fewer than 1 in 5 use meal planning.
- Coaching has the highest satisfaction score of any feature, but most subscribers don't know it exists.
- Long-time subscribers (over a year) tend to use the app weekly and on a set routine.
- New subscribers on a promotional trial are the group most likely to leave in the first three months.

### From support tickets

- Many tickets come from people with irregular schedules: shift workers such as nurses, parents, small business owners and frequent travelers.
- A common theme: "I only have 15 or 20 minutes, and I can't find anything that short."
- Some users tried to pause during a busy month and gave up partway through.
- Some tickets mention small text in the class player and missing captions on some videos.
- Users in some states, such as Colorado, have asked why cancelling isn't simpler, citing state rules.

### From app reviews

- Price comes up often. Some users stayed only because they were offered a discount.
- Happy, long-time users write the angriest reviews when something frustrates them, because they feel let down.
- Common reasons people give for joining: getting back into fitness, eating better and wanting someone to keep them accountable.
- People who use coaching describe it as "the reason I stay."

---

## Vertical 1: Onboarding, the first week

Redesign the 7-day free trial, from the first time someone opens the app to the moment it becomes a paid subscription, so more trial users see the value and choose to stay. This team owns the whole trial: the setup, the first class, any messages sent during the trial, and how the end of the trial is communicated.

### Why now

About 40% of trial users never become paying subscribers, and the promotional trial is ThriveWell's main source of new members. Marketing is planning a bigger trial campaign next quarter, so every point of conversion lost now will be multiplied.

### What exists today

1. The user downloads the app and creates an account with email, Apple or Google sign-in.
2. They choose a monthly or annual plan. Both start with the same 7-day free trial.
3. They must enter card details to start the trial. The screen says "Free for 7 days" in large text. The price and the fact that it renews automatically appear in small print underneath.
4. A 12-question setup quiz asks about goals, fitness level, diet, schedule and equipment. Every question is required.
5. The user sees a home screen with the full class catalog.
6. A single welcome email arrives on day 1.
7. At the end of day 7, the card is charged automatically for the plan they chose, and a receipt email follows.
8. To avoid being charged, users have to cancel before the trial ends, using the same cancellation flow as paying subscribers (see Vertical 4).

### Known problems

- Most drop-off happens during the setup quiz. Many users quit around question 6 or 7.
- Quiz answers aren't used in a visible way. Users finish it and still see the same full catalog as everyone else.
- More than half of trial users never book or start a first class.
- Meal planning and coaching are never introduced during the trial.
- Some users say they were surprised to be charged on day 8.

### Success metric

Trial-to-paid conversion rate. A useful early signal along the way: the share of trial users who finish a first class.

### Constraints and out of scope

- The trial stays 7 days, and its price and terms don't change.
- Marketing owns ads and the landing page. Your work starts once the user opens the app.
- Out of scope: the first month after someone becomes a paying subscriber (Engagement), coaching upsells (Monetization) and the cancellation flow (Retention).

### What we're asking

Decide what a new user really needs to tell ThriveWell up front, what can wait, and how to get them to a first class they'll actually finish. Then decide how the trial should end: what users are told, when, and how they choose to continue, so nobody is surprised by a charge.

---

## Vertical 2: Engagement, building the habit

Help new paying subscribers build a regular routine in their first month after the free trial ends.

### Why now

Users who complete 3 workouts in their first month as paying subscribers stay about twice as long as those who don't. Today, most new subscribers take a class or two and then drift away, and many of them end up in the cancellation flow within three months.

### What exists today

1. After finishing a class, the user sees a "Great job!" screen and is returned to the home screen.
2. The home screen shows the same catalog every visit, sorted by newest classes.
3. There is no suggested plan, no way to schedule a class ahead of time and no reminders.
4. Most classes run 45 minutes or longer. Only a few are under 20 minutes, and they are hard to find.

### Known problems

- After the first class, the app gives no next step. Users have to decide what to do and when, every time.
- Support tickets show many users only have 15 to 20 minute windows, and they can't find classes that fit.
- People with irregular schedules, such as shift workers and parents, can't build a fixed routine, and the app doesn't adapt to them.
- Users who mean to come back keep putting it off until they lapse.

### Success metric

Share of new paying subscribers who complete 3 workouts within their first 30 days after the trial.

### Constraints and out of scope

- The content team can't produce many new classes this quarter. Work mostly with the catalog you have, though cutting existing classes into shorter pieces is possible.
- Notifications must be easy to control and turn off. Users already complain about apps that nag.
- Out of scope: everything during the free trial (Onboarding), coaching upsells (Monetization) and the cancellation flow (Retention).

### What we're asking

Decide what the app should do once someone becomes a paying subscriber to help them keep coming back, and how it should fit around real, messy schedules. Show how your direction gets someone from one workout to three.

---

## Vertical 3: Monetization, the coaching upgrade

Grow adoption of the coaching add-on without pushy upselling that hurts trust.

### Why now

Coaching has the highest satisfaction of any feature, and users who have it say it's "the reason I stay." Yet only about 3% of subscribers use it. Leadership sees it as the best way to grow revenue per subscriber this year, but is wary after the backlash against the cancellation flow.

### What exists today

1. Coaching is a paid add-on on top of the base subscription.
2. The only way to find it is a "Coaching" tab inside the Profile menu.
3. The coaching page lists coach bios and a price, with a "Subscribe" button. There is no way to try it first.
4. A promotional email about coaching goes out once a quarter to all subscribers.

### Known problems

- Most subscribers don't know coaching exists.
- Those who find it can't tell what a coach actually does week to week, or whether it's worth the price.
- Price comes up often in reviews, so a hard sell is likely to backfire.
- Coaches have limited capacity. A sudden jump in sign-ups could mean slow responses and unhappy users.

### Success metric

Coaching adoption rate, with no drop in coaching satisfaction.

### Constraints and out of scope

- The coaching price stays the same this quarter, though trials or bundles can be proposed.
- Coach capacity is limited, so growth needs to be gradual.
- Out of scope: the base subscription price, the first week of the trial (Onboarding) and cancellation (Retention).

### What we're asking

Decide who coaching is really for, when and where those people should first hear about it, and how they can judge whether it's worth it. Explain how you'll grow adoption without the tactics that hurt the cancellation flow.

---

## Vertical 4: Retention, the cancellation flow

Redesign the cancellation flow so it is simple and low-friction, while keeping as much retained revenue as possible.

### Why now

Subscription cancellation is under real regulatory pressure. Some states, including Colorado, already require simple cancellation, and those rules cover more kinds of subscriptions in 2026. Other states and cities are moving the same way, but the rules aren't consistent and there is no single federal standard. Regulators and courts increasingly treat the design of the flow itself as the thing being regulated.

### What exists today

1. The user goes to Account Settings and finds "Manage Subscription." It is not labeled "Cancel"; that wording was chosen to reduce cancellations.
2. "Manage Subscription" shows a "Pause Instead" offer first, with "Cancel" as a smaller, secondary link.
3. Past the pause offer, a discount appears: "Stay for 30% off your next 3 months."
4. If they decline, a required reason survey appears before the cancel button works.
5. Only then does a final "Confirm Cancellation" button appear.

### Known problems

- This flow is the top source of complaint tickets and negative reviews. Users call it a "maze" or say they "couldn't find" cancel.
- It takes a median of 4 to 6 screens and about 3 minutes, well above what regulators now consider simple.
- About a third of monthly churn comes from users who start cancelling, give up partway, and leave anyway later. Some of them dispute the charge with their bank, and each chargeback costs a fee and hurts ThriveWell's standing with its payment processor.
- Many users pick random survey answers just to get through, so the data isn't useful.
- Every user sees the same flow, wherever they live.

### Success metric

Share of users who finish cancelling in a few steps, without a large rise in overall churn.

### Constraints and out of scope

- Retention offers have recovered real revenue, and leadership is wary of removing them entirely.
- Different states may have different requirements.
- Out of scope: sign-up and onboarding, pricing and plan structure, and legal text.

### What we're asking

Decide how much friction (if any) is acceptable, whether and how retention offers still appear, and how to handle rules that differ by location. Land on a direction, document your reasoning, and expect it to shift as new information comes in.
