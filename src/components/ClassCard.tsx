/* One class in a catalog grid. Tapping it opens the class screen. */
import { Bike, Dumbbell, Flower2, Play, StretchHorizontal, Zap, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Badge } from '@/components/ui/badge';
import { toneClasses, type ClassCategory, type FitnessClass } from '@/data/content';
import { engagementConfig } from '@/engagement/engagement.config';
import { cn } from '@/lib/utils';

export const categoryIcon: Record<ClassCategory, LucideIcon> = {
  Strength: Dumbbell,
  Yoga: Flower2,
  HIIT: Zap,
  Mobility: StretchHorizontal,
  Cardio: Bike,
};

export function ClassCard({ fitnessClass: c }: { fitnessClass: FitnessClass }) {
  const Icon = categoryIcon[c.category];
  const tone = toneClasses[c.tone];
  const isNew = c.addedDaysAgo <= engagementConfig.newBadgeDays;

  return (
    <Link
      to={`/classes/${c.id}`}
      className="group overflow-hidden rounded-xl border bg-card text-left shadow-sm transition-shadow hover:shadow-md"
    >
      <div className={cn('relative flex h-36 items-center justify-center overflow-hidden', tone.soft)}>
        {/* Decorative circles, echoing the home screen's hero card */}
        <span className={cn('absolute -right-8 -bottom-10 size-28 rounded-full opacity-20', tone.solid)} aria-hidden />
        <span className={cn('absolute right-14 -bottom-5 size-12 rounded-full opacity-15', tone.solid)} aria-hidden />
        <Icon className={cn('relative size-12 opacity-80 transition-transform group-hover:scale-110', tone.text)} strokeWidth={1.5} />
        <Badge className="absolute top-3 left-3 bg-card text-foreground">{c.minutes} min</Badge>
        {isNew && <Badge className="absolute top-3 right-3 bg-foreground text-background">New</Badge>}
        <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-opacity group-hover:opacity-100">
          <Play className="size-4 fill-current" />
        </span>
      </div>
      <div className="p-4">
        <p className="font-medium">{c.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {c.coach} · {c.level}
        </p>
      </div>
    </Link>
  );
}
