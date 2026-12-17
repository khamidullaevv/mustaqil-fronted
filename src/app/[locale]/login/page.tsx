import { getTranslations } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { LoginForm } from './login-form';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const auth = await getTranslations('auth');
  const common = await getTranslations('common');
  const v = await getTranslations('validation');
  const err = await getTranslations('auth_error');

  return (
    <LoginForm
      auth={{
        login: auth('login'),
        username: auth('username'),
        password: auth('password'),
        login_button: auth('login_button'),
        register_link: auth('register_link'),
      }}
      common={{ error: common('error') }}
      validation={{
        username_required: v('username_required'),
        password_required: v('password_required'),
      }}
      error={{ invalid_credentials: err('invalid_credentials') }}
      locale={locale}
    />
  );
}