import { use } from 'react';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import DashboardClient from './DashboardClient';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function LocaleDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = use(params);

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return <DashboardClient locale={locale} />;
}