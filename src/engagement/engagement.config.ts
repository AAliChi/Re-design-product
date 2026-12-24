/*
 * ============================================================================
 *  ENGAGEMENT SETTINGS  ← start here when redesigning the first month
 * ============================================================================
 *
 * This file controls the AS-IS habit loop (Vertical 2 of the brief):
 *
 *   Home (/#/)                  The same catalog every visit, newest first.
 *                               No suggested plan, no "up next", no schedule.
 *     → Class (/#/classes/c1)    A pretend video player. Small text, and some
 *                               older classes have no captions.
 *     → "Great job!"            Shown after finishing a class…
 *     → back to Home            …then straight back. No next step.
 *
 * What the app deliberately does NOT have, because it doesn't exist today:
 *   • a suggested plan or "next class"
 *   • a way to schedule a class ahead of time
 *   • reminders or notifications
 *   • a filter for class length (short classes are old, so they sit at the
 *     bottom of the newest-first list)
 *
 * The class catalog itself is in src/data/content.ts. The brief says the
 * content team can't make many new classes this quarter, but cutting
 * existing ones into shorter pieces is possible.
 */
import type { FitnessClass } from '@/data/content';

export type CatalogSort = 'newest' | 'shortest' | 'longest';

export const engagementConfig = {
  home: {
    heading: 'New classes',
    /** How the home catalog is ordered. Today: newest first. */
    sort: 'newest' as CatalogSort,
  },

  /** Order on the Classes tab. Today: also newest first. */
  classesSort: 'newest' as CatalogSort,

  /** Classes added within this many days get a "New" badge. */
  newBadgeDays: 7,

  /** The screen after finishing a class. */
  finishScreen: {
    title: 'Great job!',
    body: 'You finished {class}.',
    button: 'Back to home',
    /** Where the button goes. Today: the home screen. */
    goTo: '/',
  },
};

export function sortClasses(list: FitnessClass[], sort: CatalogSort): FitnessClass[] {
  const copy = [...list];
  if (sort === 'shortest') return copy.sort((a, b) => a.minutes - b.minutes);
  if (sort === 'longest') return copy.sort((a, b) => b.minutes - a.minutes);
  return copy.sort((a, b) => a.addedDaysAgo - b.addedDaysAgo);
}
