export const LOCALES = ['en', 'he'] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized<T = string> = Record<Locale, T>;

/** localStorage key holding the visitor's explicit language choice. */
export const STORAGE_KEY = 'lang';

export function isLocale(s: string): s is Locale {
  return (LOCALES as readonly string[]).includes(s);
}

export function dirOf(l: Locale): 'ltr' | 'rtl' {
  return l === 'he' ? 'rtl' : 'ltr';
}

export function otherLocale(l: Locale): Locale {
  return l === 'en' ? 'he' : 'en';
}

/** Swap the first path segment (the locale) for `target`. */
export function switchLangPath(pathname: string, target: Locale): string {
  const parts = pathname.split('/');
  // parts[0] is '' because pathname starts with '/'
  if (parts.length > 1 && isLocale(parts[1])) {
    parts[1] = target;
    return parts.join('/');
  }
  return `/${target}/`;
}

function fromLanguageTag(tag: string): Locale | null {
  const primary = tag.toLowerCase().split('-')[0];
  if (primary === 'he' || primary === 'iw') return 'he';
  if (primary === 'en') return 'en';
  return null;
}

/** The locale for a visitor landing on `/`: stored choice, then browser languages, then English. */
export function pickLocale(stored: string | null, navigatorLanguages: readonly string[]): Locale {
  if (stored && isLocale(stored)) return stored;
  for (const tag of navigatorLanguages) {
    const l = fromLanguageTag(tag);
    if (l) return l;
  }
  return 'en';
}

/** 'YYYY-MM' → 'Sep 2024' (en) or the Hebrew short month form (he). */
export function formatMonth(ym: string, locale: Locale): string {
  const [y, m] = ym.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, 1));
  return new Intl.DateTimeFormat(locale === 'he' ? 'he-IL' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
