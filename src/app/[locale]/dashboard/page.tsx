import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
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

export default async function LocaleDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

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