'use client';

import {Link, usePathname} from '@/i18n/navigation';

type Locale = (typeof locales)[number];

const locales = ['uz', 'ru', 'en'] as const;

const labels: Record<Locale, string> = {
  uz: "O'zbekcha",
  ru: 'Русский',
  en: 'English',
};

export default function LanguageSwitcher() {
  const pathname = usePathname();
  return (
    <div className="flex gap-2">
      {locales.map((locale) => (
        <Link
          key={locale}
          locale={locale}
          href={pathname}
          className="text-xs px-2.5 py-1.5 border border-zinc-300 rounded-md hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors"
        >
          {labels[locale]}
        </Link>
      ))}
    </div>
  );
}
