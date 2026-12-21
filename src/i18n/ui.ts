import type { Locale } from './locale';

const en = {
  'nav.projects': 'Projects',
  'nav.services': 'Services',
  'nav.experience': 'Experience',
  'nav.contact': 'Contact',
  'lang.switch': 'עברית',
};

export type UiKey = keyof typeof en;

const he: Record<UiKey, string> = {
  'nav.projects': 'פרויקטים',
  'nav.services': 'שירותים',
  'nav.experience': 'ניסיון',
  'nav.contact': 'יצירת קשר',
  'lang.switch': 'English',
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, he };

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key];
}
