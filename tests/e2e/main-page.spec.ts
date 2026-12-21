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
      await expect(page.getByText(t(locale, 'availability.from-jan-2027'))).toBeVisible();
      await expect(page.locator('a[href="/cv/Ohad-Green-CV.pdf"]')).toHaveCount(1);
    });

    test('has three project cards, X-Caps marked as a design concept in progress', async ({ page }) => {
      await expect(page.locator('[data-project]')).toHaveCount(3);
      const x = page.locator('[data-project="x-caps"]');
      await expect(x).toContainText(t(locale, 'xcaps.badge'));
      await expect(x).toContainText(t(locale, 'xcaps.concept'));
      await expect(x.locator(`a[href="/${locale}/projects/x-caps/"]`)).toHaveCount(1);
    });

    test('Sentimentor card warns about the Google sign-in', async ({ page }) => {
      await expect(page.locator('[data-project="sentimentor"]')).toContainText(t(locale, 'project.signInNote'));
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
