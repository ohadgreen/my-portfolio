// Exports the X-Caps concept screens to src/assets/x-caps/<lang>/<nn>-<name>.png at 2x.
// Usage: npm run mockups [-- --screens 1,4]
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { launchChrome } from './lib/browser.mjs';

export const SCREENS = { 1: '01-nearby', 2: '02-book', 3: '03-ready', 4: '04-preview', 5: '05-unlocked' };
const i = process.argv.indexOf('--screens');
const wanted = i > 0 ? process.argv[i + 1].split(',').map(Number) : Object.keys(SCREENS).map(Number);
const page0 = pathToFileURL(resolve('mockups/x-caps/index.html')).href;

const browser = await launchChrome();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
for (const lang of ['en', 'he']) {
  mkdirSync(`src/assets/x-caps/${lang}`, { recursive: true });
  for (const n of wanted) {
    await page.goto(`${page0}?lang=${lang}&screen=${n}`);
    await page.waitForSelector('body[data-ready="true"]');
    await page.evaluate(() => document.fonts.ready);
    const out = `src/assets/x-caps/${lang}/${SCREENS[n]}.png`;
    await page.locator('.phone').screenshot({ path: out });
    console.log(`wrote ${out}`);
  }
}
await browser.close();
