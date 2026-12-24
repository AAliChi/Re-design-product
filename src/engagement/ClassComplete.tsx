/*
 * AS-IS SCREEN: "Great job!" (Vertical 2)
 * ------------------------------------------------------------------
 * Shown after finishing a class. Then the member goes straight back to
 * the home screen: no suggested next class, no way to schedule one,
 * no reminder. The wording is in engagement.config.ts.
 */
import { PartyPopper } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router';
import { Button } from '@/components/ui/button';
import { findClass } from '@/data/content';
import { engagementConfig } from './engagement.config';

export function ClassComplete() {
  const { classId } = useParams();
  const c = findClass(classId);
  if (!c) return <Navigate to="/" replace />;

  const copy = engagementConfig.finishScreen;

  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-md flex-col items-center justify-center text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-energy-soft text-energy">
        <PartyPopper className="size-9" />
      </span>
      <h1 className="mt-6 text-4xl font-semibold">{copy.title}</h1>
      <p className="mt-2 text-muted-foreground">{copy.body.replace('{class}', c.title)}</p>
      <Button asChild size="lg" className="mt-8 h-12 w-full rounded-full text-base">
        <Link to={copy.goTo}>{copy.button}</Link>
      </Button>
    </div>
  );
}
