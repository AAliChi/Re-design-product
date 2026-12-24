/*
 * AS-IS SCREEN: Sign up with email (step 1 of Vertical 1)
 * Nothing is sent or saved anywhere. It's a prototype.
 */
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FlowHeader } from '@/components/FlowHeader';
import { useAppState } from '@/state/AppState';

export function SignUpEmail() {
  const navigate = useNavigate();
  const { signUp, updateSignUp } = useAppState();
  const [name, setName] = useState(signUp.name);
  const [email, setEmail] = useState(signUp.email);
  const [password, setPassword] = useState('');

  const canContinue = name.trim() !== '' && email.includes('@') && password.length >= 6;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!canContinue) return;
    updateSignUp({ name: name.trim(), email: email.trim() });
    navigate('/welcome/plan');
  };

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col">
      <FlowHeader title="Create your account" backTo="/welcome" />

      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name">First name</Label>
          <Input id="name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} className="h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12"
          />
          <p className="text-xs text-muted-foreground">At least 6 characters</p>
        </div>
      </div>

      <Button type="submit" size="lg" disabled={!canContinue} className="mt-auto h-12 w-full rounded-full text-base md:mt-10">
        Continue
      </Button>
    </form>
  );
}
