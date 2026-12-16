import {getRequestConfig} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from './routing';
import uzMessages from '../messages/uz.json';
import ruMessages from '../messages/ru.json';
import enMessages from '../messages/en.json';

const messages = {
  uz: uzMessages,
  ru: ruMessages,
  en: enMessages,
} as const;

export default getRequestConfig(async ({locale, requestLocale}) => {
  const resolved = locale ?? (await requestLocale) ?? routing.defaultLocale;
  const resolvedLocale = resolved as (typeof routing.locales)[number];

  if (!routing.locales.includes(resolvedLocale)) {
    notFound();
  }

  return {
    locale: resolvedLocale,
    messages: messages[resolvedLocale],
  };
});
