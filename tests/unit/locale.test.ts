import { describe, expect, it } from 'vitest';
import { dirOf, isLocale, otherLocale, pickLocale, switchLangPath } from '../../src/i18n/locale';
import { t, ui } from '../../src/i18n/ui';

describe('switchLangPath', () => {
  it('swaps the locale of the home page', () => {
    expect(switchLangPath('/en/', 'he')).toBe('/he/');
  });
  it('keeps the rest of the path', () => {
    expect(switchLangPath('/he/projects/x-caps/', 'en')).toBe('/en/projects/x-caps/');
  });
});

describe('pickLocale', () => {
  it('prefers the stored choice', () => {
    expect(pickLocale('he', ['en-US'])).toBe('he');
  });
  it('uses the browser language when nothing is stored', () => {
    expect(pickLocale(null, ['he-IL', 'en'])).toBe('he');
  });
  it('treats the legacy iw code as Hebrew', () => {
    expect(pickLocale(null, ['iw'])).toBe('he');
  });
  it('falls back to English for an invalid stored value and no match', () => {
    expect(pickLocale('fr', ['de-DE'])).toBe('en');
  });
});

describe('locale basics', () => {
  it('maps Hebrew to rtl and English to ltr', () => {
    expect(dirOf('he')).toBe('rtl');
    expect(dirOf('en')).toBe('ltr');
  });
  it('knows the two locales', () => {
    expect(isLocale('he')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(otherLocale('en')).toBe('he');
  });
});

describe('ui strings', () => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(ui.he).sort()).toEqual(Object.keys(ui.en).sort());
  });
  it('translates a key', () => {
    expect(t('en', 'lang.switch')).toBe('עברית');
    expect(t('he', 'lang.switch')).toBe('English');
  });
});
