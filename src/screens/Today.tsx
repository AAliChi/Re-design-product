/*
 * AS-IS SCREEN: Home
 * ------------------------------------------------------------------
 * What the Engagement brief describes: the home screen shows the same
 * catalog on every visit, sorted by newest. There's no suggested plan,
 * no "up next for you", no schedule and no reminders. The member decides
 * what to do, and when, every time.
 *
 * The big card at the top is simply the newest class (the first item in
 * the catalog), not a recommendation. It's the same for everyone.
 *
 * Settings for this screen are in src/engagement/engagement.config.ts.
 */
import { ChevronRight, Clock, Flame, Play } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SubscriptionBanner } from '@/components/SubscriptionBanner';
import { ClassCard } from '@/components/ClassCard';
import { WeekBars } from '@/components/WeekBars';
import { classes } from '@/data/content';
import { engagementConfig, sortClasses } from '@/engagement/engagement.config';
import { useAppState } from '@/state/AppState';
import { formatLongDate, greeting } from '@/utils/format';

export function Today() {
  const { member } = useAppState();
  const [newest, ...rest] = sortClasses(classes, engagementConfig.home.sort);
  const weekTotal = member.usage.weekMinutes.reduce((a, b) => a + b, 0);

  return (
    <div>
      <div className="mb-5 md:mb-8">
        <p className="text-sm text-muted-foreground">{formatLongDate(new Date())}</p>
        <h1 className="mt-1 text-3xl font-semibold md:text-4xl">
          {greeting()}, {member.name}
        </h1>
      </div>

      <SubscriptionBanner />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* The newest class: same for everyone, not a recommendation */}
        <section className="relative overflow-hidden rounded-2xl bg-foreground p-6 text-background md:p-8 lg:col-span-2">
          <div className="absolute -right-12 -bottom-16 size-56 rounded-full bg-energy/80 md:size-72" aria-hidden />
          <div className="absolute right-16 -bottom-6 size-24 rounded-full bg-calm/80 md:right-24 md:size-32" aria-hidden />
          <p className="relative text-xs font-medium tracking-wide text-background/60 uppercase">Just added</p>
          <h2 className="relative mt-3 max-w-sm text-2xl leading-tight font-semibold md:text-4xl">{newest.title}</h2>
          <p className="relative mt-2 flex items-center gap-2 text-sm text-background/70">
            <Clock className="size-4" /> {newest.minutes} min · {newest.level} · with {newest.coach}
          </p>
          <Button
            asChild
            size="lg"
            className="relative mt-6 rounded-full bg-background text-foreground hover:bg-background/90 md:mt-10"
          >
            <Link to={`/classes/${newest.id}`}>
              <Play className="fill-current" /> Start class
            </Link>
          </Button>
        </section>

        {/* This week: streak + minutes per day */}
        <Card className="gap-3">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-base">This week</CardTitle>
            <span className="flex items-center gap-1.5 rounded-full bg-energy-soft px-2.5 py-1 text-xs font-semibold text-energy">
              <Flame className="size-3.5" /> {member.usage.streakDays}-day streak
            </span>
          </CardHeader>
          <CardContent>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Active time</p>
            <p className="mb-4 font-display text-4xl font-semibold text-energy">{weekTotal} min</p>
            <WeekBars values={member.usage.weekMinutes} />
          </CardContent>
        </Card>
      </div>

      {/* The rest of the catalog, newest first */}
      <div className="mt-10 mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{engagementConfig.home.heading}</h2>
          <p className="mt-1 text-sm text-muted-foreground">Newest first</p>
        </div>
        <Link to="/classes" className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
          All classes <ChevronRight className="size-4" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rest.map((c) => (
          <ClassCard key={c.id} fitnessClass={c} />
        ))}
      </div>
    </div>
  );
}
