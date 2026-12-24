/*
 * AS-IS SCREEN: Coaching (Vertical 3)
 * ------------------------------------------------------------------
 * Found only through Account → "Coaching". It lists coach bios and a
 * price, with a "Subscribe" button. There's no way to try it first, and
 * nothing explains what a coach actually does week to week.
 *
 * Members who already pay for coaching see their coach chat here instead.
 * The wording, price and bios are in coaching.config.ts.
 */
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { FlowHeader } from '@/components/FlowHeader';
import { toneClasses } from '@/data/content';
import { useAppState } from '@/state/AppState';
import { formatPrice } from '@/utils/format';
import { cn } from '@/lib/utils';
import { CoachChat } from './CoachChat';
import { coachingConfig } from './coaching.config';

export function CoachingPage() {
  const { member } = useAppState();
  return member.hasCoaching ? <CoachChat /> : <CoachingSalesPage />;
}

function CoachingSalesPage() {
  const { subscribeToCoaching } = useAppState();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { page, coaches, price } = coachingConfig;

  const subscribe = () => {
    subscribeToCoaching();
    setConfirmOpen(false);
    toast("You're subscribed to coaching");
  };

  return (
    <div className="mx-auto max-w-xl">
      <FlowHeader title={coachingConfig.accountEntryLabel} backTo="/account" />

      <h2 className="text-3xl font-semibold">{page.title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{page.intro}</p>

      <p className="mt-8 mb-3 px-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Our coaches</p>
      <div className="space-y-3">
        {coaches.map((c) => {
          const tone = toneClasses[c.tone];
          return (
            <Card key={c.id} className="py-5">
              <CardContent className="flex gap-4">
                <span
                  className={cn(
                    'flex size-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold',
                    tone.soft,
                    tone.text,
                  )}
                >
                  {c.initials}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {c.specialty} · {c.yearsCoaching} years
                  </p>
                  <p className="mt-2 text-sm">{c.bio}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-6 py-5">
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-1">
            <span className="font-display text-3xl font-semibold">{formatPrice(price)}</span>
            <span className="text-sm text-muted-foreground">/month</span>
          </div>
          <Button size="lg" className="h-12 rounded-full px-8 text-base" onClick={() => setConfirmOpen(true)}>
            {page.subscribeButton}
          </Button>
        </CardContent>
      </Card>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{page.confirmTitle}</DialogTitle>
            <DialogDescription>{page.confirmBody.replace('{price}', formatPrice(price))}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" className="rounded-full">
                Not now
              </Button>
            </DialogClose>
            <Button className="rounded-full" onClick={subscribe}>
              Subscribe
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
