/*
 * ============================================================================
 *  ONBOARDING SETTINGS  ← start here when redesigning the first week
 * ============================================================================
 *
 * This file controls the AS-IS sign-up and free trial (Vertical 1 of the brief):
 *
 *   /#/welcome                  Create an account (email, Apple or Google)
 *     → /#/welcome/plan          Choose monthly or annual (both have the same trial)
 *     → /#/welcome/payment       Card details. "Free for 7 days" is big, the price
 *                                and auto-renewal are in small print
 *     → /#/welcome/setup/1…12    12-question setup quiz, every question required
 *     → /#/                      Home screen. The quiz answers aren't used anywhere.
 *
 * What the app deliberately does NOT do, because it doesn't happen today:
 *   • It never tells the member they're on a trial or how many days are left.
 *   • It never warns them before the first charge.
 * The single welcome email (day 1) and the receipt (day 8) go to the member's
 * inbox, outside the app, so they don't appear here.
 *
 * Things you can try without touching any other file:
 *   • Remove questions, or set `required: false` on some of them
 *   • Make the price and renewal terms more visible (paymentScreen)
 *   • Rename the plans or change their descriptions
 *
 * The trial length and prices are fixed by the brief: change how they're
 * communicated, not what they are.
 */
import type { BillingPeriod } from '@/data/member';

export interface Plan {
  id: BillingPeriod;
  label: string;
  price: number;
  period: BillingPeriod;
  /** A short line under the plan name. */
  description: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  /** true = pick any number of answers, false = pick one. */
  multiple?: boolean;
  /** Must be answered before Continue works. Every question is required today. */
  required: boolean;
}

export const onboardingConfig = {
  trialDays: 7,

  /** The name used when someone signs in with Apple or Google (they don't type one). */
  socialSignInName: 'Sam',

  plans: [
    { id: 'month', label: 'Monthly', price: 19.99, period: 'month', description: 'Flexible, billed every month' },
    { id: 'year', label: 'Annual', price: 179.99, period: 'year', description: 'Best value, billed once a year' },
  ] as Plan[],

  /** The plan that's selected when the plan screen opens. */
  defaultPlan: 'year' as BillingPeriod,

  paymentScreen: {
    headline: 'Free for 7 days',
    subheadline: 'Unlock every class, meal plan and more.',
    button: 'Start my free trial',
    /**
     * The small print under the button. {price} and {period} are filled in.
     * Today it's tiny and low-contrast. That's the problem the brief describes.
     */
    smallPrint:
      'After your free trial, your subscription automatically renews at {price}/{period} until you cancel. Cancel anytime in Account Settings.',
  },

  /** The setup quiz: 12 questions, one per screen, all required. */
  quiz: [
    {
      id: 'goal',
      question: "What's your main goal?",
      options: ['Get back into fitness', 'Lose weight', 'Build strength', 'Eat better', 'Reduce stress', 'Stay accountable'],
      required: true,
    },
    {
      id: 'level',
      question: 'How would you describe your fitness level?',
      options: ['Just starting out', 'Getting back into it', 'Fairly active', 'Very active'],
      required: true,
    },
    {
      id: 'activities',
      question: 'Which kinds of workouts do you enjoy?',
      options: ['Strength', 'Yoga', 'HIIT', 'Mobility', 'Cardio', 'Not sure yet'],
      multiple: true,
      required: true,
    },
    {
      id: 'days',
      question: 'How many days a week do you want to work out?',
      options: ['1–2 days', '3–4 days', '5–6 days', 'Every day'],
      required: true,
    },
    {
      id: 'length',
      question: 'How long do you usually have for a workout?',
      options: ['Under 15 minutes', '15–30 minutes', '30–45 minutes', 'Over 45 minutes'],
      required: true,
    },
    {
      id: 'time',
      question: 'When do you usually work out?',
      options: ['Early morning', 'Lunchtime', 'Evening', 'It changes every week'],
      required: true,
    },
    {
      id: 'equipment',
      question: 'What equipment do you have?',
      options: ['None', 'Yoga mat', 'Dumbbells', 'Resistance bands', 'Kettlebell', 'Full gym'],
      multiple: true,
      required: true,
    },
    {
      id: 'injuries',
      question: 'Any areas we should go easy on?',
      options: ['No, all good', 'Knees', 'Back', 'Shoulders', 'Wrists', 'Other'],
      multiple: true,
      required: true,
    },
    {
      id: 'diet',
      question: 'Do you follow any particular diet?',
      options: ['No preference', 'Vegetarian', 'Vegan', 'Pescatarian', 'Keto / low-carb', 'Gluten-free'],
      required: true,
    },
    {
      id: 'allergies',
      question: 'Any food allergies?',
      options: ['None', 'Nuts', 'Dairy', 'Eggs', 'Shellfish', 'Soy'],
      multiple: true,
      required: true,
    },
    {
      id: 'cooking',
      question: 'How much time do you have to cook?',
      options: ['Under 15 minutes', '15–30 minutes', '30–60 minutes', 'I love to cook'],
      required: true,
    },
    {
      id: 'motivation',
      question: 'What keeps you motivated?',
      options: ['Tracking my progress', 'Streaks and badges', 'A coach checking in', 'Working out with music', 'Seeing results'],
      required: true,
    },
  ] as QuizQuestion[],

  /** Where the member lands after the last question. The brief: "the full class catalog". */
  afterQuizGoTo: '/',
};

/** Fills {price} and {period} into the small print. */
export function fillSmallPrint(template: string, price: string, period: BillingPeriod): string {
  return template.replace('{price}', price).replace('{period}', period);
}
