'use client';

import { useEffect, useState } from 'react';
import { User } from '@/lib/types';
import { getMe } from '@/lib/api';
import { useAuth } from '@/context/auth-context';
import { Flame } from 'lucide-react';

interface StreakCardProps {
  user: User | null;
}

export function StreakCard({ user }: StreakCardProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(user);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated || !!currentUser) return;
    getMe().then((u) => setCurrentUser(u)).catch(() => setCurrentUser(null));
  }, [isAuthenticated, currentUser]);

  const streak = currentUser?.current_streak ?? 0;

  return (
    <div className="bg-card border-border p-6 rounded-xl text-center">
      <Flame className="h-12 w-12 mx-auto mb-4 text-orange-500" />
      <div className="text-6xl font-bold tracking-tight">{streak}</div>
      <p className="text-zinc-600 mt-2">days in a row</p>
    </div>
  );
}