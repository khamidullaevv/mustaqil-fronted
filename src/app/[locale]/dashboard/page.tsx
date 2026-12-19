'use client';
import { use } from 'react';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { PrivateRoute } from '@/components/private-route';
import { StreakCard } from '@/components/streak-card';
import { TodayTaskCard } from '@/components/today-task-card';
import { ProgressCard } from '@/components/progress-card';
import { useAuth } from '@/context/auth-context';
import type { User } from '@/lib/types';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function LocaleDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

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