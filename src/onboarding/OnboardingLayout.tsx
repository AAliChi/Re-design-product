/*
 * The frame around the sign-up screens.
 * No tabs or sidebar: the new user isn't a member yet.
 * Phone: full screen. Desktop: a centred column.
 */
import { Outlet } from 'react-router';

export function OnboardingLayout() {
  return (
    <div className="min-h-dvh md:flex md:items-start md:justify-center md:py-12">
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] md:min-h-0 md:rounded-2xl md:bg-card md:px-8 md:py-8 md:shadow-sm">
        <Outlet />
      </main>
    </div>
  );
}
