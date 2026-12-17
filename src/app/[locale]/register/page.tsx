import { getTranslations } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { RegisterForm } from './register-form';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RegisterPage({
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

  return (
    <RegisterForm
      auth={{
        register: auth('register'),
        username: auth('username'),
        email: auth('email'),
        password: auth('password'),
        register_button: auth('register_button'),
        login_link: auth('login_link'),
      }}
      common={{ error: common('error') }}
      validation={{
        username_required: v('username_required'),
        password_min: v('password_min'),
      }}
      locale={locale}
    />
  );
}