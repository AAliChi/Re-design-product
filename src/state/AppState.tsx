/*
 * App state — the "pretend backend".
 * ------------------------------------------------------------------
 * There is no server. This file keeps track of:
 *   • who is signed in (starts as EXISTING_MEMBER in data/member.ts)
 *   • a new user's sign-up details while they go through onboarding
 *   • the subscription: active / paused / cancelled, plus any discount
 *
 * Nothing is saved: refreshing the page resets the demo.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { EXISTING_MEMBER, type BillingPeriod, type Member } from '@/data/member';
import { onboardingConfig } from '@/onboarding/onboarding.config';
import { addDays, addMonths, todayIndex } from '@/utils/format';

export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';

export interface Subscription {
  status: SubscriptionStatus;
  /** ISO date — when a pause ends. */
  pausedUntil?: string;
  /** ISO date — when access ends after cancelling. */
  endsOn?: string;
  /** Set when the user accepted a retention discount. */
  discount?: { percent: number; months: number };
}

/** What a new user has told us so far during sign-up. */
export interface SignUp {
  name: string;
  email: string;
  planId: BillingPeriod;
  /** Setup quiz answers, by question id. Saved, but nothing in the app uses them (as-is). */
  quizAnswers: Record<string, string[]>;
}

interface AppStateValue {
  member: Member;
  subscription: Subscription;
  /** Next billing date for the signed-in member. */
  nextBillingDate: Date;

  /** Onboarding */
  signUp: SignUp;
  updateSignUp: (changes: Partial<SignUp>) => void;
  /** Called when a new user enters their card: they become a member on a (hidden) free trial. */
  startTrial: () => void;
  /** "Log out": start sign-up from scratch. "Log in" afterwards returns to EXISTING_MEMBER. */
  signOut: () => void;

  /** Engagement: record a finished class (adds to this week's minutes and the streak). */
  completeClass: (minutes: number) => void;

  /** Coaching: add the paid coaching add-on. */
  subscribeToCoaching: () => void;

  /** Subscription */
  pauseSubscription: (months: number) => void;
  applyDiscount: (percent: number, months: number) => void;
  cancelSubscription: () => void;
  resumeSubscription: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

const EMPTY_SIGN_UP: SignUp = { name: '', email: '', planId: onboardingConfig.defaultPlan, quizAnswers: {} };

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<Member>(EXISTING_MEMBER);
  const [signUp, setSignUp] = useState<SignUp>(EMPTY_SIGN_UP);
  const [subscription, setSubscription] = useState<Subscription>({ status: 'active' });
  const nextBillingDate = useMemo(() => addDays(new Date(), member.plan.daysUntilBilling), [member]);

  const value: AppStateValue = {
    member,
    subscription,
    nextBillingDate,

    signUp,
    updateSignUp: (changes) => setSignUp((s) => ({ ...s, ...changes })),

    startTrial: () => {
      const plan = onboardingConfig.plans.find((p) => p.id === signUp.planId) ?? onboardingConfig.plans[0];
      setMember({
        name: signUp.name || onboardingConfig.socialSignInName,
        email: signUp.email,
        city: EXISTING_MEMBER.city,
        stateCode: EXISTING_MEMBER.stateCode,
        tenureMonths: 0,
        // The first charge happens automatically when the trial ends.
        plan: { name: 'ThriveWell Plus', price: plan.price, period: plan.period, daysUntilBilling: onboardingConfig.trialDays },
        onTrial: true,
        hasCoaching: false,
        usage: { streakDays: 0, classesCompleted: 0, weekMinutes: [0, 0, 0, 0, 0, 0, 0] },
      });
      setSubscription({ status: 'active' });
    },

    signOut: () => {
      // "Log in" on the welcome screen brings back the demo member.
      setMember(EXISTING_MEMBER);
      setSignUp(EMPTY_SIGN_UP);
      setSubscription({ status: 'active' });
    },

    completeClass: (minutes) =>
      setMember((m) => {
        const day = todayIndex();
        const firstToday = m.usage.weekMinutes[day] === 0;
        return {
          ...m,
          usage: {
            ...m.usage,
            classesCompleted: m.usage.classesCompleted + 1,
            streakDays: firstToday ? m.usage.streakDays + 1 : m.usage.streakDays,
            weekMinutes: m.usage.weekMinutes.map((v, i) => (i === day ? v + minutes : v)),
          },
        };
      }),

    subscribeToCoaching: () => setMember((m) => ({ ...m, hasCoaching: true })),

    pauseSubscription: (months) =>
      setSubscription((s) => ({ ...s, status: 'paused', pausedUntil: addMonths(new Date(), months).toISOString() })),

    applyDiscount: (percent, months) => setSubscription({ status: 'active', discount: { percent, months } }),

    // Access continues until the end of the period that has already been paid for.
    cancelSubscription: () => setSubscription({ status: 'cancelled', endsOn: nextBillingDate.toISOString() }),

    resumeSubscription: () => setSubscription({ status: 'active' }),
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside <AppStateProvider>');
  return ctx;
}
