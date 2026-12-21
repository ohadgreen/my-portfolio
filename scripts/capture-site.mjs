// Builds the site, then writes the CV PDF and the link-preview images from it.
// Re-run (`npm run capture`) whenever the profile or experience data changes.
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { launchChrome, withPreviewServer } from './lib/browser.mjs';

execSync('npx astro build', { stdio: 'inherit' });
mkdirSync('public/cv', { recursive: true });
mkdirSync('public/og', { recursive: true });

const browser = await launchChrome();
await withPreviewServer(async (base) => {
  const page = await browser.newPage();
  await page.goto(`${base}/cv-print/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: 'public/cv/Ohad-Green-CV.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('wrote public/cv/Ohad-Green-CV.pdf');

  await page.setViewportSize({ width: 1200, height: 630 });
  for (const lang of ['en', 'he']) {
    await page.goto(`${base}/og-card/${lang}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `public/og/${lang}.png` });
    console.log(`wrote public/og/${lang}.png`);
  }
});
await browser.close();
// The PDF and images live in public/, so build once more to ship them.
execSync('npx astro build', { stdio: 'inherit' });
