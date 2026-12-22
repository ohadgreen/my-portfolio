import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { expect, test } from '@playwright/test';
import { t } from '../../src/i18n/ui';
import type { Locale } from '../../src/i18n/locale';

const SLUGS = ['sentimentor', 'spot-my-kid', 'x-caps'] as const;
const locales: Locale[] = ['en', 'he'];
const title = (l: Locale, s: string) =>
  matter(readFileSync(join(process.cwd(), 'src/content/projects', l, `${s}.md`), 'utf8')).data.title as string;

for (const locale of locales) {
  for (const slug of SLUGS) {
    const path = `/${locale}/projects/${slug}/`;
    test.describe(path, () => {
      test('renders in the right language and direction with the project title', async ({ page }) => {
        const res = await page.goto(path);
        expect(res?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('html')).toHaveAttribute('dir', locale === 'he' ? 'rtl' : 'ltr');
        await expect(page.locator('h1')).toHaveText(title(locale, slug));
      });

      test('links back to the projects section', async ({ page }) => {
        await page.goto(path);
        await expect(page.locator(`a[href="/${locale}/#projects"]`).first()).toBeVisible();
      });

      test('has a body of several sections', async ({ page }) => {
        await page.goto(path);
        expect(await page.locator('.prose h2').count()).toBeGreaterThanOrEqual(3);
      });

      if (slug !== 'spot-my-kid') {
        test('shows the architecture diagram', async ({ page }) => {
          await page.goto(path);
          await expect(page.locator('figure.diagram img')).toHaveCount(1);
          await expect(page.locator('figure.diagram img')).toHaveAttribute('alt', /.+/);
        });
      }

      test('language switch keeps the page', async ({ page }) => {
        await page.goto(path);
        const other = locale === 'en' ? 'he' : 'en';
        await expect(page.locator('[data-lang-switch]')).toHaveAttribute('href', `/${other}/projects/${slug}/`);
      });
    });

    test.describe(`${path} on a 360px phone`, () => {
      test.use({ viewport: { width: 360, height: 740 } });
      test('has no horizontal scroll', async ({ page }) => {
        await page.goto(path);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
      });

      test('back links are comfortable to tap', async ({ page }) => {
        await page.goto(path);
        const box = await page.locator('.back a').first().boundingBox();
        expect(box!.height).toBeGreaterThanOrEqual(24);
      });

      if (slug !== 'spot-my-kid') {
        test('the architecture diagram fits and its text is readable', async ({ page }) => {
          await page.goto(path);
          const img = page.locator('figure.diagram img');
          await img.scrollIntoViewIfNeeded();
          await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeTruthy();
          const m = await page.locator('figure.diagram').evaluate((fig) => {
            const i = fig.querySelector('img')!;
            return { hidden: fig.scrollWidth - fig.clientWidth, shown: i.getBoundingClientRect().width, src: i.currentSrc };
          });
          // The SVG's own width: naturalWidth is density-corrected inside <picture>.
          const svg = await (await page.request.get(m.src)).text();
          const natural = Number(svg.match(/^<svg[^>]*? width="(\d+)"/)![1]);
          const font = Number(svg.match(/mermaid-fontSize,(\d+)px/)![1]);
          expect(m.hidden).toBeLessThanOrEqual(0);
          expect((font * m.shown) / natural).toBeGreaterThanOrEqual(10);
        });
      }
    });
  }

  test(`/${locale}/projects/x-caps/ is captioned as a design concept`, async ({ page }) => {
    await page.goto(`/${locale}/projects/x-caps/`);
    await expect(page.getByText(t(locale, 'xcaps.concept')).first()).toBeVisible();
    await expect(page.getByText(t(locale, 'xcaps.badge'))).toBeVisible();
  });
}

test('an unknown page shows the 404 with links to both languages', async ({ page }) => {
  const res = await page.goto('/nope/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('a[href="/en/"]')).toHaveCount(1);
  await expect(page.locator('a[href="/he/"]')).toHaveCount(1);
});
