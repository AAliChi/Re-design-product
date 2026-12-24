/*
 * AS-IS SCREEN: Class player (Vertical 2)
 * ------------------------------------------------------------------
 * A pretend video. Time runs fast (1 second = 1 minute) so you can try
 * finishing a class. You can also tap "End class".
 *
 * Problems from support tickets you can see here:
 *   • the text on the player is small
 *   • some older classes have no captions (hasCaptions in data/content.ts)
 */
import { useEffect, useState } from 'react';
import { Captions, ChevronLeft, Clock, Pause, Play } from 'lucide-react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { categoryIcon } from '@/components/ClassCard';
import { findClass, toneClasses } from '@/data/content';
import { useAppState } from '@/state/AppState';
import { cn } from '@/lib/utils';

/** How many class-minutes pass per real second. */
const SPEED_MINUTES_PER_SECOND = 1;

export function ClassPlayer() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const { completeClass } = useAppState();
  const c = findClass(classId);

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0); // minutes

  const finish = () => {
    if (!c) return;
    completeClass(Math.max(1, Math.round(elapsed)));
    navigate(`/classes/${c.id}/done`);
  };

  useEffect(() => {
    if (!playing || !c) return;
    const t = setInterval(() => setElapsed((e) => Math.min(c.minutes, e + SPEED_MINUTES_PER_SECOND)), 1000);
    return () => clearInterval(t);
  }, [playing, c]);

  useEffect(() => {
    if (c && elapsed >= c.minutes) finish();
  }, [elapsed]);

  if (!c) return <Navigate to="/classes" replace />;

  const Icon = categoryIcon[c.category];
  const tone = toneClasses[c.tone];

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-4 flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full" aria-label="Back" onClick={() => navigate(-1)}>
          <ChevronLeft className="size-5" />
        </Button>
        <span className="truncate text-sm font-semibold">{c.title}</span>
      </header>

      {/* The "video" */}
      <section className="relative overflow-hidden rounded-2xl bg-foreground text-background">
        <div className={cn('flex aspect-video items-center justify-center', tone.solid)}>
          <Icon className="size-20 text-white/70" strokeWidth={1.25} />
        </div>

        {!started ? (
          <button
            onClick={() => {
              setStarted(true);
              setPlaying(true);
            }}
            className="absolute inset-0 flex items-center justify-center bg-black/30"
            aria-label="Play"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-background text-foreground">
              <Play className="size-7 translate-x-0.5 fill-current" />
            </span>
          </button>
        ) : (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pt-8 pb-2">
            {/* Deliberately tiny text, as reported in support tickets */}
            <p className="mb-1 text-[9px] text-white/80">
              {c.coach} · {c.category} · {c.level}
            </p>
            <Progress value={(elapsed / c.minutes) * 100} className="h-1 bg-white/25 [&>div]:bg-white" />
            <div className="mt-1 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying((p) => !p)} className="p-1.5">
                  {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
                </button>
                <span className="text-[9px] text-white/80 tabular-nums">
                  {Math.floor(elapsed)}:00 / {c.minutes}:00
                </span>
              </div>
              <button
                aria-label="Captions"
                className="p-1.5"
                onClick={() => toast(c.hasCaptions ? 'Captions on' : 'Captions aren’t available for this class')}
              >
                <Captions className="size-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{c.title}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="size-4" /> {c.minutes} min · {c.level} · with {c.coach}
          </p>
        </div>
        {started && (
          <Button variant="outline" className="rounded-full" onClick={finish}>
            End class
          </Button>
        )}
      </div>
    </div>
  );
}
