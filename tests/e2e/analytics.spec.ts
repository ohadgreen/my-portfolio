import { expect, test } from '@playwright/test';
import { LOCALES } from '../../src/i18n/locale';

for (const locale of LOCALES) {
  test(`/${locale}/ is not recorded by Clarity away from the live address @local`, async ({ page }) => {
    const hits: string[] = [];
    page.on('request', (r) => {
      if (new URL(r.url()).hostname.endsWith('clarity.ms')) hits.push(r.url());
    });
    await page.goto(`/${locale}/`, { waitUntil: 'load' });
    expect(hits).toEqual([]);
  });
}
