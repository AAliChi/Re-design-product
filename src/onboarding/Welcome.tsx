/*
 * AS-IS SCREEN: Create an account (step 1 of Vertical 1)
 * ------------------------------------------------------------------
 * The first screen after downloading the app. Sign up with email,
 * Apple or Google. Nothing here mentions the price.
 */
import { Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { Logo } from '@/layout/Logo';
import { useAppState } from '@/state/AppState';
import { onboardingConfig } from './onboarding.config';

export function Welcome() {
  const navigate = useNavigate();
  const { updateSignUp } = useAppState();

  // Apple / Google sign-in is pretend: it skips the form and uses a placeholder name.
  const socialSignIn = () => {
    updateSignUp({ name: onboardingConfig.socialSignInName, email: '' });
    navigate('/welcome/plan');
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="py-3">
        <Logo />
      </div>

      <section className="relative mt-4 overflow-hidden rounded-2xl bg-foreground px-6 pt-10 pb-24 text-background">
        <div className="absolute -right-12 -bottom-16 size-56 rounded-full bg-energy/80" aria-hidden />
        <div className="absolute right-20 -bottom-6 size-24 rounded-full bg-calm/80" aria-hidden />
        <h1 className="relative max-w-xs text-4xl leading-tight font-semibold">Feel stronger, eat better, stay on track.</h1>
        <p className="relative mt-3 max-w-xs text-sm text-background/70">
          Classes, meal plans and coaching in one app.
        </p>
      </section>

      <div className="mt-auto space-y-3 pt-8">
        <Button size="lg" className="h-12 w-full rounded-full text-base" onClick={socialSignIn}>
          Continue with Apple
        </Button>
        <Button size="lg" variant="outline" className="h-12 w-full rounded-full text-base" onClick={socialSignIn}>
          Continue with Google
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 w-full rounded-full text-base">
          <Link to="/welcome/email">
            <Mail className="size-5" /> Sign up with email
          </Link>
        </Button>
        <p className="pt-2 text-center text-sm text-muted-foreground">
          Already a member?{' '}
          <Link to="/" className="font-medium text-foreground underline-offset-4 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
