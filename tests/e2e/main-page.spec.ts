import { expect, test } from '@playwright/test';
import { t } from '../../src/i18n/ui';
import type { Locale } from '../../src/i18n/locale';

const PHONE = /\+?972|0?52[\s-]?676[\s-]?9977/;
const locales: Locale[] = ['en', 'he'];

for (const locale of locales) {
  test.describe(`/${locale}/`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${locale}/`);
    });

    test('contact links point to email, LinkedIn and GitHub', async ({ page }) => {
      const contact = page.locator('#contact');
      await expect(contact.locator('a[href="mailto:ohad.green@gmail.com"]')).toHaveCount(1);
      await expect(contact.locator('a[href="https://www.linkedin.com/in/ohad-green-4893a91/"]')).toHaveCount(1);
      await expect(contact.locator('a[href="https://github.com/ohadgreen"]')).toHaveCount(1);
    });

    test('shows no phone number', async ({ page }) => {
      expect(await page.content()).not.toMatch(PHONE);
    });

    test('shows the availability badge and CV download', async ({ page }) => {
      const text = { en: 'Open to full-time roles and freelance projects', he: 'פתוח למשרה מלאה ולפרויקטים כפרילנסר' }[locale];
      await expect(page.locator('.availability')).toHaveText(text);
      await expect(page.locator('a[href="/cv/Ohad-Green-CV.pdf"]')).toHaveCount(1);
    });

    test('has three project cards, X-Caps marked as a design concept in progress', async ({ page }) => {
      await expect(page.locator('[data-project]')).toHaveCount(3);
      const x = page.locator('[data-project="x-caps"]');
      await expect(x).toContainText(t(locale, 'xcaps.badge'));
      await expect(x).toContainText(t(locale, 'xcaps.concept'));
      await expect(x.locator(`a[href="/${locale}/projects/x-caps/"]`)).toHaveCount(1);
    });

    test('Sentimentor card has no sign-in note, and Backend names the cloud providers', async ({ page }) => {
      await expect(page.locator('[data-project="sentimentor"]')).not.toContainText(/Sign in with Google|להתחבר עם Google/);
      await expect(page.locator('#services .service').first()).toContainText('AWS');
    });

    test('Sentimentor card shows its architecture under the recording', async ({ page }) => {
      const card = page.locator('[data-project="sentimentor"]');
      const diagram = card.locator('.card-diagram svg');
      await expect(diagram).toHaveAttribute('role', 'img');
      for (const part of ['Handler', 'Worker', 'ActiveMQ', 'MongoDB', 'YouTube API', 'LLM']) await expect(diagram).toContainText(part);
      const video = (await card.locator('video').boundingBox())!;
      const box = (await card.locator('.card-diagram').boundingBox())!;
      expect(box.y).toBeGreaterThanOrEqual(video.y + video.height);
      // Together they fill the column beside the text.
      const text = (await card.locator('.project-body').boundingBox())!;
      expect(Math.abs(box.y + box.height - (text.y + text.height))).toBeLessThan(24);
    });

    test('the text is set in Google Sans', async ({ page }) => {
      const loaded = await page.evaluate(async () => {
        await document.fonts.ready;
        return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, ''));
      });
      expect(new Set(loaded)).toEqual(new Set(['Google Sans Variable']));
    });

    test('ends with the contact panel, without a footer note', async ({ page }) => {
      await expect(page.locator('body')).not.toContainText('Cloudflare');
      await expect(page.locator('.site-footer')).toHaveCount(0);
    });

    test('Novidea lists Apex and LWC, not Copilot or Cursor, in its stack', async ({ page }) => {
      const stack = page.locator('.timeline > li').first().locator('.tags li');
      await expect(stack).toHaveText(['Salesforce', 'Apex', 'LWC', 'Claude Code', 'MCP']);
    });

    test('experience dates are direction-isolated', async ({ page }) => {
      const dates = page.locator('.role-dates').first();
      expect(await dates.evaluate((el) => el.tagName)).toBe('BDI');
    });

    test('language switch goes to the counterpart page', async ({ page }) => {
      const other = locale === 'en' ? 'he' : 'en';
      await expect(page.locator('[data-lang-switch]')).toHaveAttribute('href', `/${other}/`);
    });

    test('every image has alt text and external links are safe', async ({ page }) => {
      expect(await page.locator('img:not([alt])').count()).toBe(0);
      const unsafe = await page
        .locator('a[target="_blank"]')
        .evaluateAll((as) => as.filter((a) => !(a.getAttribute('rel') ?? '').includes('noopener')).length);
      expect(unsafe).toBe(0);
    });
  });

  for (const [device, viewport] of Object.entries({ desktop: { width: 1280, height: 800 }, phone: { width: 360, height: 740 } })) {
    test.describe(`/${locale}/ menu bar on ${device}`, () => {
      test.use({ viewport });
      test('stays on top while scrolling and never covers a section title', async ({ page }) => {
        await page.goto(`/${locale}/`);
        const bar = page.locator('.site-header');
        const links = bar.locator('nav a');
        await expect(links).toHaveCount(4);
        for (const id of ['projects', 'services', 'experience', 'contact']) {
          await bar.locator(`nav a[href="#${id}"]`).click();
          const title = page.locator(`#${id} h2`).first();
          await expect(title).toBeInViewport();
          await expect
            .poll(async () => {
              const b = (await bar.boundingBox())!;
              const h = (await title.boundingBox())!;
              return b.y === 0 && h.y >= b.y + b.height;
            })
            .toBe(true);
          await expect(links.last()).toBeInViewport();
        }
      });
    });
  }

  for (const [width, photo] of [[1280, 207], [360, 150], [320, 150]]) {
    test.describe(`/${locale}/ at ${width}px`, () => {
      test.use({ viewport: { width, height: 800 } });
      test('project links are short and share one line', async ({ page }) => {
        await page.goto(`/${locale}/`);
        const [study, code, live, store] = { en: ['Case study', 'Source code', 'Live site', 'Chrome store'], he: ['מקרה בוחן', 'קוד מקור', 'האתר', 'חנות Chrome'] }[locale];
        for (const [project, names] of Object.entries({ sentimentor: [study, code, live], 'spot-my-kid': [study, code, store], 'x-caps': [study, code] })) {
          const links = page.locator(`[data-project="${project}"] .links a`);
          await expect(links).toHaveText(names);
          const tops = await links.evaluateAll((as) => as.map((a) => Math.round(a.getBoundingClientRect().top)));
          expect(new Set(tops).size, project).toBe(1);
        }
      });
      test('the profile photo is small and round', async ({ page }) => {
        await page.goto(`/${locale}/`);
        const box = (await page.locator('.hero-photo img').boundingBox())!;
        expect(Math.abs(box.width - photo)).toBeLessThanOrEqual(3);
        expect(Math.abs(box.width - box.height)).toBeLessThan(1);
        await expect(page.locator('.hero-photo img')).toHaveCSS('border-radius', '50%');
      });
    });
  }

  test.describe(`/${locale}/ on a 360px phone`, () => {
    test.use({ viewport: { width: 360, height: 740 } });
    test('has no horizontal scroll', async ({ page }) => {
      await page.goto(`/${locale}/`);
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBeLessThanOrEqual(360);
    });
  });
}

test('language switch remembers the choice', async ({ page }) => {
  await page.goto('/en/');
  await page.locator('[data-lang-switch]').click();
  await expect(page).toHaveURL(/\/he\/$/);
  expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('he');
});
