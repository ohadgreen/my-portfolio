import { expect, test } from '@playwright/test';

const pages = [
  { path: '/en/', lang: 'en', dir: 'ltr', other: '/he/' },
  { path: '/he/', lang: 'he', dir: 'rtl', other: '/en/' },
];

for (const p of pages) {
  test(`${p.path} declares lang=${p.lang} dir=${p.dir}`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator('html')).toHaveAttribute('lang', p.lang);
    await expect(page.locator('html')).toHaveAttribute('dir', p.dir);
  });

  test(`${p.path} has absolute hreflang alternates`, async ({ page }) => {
    await page.goto(p.path);
    const href = async (hl: string) =>
      page.locator(`link[rel="alternate"][hreflang="${hl}"]`).getAttribute('href');
    const enHref = await href('en');
    const heHref = await href('he');
    const xHref = await href('x-default');
    for (const h of [enHref, heHref, xHref]) expect(h).toMatch(/^https:\/\//);
    expect(new URL(enHref!).pathname).toBe('/en/');
    expect(new URL(heHref!).pathname).toBe('/he/');
    expect(new URL(xHref!).pathname).toBe('/en/');
  });
}

test.describe('root redirect, Hebrew browser', () => {
  test.use({ locale: 'he-IL' });
  test('goes to /he/', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/he\/$/);
  });
});

test.describe('root redirect, English browser', () => {
  test.use({ locale: 'en-US' });
  test('goes to /en/', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
  });
});

test.describe('root redirect without JavaScript', () => {
  test.use({ javaScriptEnabled: false, locale: 'he-IL' });
  test('falls back to /en/', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
  });
});

test('a stored Hebrew preference does not override an explicit /en/ link', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lang', 'he'));
  await page.goto('/en/');
  await page.waitForTimeout(300);
  await expect(page).toHaveURL(/\/en\/$/);
});

test('a stored Hebrew preference is used at the root', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lang', 'he'));
  await page.goto('/');
  await expect(page).toHaveURL(/\/he\/$/);
});
