/*
 * AS-IS SCREEN: Setup quiz (step 4 of Vertical 1)
 * ------------------------------------------------------------------
 * 12 questions, one per screen, at /#/welcome/setup/1 … /12.
 * Every question is required: Continue stays disabled until you answer,
 * and there's no Skip. Most real users quit around question 6 or 7.
 *
 * The answers are saved, but nothing in the app uses them. After the last
 * question everyone lands on the same home screen.
 *
 * The questions live in onboarding.config.ts.
 */
import { Check } from 'lucide-react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FlowHeader } from '@/components/FlowHeader';
import { useAppState } from '@/state/AppState';
import { cn } from '@/lib/utils';
import { onboardingConfig } from './onboarding.config';

export function SetupQuiz() {
  const navigate = useNavigate();
  const { number } = useParams();
  const { signUp, updateSignUp } = useAppState();
  const questions = onboardingConfig.quiz;
  const index = Number(number) - 1;
  const q = questions[index];

  if (!q) return <Navigate to={onboardingConfig.afterQuizGoTo} replace />;

  const selected = signUp.quizAnswers[q.id] ?? [];
  const isLast = index === questions.length - 1;
  const canContinue = !q.required || selected.length > 0;

  const toggle = (option: string) => {
    const next = q.multiple
      ? selected.includes(option)
        ? selected.filter((o) => o !== option)
        : [...selected, option]
      : [option];
    updateSignUp({ quizAnswers: { ...signUp.quizAnswers, [q.id]: next } });
  };

  const goNext = () => navigate(isLast ? onboardingConfig.afterQuizGoTo : `/welcome/setup/${index + 2}`);

  return (
    <div className="flex flex-1 flex-col">
      <FlowHeader title="Set up your plan" backTo={index === 0 ? '/welcome/payment' : `/welcome/setup/${index}`} />

      <div className="mb-6">
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Question {index + 1} of {questions.length}
        </p>
        <Progress value={((index + 1) / questions.length) * 100} className="h-1.5 bg-muted [&>div]:bg-brand" />
      </div>

      <h2 className="text-2xl font-semibold leading-tight">{q.question}</h2>
      {q.multiple && <p className="mt-1 text-sm text-muted-foreground">Choose all that apply.</p>}

      <div role={q.multiple ? 'group' : 'radiogroup'} aria-label={q.question} className="mt-5 space-y-2.5">
        {q.options.map((option) => {
          const isOn = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              role={q.multiple ? 'checkbox' : 'radio'}
              aria-checked={isOn}
              onClick={() => toggle(option)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-xl border-2 bg-card px-4 py-3.5 text-left text-sm font-medium transition-colors',
                isOn ? 'border-brand bg-brand-soft' : 'border-border hover:border-input',
              )}
            >
              {option}
              <span
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center border-2',
                  q.multiple ? 'rounded-[5px]' : 'rounded-full',
                  isOn ? 'border-brand bg-brand text-brand-foreground' : 'border-input',
                )}
              >
                {isOn && <Check className="size-3" />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto pt-8 md:mt-10">
        <Button size="lg" disabled={!canContinue} onClick={goNext} className="h-12 w-full rounded-full text-base">
          {isLast ? 'Finish' : 'Continue'}
        </Button>
      </div>
    </div>
  );
}
