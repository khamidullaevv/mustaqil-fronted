'use client';

import { useState } from 'react';
import { Menu, X, LogIn, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from './language-switcher';
import { useAuth } from '@/context/auth-context';

const navLinks = [
  { key: 'dashboard', href: '/' },
  { key: 'subjects', href: '/subjects' },
  { key: 'progress', href: '/progress' },
  { key: 'leaderboard', href: '/leaderboard' },
] as const;

interface NavTranslations {
  dashboard: string;
  subjects: string;
  progress: string;
  leaderboard: string;
  login: string;
  logout: string;
  register: string;
}

export default function Header({ nav }: { nav: NavTranslations }) {
  const { user, logout, isAuthenticated, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // While the auth state is hydrating, show a minimal header.
  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="flex h-12 items-center justify-between px-4">
          <span className="text-lg font-bold tracking-tight">Mustaqil</span>
          <div className="hidden md:flex items-center gap-8">
            <LanguageSwitcher />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="flex h-12 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight">Mustaqil</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {isAuthenticated ? (
            <>
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {nav[link.key]}
                </Link>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="h-8 px-3 text-sm"
              >
                {nav.logout}
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-sm"
                >
                  <LogIn className="mr-2 h-4 w-4" /> {nav.login}
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-sm"
                >
                  <UserPlus className="mr-2 h-4 w-4" /> {nav.register}
                </Button>
              </Link>
            </>
          )}
          <LanguageSwitcher />
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent hover:text-accent-foreground"
          aria-label="Open menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-b border-border bg-background">
          <div className="flex flex-col gap-2 px-4 py-4">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.key}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {nav[link.key]}
                  </Link>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="w-full text-sm"
                >
                  {nav.logout}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {nav.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {nav.register}
                </Link>
              </>
            )}
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}