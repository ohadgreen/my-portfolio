import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const NAMES = ['01-nearby', '02-book', '03-ready', '04-preview', '05-unlocked'];
const file = (lang: string, n: string) => `src/assets/x-caps/${lang}/${n}.png`;
const size = (path: string) => {
  const b = readFileSync(path);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

describe('X-Caps concept screens', () => {
  it('exist for every screen in both languages at 780×1688', () => {
    for (const lang of ['en', 'he'])
      for (const n of NAMES) {
        expect(existsSync(file(lang, n)), file(lang, n)).toBe(true);
        expect(size(file(lang, n)), file(lang, n)).toEqual([780, 1688]);
      }
  });

  it('differ between English and Hebrew', () => {
    for (const n of NAMES) expect(readFileSync(file('en', n)).equals(readFileSync(file('he', n))), n).toBe(false);
  });
});
