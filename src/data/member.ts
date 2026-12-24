/*
 * The member who is signed in.
 * ------------------------------------------------------------------
 * The app has no personas built in. Each team brings its own.
 *
 * There are two ways into the app:
 *   • Open the app normally (/#/)       → you're signed in as EXISTING_MEMBER below,
 *                                          a long-time paying subscriber.
 *   • Open /#/welcome, or tap Log out   → you're a brand-new user and go through
 *                                          sign-up and the 7-day free trial.
 *
 * To test with one of your team's personas, edit EXISTING_MEMBER: name, city,
 * state, how long they've subscribed, how active they are, and whether they
 * pay for coaching (hasCoaching). Everything here is made up.
 */

export type BillingPeriod = 'month' | 'year';

export interface Member {
  name: string;
  email: string;
  city: string;
  /** Two-letter US state code. Matters for state-by-state cancellation rules. */
  stateCode: string;
  /** How long they have been a member. 0 for someone who just signed up. */
  tenureMonths: number;
  plan: {
    name: string;
    price: number;
    period: BillingPeriod;
    /** Days until the next charge. */
    daysUntilBilling: number;
  };
  /**
   * True while the member is in their 7-day free trial.
   * The app never shows this to the member. That's part of the as-is problem.
   */
  onTrial: boolean;
  /** True if the member pays for the coaching add-on. Most don't (about 3%). */
  hasCoaching: boolean;
  usage: {
    streakDays: number;
    classesCompleted: number;
    /** Minutes of activity, Monday → Sunday of this week. */
    weekMinutes: number[];
    /** Used to pick "Up next" on the home screen. */
    favouriteCategory?: string;
  };
}

/** Who you are when you open the app normally. Change these to match your team's persona. */
export const EXISTING_MEMBER: Member = {
  name: 'Alex',
  email: 'alex@example.com',
  city: 'Denver',
  stateCode: 'CO',
  tenureMonths: 14,
  plan: { name: 'ThriveWell Plus', price: 19.99, period: 'month', daysUntilBilling: 12 },
  onTrial: false,
  hasCoaching: false,
  usage: {
    streakDays: 9,
    classesCompleted: 64,
    weekMinutes: [30, 0, 45, 0, 20, 0, 0],
    favouriteCategory: 'Strength',
  },
};
