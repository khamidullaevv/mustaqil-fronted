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
import { useAuth } from '@/context/auth-context';

interface LoginFormProps {
  auth: {
    login: string;
    username: string;
    password: string;
    login_button: string;
    register_link: string;
  };
  common: {
    error: string;
  };
  validation: {
    username_required: string;
    password_required: string;
  };
  error: {
    invalid_credentials: string;
  };
  locale: string;
}

export function LoginForm({
  auth,
  common,
  validation,
  error,
  locale,
}: LoginFormProps) {
  const [username, setUsername] = useState('');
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
    if (!password) {
      setPasswordError(validation.password_required);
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
      await authLogin({ username, password });
      if (typeof window !== 'undefined') {
        window.location.href = `/${locale}/dashboard`;
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : error.invalid_credentials;
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{auth.login}</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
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
              {isLoading ? `${auth.login_button}...` : auth.login_button}
            </Button>
          </form>
          <p className="text-xs text-center text-muted-foreground mt-4">
            {auth.register_link}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}