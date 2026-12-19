'use client';

import { use } from 'react';
import { useAuth } from '@/context/auth-context';
import { PrivateRoute } from '@/components/private-route';
import { StreakCard } from '@/components/streak-card';
import { TodayTaskCard } from '@/components/today-task-card';
import { ProgressCard } from '@/components/progress-card';
import type { User } from '@/lib/types';

export default function DashboardClient({
  locale,
}: {
  locale: string;
}) {
  const { user } = useAuth();

  return (
    <PrivateRoute locale={locale}>
      <div className="grid gap-6 md:gap-8 py-8 max-w-6xl mx-auto">
        <StreakCard user={user as User | null} />

        <TodayTaskCard />

        <ProgressCard />
      </div>
    </PrivateRoute>
  );
}