import { expect, test, type Page } from '@playwright/test';
import { LOCALES } from '../../src/i18n/locale';
import { t } from '../../src/i18n/ui';

// Astro renames built images, so "which language" is checked through the alt text, and
// "a different image per language" by comparing the English and Hebrew sources.
const srcs = (page: Page, sel: string) => page.locator(sel).evaluateAll((els) => els.map((e) => e.getAttribute('src')));

for (const locale of LOCALES) {
  test(`/${locale}/ X-Caps card shows two ${locale} concept screens`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    const imgs = page.locator('[data-project="x-caps"] figure.media img');
    await expect(imgs).toHaveCount(2);
    for (const img of await imgs.all()) expect(await img.getAttribute('alt')).toContain(t(locale, 'xcaps.concept'));
    await expect(page.locator('[data-project="x-caps"] figure.media figcaption')).toHaveText(t(locale, 'xcaps.concept'));
  });

  test(`/${locale}/projects/x-caps/ shows all five screens, each captioned as a concept`, async ({ page }) => {
    await page.goto(`/${locale}/projects/x-caps/`);
    const shots = page.locator('.gallery figure');
    await expect(shots).toHaveCount(5);
    for (const shot of await shots.all()) {
      expect(await shot.locator('img').getAttribute('alt')).toContain(t(locale, 'xcaps.concept'));
      await expect(shot.locator('figcaption')).toContainText(t(locale, 'xcaps.concept'));
    }
  });
}

test('English and Hebrew use different screen images', async ({ page }) => {
  await page.goto('/en/projects/x-caps/');
  const en = await srcs(page, '.gallery img');
  await page.goto('/he/projects/x-caps/');
  const he = await srcs(page, '.gallery img');
  expect(en).toHaveLength(5);
  for (let i = 0; i < 5; i++) expect(en[i]).not.toBe(he[i]);
});
