/*
 * ============================================================================
 *  COACHING SETTINGS  ← start here when redesigning the coaching upgrade
 * ============================================================================
 *
 * This file controls the AS-IS coaching add-on (Vertical 3 of the brief):
 *
 *   Account (/#/account)
 *     → "Coaching" row               the ONLY way to find it (no tab, nothing on home)
 *     → Coaching page                coach bios, a price and a "Subscribe" button
 *       (/#/account/coaching)        no trial, nothing about what a coach does week to week
 *     → Subscribe                    the member's coach chat appears on the same page
 *
 * What the app deliberately does NOT have, because it doesn't exist today:
 *   • any mention of coaching outside Account (no tab, no home card, no prompt)
 *   • a free trial, sample session or "what to expect"
 *   • a way to choose your coach
 * The quarterly promotional email goes to the inbox, outside the app.
 *
 * Things you can try without touching any other file:
 *   • Change the page wording or the Subscribe button label
 *   • Edit the coach bios
 *
 * The brief says the coaching price stays the same this quarter, and coach
 * capacity is limited, so growth needs to be gradual.
 */

export interface Coach {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  yearsCoaching: number;
  bio: string;
  tone: 'brand' | 'energy' | 'calm' | 'sky' | 'rose';
}

export const coachingConfig = {
  /** The label of the row in Account. */
  accountEntryLabel: 'Coaching',

  /** The add-on price, on top of the base subscription. */
  price: 29.99,

  page: {
    title: '1:1 Coaching',
    intro: 'Work with a certified ThriveWell coach.',
    subscribeButton: 'Subscribe',
    /** The confirmation after tapping Subscribe. {price} is filled in. */
    confirmTitle: 'Subscribe to coaching?',
    confirmBody: '{price}/month will be added to your ThriveWell subscription, starting today.',
  },

  coaches: [
    {
      id: 'jordan',
      name: 'Jordan Ellis',
      initials: 'JE',
      specialty: 'Strength & habits',
      yearsCoaching: 9,
      bio: 'NASM-certified trainer. Former college rower. Believes in steady progress over big promises.',
      tone: 'brand',
    },
    {
      id: 'amara',
      name: 'Amara Lee',
      initials: 'AL',
      specialty: 'Yoga & recovery',
      yearsCoaching: 7,
      bio: 'RYT-500 yoga teacher and physiotherapy assistant. Specialises in mobility and injury recovery.',
      tone: 'calm',
    },
    {
      id: 'theo',
      name: 'Theo Park',
      initials: 'TP',
      specialty: 'HIIT & endurance',
      yearsCoaching: 6,
      bio: 'Marathon runner and ACE-certified coach. Loves helping busy people fit training into their week.',
      tone: 'energy',
    },
  ] as Coach[],

  /** The coach a member gets when they subscribe. They can't choose today. */
  assignedCoachId: 'jordan',
};

export function assignedCoach(): Coach {
  return coachingConfig.coaches.find((c) => c.id === coachingConfig.assignedCoachId) ?? coachingConfig.coaches[0];
}
