import { expect, test } from '@playwright/test';
import { LOCALES } from '../../src/i18n/locale';

const PHONE = /\+?972|0?52[\s-]?676[\s-]?9977/;

for (const locale of LOCALES) {
  test(`/${locale}/ has link-preview meta`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(image).toMatch(new RegExp(`^https://.*/og/${locale}\\.png$`));
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', locale === 'en' ? 'en_US' : 'he_IL');
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  });
}

for (const path of ['/cv-print/', '/og-card/en/', '/og-card/he/']) {
  test(`${path} is not indexed`, async ({ page }) => {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });
}

test('/cv-print/ has the CV and no phone number', async ({ page }) => {
  expect((await page.goto('/cv-print/'))?.status()).toBe(200);
  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(PHONE);
  for (const s of ['Ohad Green', 'ohad.green@gmail.com', 'Novidea', 'Sep 2024', 'Dec 2026', 'Ben-Gurion']) expect(text).toContain(s);
});

test('/cv-print/ shows the architecture behind Sentimentor', async ({ page }) => {
  await page.goto('/cv-print/');
  const entry = page.locator('li', { hasText: 'YouTube Sentimentor' }).first();
  for (const label of ['Microservices:', 'Scalability:', 'Observability:', 'Trade-offs:']) await expect(entry).toContainText(label);
});

test('sitemap lists the real pages only', async ({ request }) => {
  const index = await (await request.get('/sitemap-index.xml')).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(maps.length).toBeGreaterThan(0);
  let all = '';
  for (const m of maps) all += await (await request.get(m)).text();
  for (const l of LOCALES) {
    expect(all).toContain(`/${l}/</loc>`);
    for (const s of ['sentimentor', 'spot-my-kid', 'x-caps']) expect(all).toContain(`/${l}/projects/${s}/</loc>`);
  }
  expect(all).not.toMatch(/cv-print|og-card/);
});

test('robots.txt points to the sitemap', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toMatch(/Sitemap: https:\/\/.+\/sitemap-index\.xml/);
});
