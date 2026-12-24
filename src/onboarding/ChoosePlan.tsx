/*
 * AS-IS SCREEN: Choose a plan (step 2 of Vertical 1)
 * Monthly or annual. Both start with the same 7-day free trial.
 */
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FlowHeader } from '@/components/FlowHeader';
import { useAppState } from '@/state/AppState';
import { formatPrice } from '@/utils/format';
import { cn } from '@/lib/utils';
import { onboardingConfig } from './onboarding.config';

export function ChoosePlan() {
  const navigate = useNavigate();
  const { signUp, updateSignUp } = useAppState();

  return (
    <div className="flex flex-1 flex-col">
      <FlowHeader title="Choose your plan" backTo="/welcome" />

      <h2 className="text-2xl font-semibold leading-tight">Try {onboardingConfig.trialDays} days free</h2>
      <p className="mt-1 text-sm text-muted-foreground">Every plan includes all classes, meal plans and progress tracking.</p>

      <div role="radiogroup" aria-label="Plans" className="mt-6 space-y-3">
        {onboardingConfig.plans.map((plan) => {
          const selected = signUp.planId === plan.id;
          return (
            <button
              key={plan.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => updateSignUp({ planId: plan.id })}
              className={cn(
                'flex w-full items-center gap-4 rounded-xl border-2 bg-card p-4 text-left transition-colors',
                selected ? 'border-brand' : 'border-border hover:border-input',
              )}
            >
              <span
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-full border-2',
                  selected ? 'border-brand bg-brand text-brand-foreground' : 'border-input',
                )}
              >
                {selected && <Check className="size-3.5" />}
              </span>
              <span className="flex-1">
                <span className="flex items-center gap-2 font-semibold">
                  {plan.label}
                  {plan.id === 'year' && <Badge className="bg-brand-soft text-brand">Best value</Badge>}
                </span>
                <span className="block text-sm text-muted-foreground">{plan.description}</span>
              </span>
              <span className="text-right">
                <span className="block font-display text-lg font-semibold">{formatPrice(plan.price)}</span>
                <span className="block text-xs text-muted-foreground">/{plan.period}</span>
              </span>
            </button>
          );
        })}
      </div>

      <Button size="lg" className="mt-auto h-12 w-full rounded-full text-base md:mt-10" onClick={() => navigate('/welcome/payment')}>
        Continue
      </Button>
    </div>
  );
}
