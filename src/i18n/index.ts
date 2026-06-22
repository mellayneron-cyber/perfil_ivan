import { zh } from './zh';
import { en } from './en';
import { es } from './es';

export const dictionaries = { zh, en, es };
export type Locale = keyof typeof dictionaries;
export type Dictionary = typeof zh;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries.zh;
}

export const localeLabels = {
  zh: '中文',
  en: 'EN',
  es: 'ES'
};
