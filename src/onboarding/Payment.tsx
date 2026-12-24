/*
 * AS-IS SCREEN: Start the free trial (step 3 of Vertical 1)
 * ------------------------------------------------------------------
 * Card details are required to start the trial. "Free for 7 days" is huge;
 * the price and the fact that it renews automatically are in tiny,
 * low-contrast text under the button. The wording is in onboarding.config.ts.
 *
 * The card fields are pre-filled with a fake test card. Nothing is
 * charged, sent or saved. Never type real card details into a prototype.
 */
import { useState, type FormEvent } from 'react';
import { Lock } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FlowHeader } from '@/components/FlowHeader';
import { useAppState } from '@/state/AppState';
import { formatPrice } from '@/utils/format';
import { fillSmallPrint, onboardingConfig } from './onboarding.config';

export function Payment() {
  const navigate = useNavigate();
  const { signUp, startTrial } = useAppState();
  const plan = onboardingConfig.plans.find((p) => p.id === signUp.planId) ?? onboardingConfig.plans[0];
  const copy = onboardingConfig.paymentScreen;

  const [card, setCard] = useState({ number: '4242 4242 4242 4242', expiry: '12 / 29', cvc: '123', zip: '80202' });
  const canContinue = Object.values(card).every((v) => v.trim() !== '');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!canContinue) return;
    startTrial();
    navigate('/welcome/setup/1');
  };

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col">
      <FlowHeader title="Payment" backTo="/welcome/plan" />

      <div className="text-center">
        <h2 className="font-display text-5xl leading-none font-semibold text-brand">{copy.headline}</h2>
        <p className="mt-3 text-sm text-muted-foreground">{copy.subheadline}</p>
      </div>

      <div className="mt-8 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="card-number">Card number</Label>
          <Input
            id="card-number"
            inputMode="numeric"
            autoComplete="off"
            value={card.number}
            onChange={(e) => setCard({ ...card, number: e.target.value })}
            className="h-12"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-2">
            <Label htmlFor="expiry">Expiry</Label>
            <Input id="expiry" autoComplete="off" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} className="h-12" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cvc">CVC</Label>
            <Input id="cvc" inputMode="numeric" autoComplete="off" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} className="h-12" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zip">ZIP</Label>
            <Input id="zip" inputMode="numeric" autoComplete="off" value={card.zip} onChange={(e) => setCard({ ...card, zip: e.target.value })} className="h-12" />
          </div>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="size-3.5" /> Secure payment
        </p>
      </div>

      <div className="mt-auto pt-8 md:mt-10">
        <Button type="submit" size="lg" disabled={!canContinue} className="h-12 w-full rounded-full text-base">
          {copy.button}
        </Button>
        {/* The small print: deliberately tiny and faint, as it is today. */}
        <p className="mt-3 text-center text-[10px] leading-snug text-muted-foreground/60">
          {fillSmallPrint(copy.smallPrint, formatPrice(plan.price), plan.period)}
        </p>
      </div>
    </form>
  );
}
