import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import { experience } from '../../src/data/experience';
import { profile } from '../../src/data/profile';
import { services } from '../../src/data/services';
import { formatMonth, LOCALES } from '../../src/i18n/locale';

const SLUGS = ['sentimentor', 'spot-my-kid', 'x-caps'] as const;
const dir = join(process.cwd(), 'src/content/projects');
const front = (l: string, s: string) => matter(readFileSync(join(dir, l, `${s}.md`), 'utf8')).data;

describe('project content', () => {
  it('has every project in both languages', () => {
    for (const l of LOCALES) for (const s of SLUGS) expect(existsSync(join(dir, l, `${s}.md`)), `${l}/${s}`).toBe(true);
  });

  it('gives each card 3 or 4 key points', () => {
    for (const l of LOCALES)
      for (const s of SLUGS) {
        const n = front(l, s).points.length;
        expect(n >= 3 && n <= 4, `${l}/${s} has ${n} points`).toBe(true);
      }
  });

  it('marks X-Caps in progress with no live link', () => {
    for (const l of LOCALES) {
      const x = front(l, 'x-caps');
      expect(x.status).toBe('in-progress');
      expect(x.links?.live).toBeUndefined();
    }
  });

  it('keeps the same slug, order and status across languages', () => {
    for (const s of SLUGS) {
      const [a, b] = LOCALES.map((l) => front(l, s));
      expect([b.project, b.order, b.status]).toEqual([a.project, a.order, a.status]);
    }
  });
});

describe('profile and experience data', () => {
  it('lists Novidea first with Sep 2024 – Dec 2026', () => {
    expect(experience[0].company).toBe('Novidea');
    expect(experience[0].start).toBe('2024-09');
    expect(experience[0].end).toBe('2026-12');
  });

  it('uses the personal email', () => {
    expect(profile.email).toBe('ohad.green@gmail.com');
  });

  it('offers 3 or 4 services', () => {
    expect(services.length >= 3 && services.length <= 4).toBe(true);
  });

  it('formats months per locale', () => {
    expect(formatMonth('2024-09', 'en')).toBe('Sep 2024');
    expect(formatMonth('2024-09', 'he')).toMatch(/2024/);
  });
});
