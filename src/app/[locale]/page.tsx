import {setRequestLocale} from 'next-intl/server';
import {getTranslations} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from '@/i18n/routing';
import {notFound} from 'next/navigation';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import LanguageSwitcher from '@/components/language-switcher';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

// Opt out of instant shell navigation since this page reads `params` to set the
// request locale. Keeps navigations between locales reliable.
export const instant = false;

export default async function LocalePage({
  params,
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering for this page
  setRequestLocale(locale);

  const t = await getTranslations('nav');
  const common = await getTranslations('common');

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">{t('dashboard')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center">
          <p className="text-center text-zinc-600 text-sm">
            {common('loading')}
          </p>
          <Button>{t('login')}</Button>
          <LanguageSwitcher />
        </CardContent>
      </Card>
    </div>
  );
}
