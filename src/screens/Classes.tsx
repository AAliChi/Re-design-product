/*
 * AS-IS SCREEN: Classes tab
 * Browse by category. Newest first, and there's no way to filter by length,
 * so the few short classes are hard to find (Vertical 2).
 */
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageTitle } from '@/components/PageTitle';
import { ClassCard } from '@/components/ClassCard';
import { classCategories, classes, type ClassCategory } from '@/data/content';
import { engagementConfig, sortClasses } from '@/engagement/engagement.config';

export function Classes() {
  const [filter, setFilter] = useState<'All' | ClassCategory>('All');
  const inCategory = filter === 'All' ? classes : classes.filter((c) => c.category === filter);
  const shown = sortClasses(inCategory, engagementConfig.classesSort);

  return (
    <div>
      <PageTitle title="Classes" subtitle={`${classes.length} classes · new ones every week`} />

      <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)} className="mb-5">
        <div className="-mx-4 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
          <TabsList className="h-10 rounded-full p-1">
            {(['All', ...classCategories] as const).map((c) => (
              <TabsTrigger key={c} value={c} className="rounded-full px-4">
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((c) => (
          <ClassCard key={c.id} fitnessClass={c} />
        ))}
      </div>
    </div>
  );
}
