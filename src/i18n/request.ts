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
  const resolvedLocale = locale ?? await requestLocale;

  if (!routing.locales.includes(resolvedLocale)) {
    notFound();
  }

  return {
    locale: resolvedLocale,
    messages: messages[resolvedLocale],
  };
});
