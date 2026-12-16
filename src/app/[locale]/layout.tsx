import {setRequestLocale} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {Providers} from '@/components/providers';
import {AuthProvider} from '@/context/auth-context';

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

  // Enable static rendering for the locale segment. Setting the request locale
  // here (before the client provider renders) lets `getRequestConfig` resolve
  // the locale from the request cache instead of reading request headers.
  setRequestLocale(locale);

  return (
    <Providers locale={locale}>
      <AuthProvider>{children}</AuthProvider>
    </Providers>
  );
}
