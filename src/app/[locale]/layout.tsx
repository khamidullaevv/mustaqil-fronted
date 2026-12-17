import { Suspense } from 'react';
import {setRequestLocale} from 'next-intl/server';
import {getTranslations} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {Providers} from '@/components/providers';
import {AuthProvider} from '@/context/auth-context';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';

import uzMessages from '@/messages/uz.json';
import ruMessages from '@/messages/ru.json';
import enMessages from '@/messages/en.json';

const messages = {
  uz: uzMessages,
  ru: ruMessages,
  en: enMessages,
} as const;

type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations('nav');

  setRequestLocale(locale);

  const nav = {
    dashboard: t('dashboard'),
    subjects: t('subjects'),
    progress: t('progress'),
    leaderboard: t('leaderboard'),
    login: t('login'),
    logout: t('logout'),
    register: t('register'),
  };

  return (
    <Providers locale={locale} messages={messages[locale]}>
      <Toaster />
      <Suspense fallback={null}>
        <AuthProvider>
          <div className="flex flex-col min-h-screen bg-background">
            <Header nav={nav} />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </Suspense>
    </Providers>
  );
}
