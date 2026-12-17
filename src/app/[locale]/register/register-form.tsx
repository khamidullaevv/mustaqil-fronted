'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { register } from '@/lib/api';
import { useAuth } from '@/context/auth-context';

interface RegisterFormProps {
  auth: {
    register: string;
    username: string;
    email: string;
    password: string;
    register_button: string;
    login_link: string;
  };
  common: {
    error: string;
  };
  validation: {
    username_required: string;
    password_min: string;
  };
  locale: string;
}

export function RegisterForm({
  auth,
  common,
  validation,
  locale,
}: RegisterFormProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { login: authLogin } = useAuth();

  const validate = (): boolean => {
    let valid = true;
    if (!username.trim()) {
      setUsernameError(validation.username_required);
      valid = false;
    } else {
      setUsernameError(null);
    }
    if (!password || password.length < 8) {
      setPasswordError(validation.password_min);
      valid = false;
    } else {
      setPasswordError(null);
    }
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      await register({
        username,
        email: email || undefined,
        password,
      });
      await authLogin({ username, password });
      if (typeof window !== 'undefined') {
        window.location.href = `/${locale}/dashboard`;
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : common.error;
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{auth.register}</CardTitle>
          <CardDescription>Create your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">{auth.username}</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                disabled={isLoading}
                aria-invalid={!!usernameError}
              />
              {usernameError && (
                <p className="text-xs text-destructive">{usernameError}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{auth.email}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email (optional)"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{auth.password}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                disabled={isLoading}
                aria-invalid={!!passwordError}
              />
              {passwordError && (
                <p className="text-xs text-destructive">{passwordError}</p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? `${auth.register_button}...` : auth.register_button}
            </Button>
          </form>
          <p className="text-xs text-center text-muted-foreground mt-4">
            {auth.login_link}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}