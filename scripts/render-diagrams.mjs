// Renders every src/diagrams/*.mmd to src/assets/diagrams/*.svg with Mermaid in headless Chrome.
// <name>.phone.mmd is the narrow, vertical drawing of <name>.mmd that phones get.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { launchChrome } from './lib/browser.mjs';

const srcDir = 'src/diagrams';

// An SVG shown through <img> cannot use the page's fonts, so each drawing carries its own copy.
const font = readFileSync('node_modules/@fontsource-variable/google-sans/files/google-sans-latin-wght-normal.woff2').toString('base64');
const fontFace = `@font-face{font-family:'Google Sans Variable';font-weight:400 700;src:url(data:font/woff2;base64,${font}) format('woff2')}`;

/**
 * Astro needs width/height on an imported SVG, and its size probe cannot read Mermaid's very long
 * root tag. Set explicit dimensions and move the root's inline style (CSS variables the diagram's
 * own <style> relies on) into a style rule.
 */
function withSize(svg, id) {
  const vb = svg.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/);
  if (!vb) throw new Error('rendered SVG has no viewBox');
  const [w, h] = [Math.ceil(Number(vb[1])), Math.ceil(Number(vb[2]))];
  const rootStyle = svg.match(/^<svg[^>]*? style="([^"]*)"/)?.[1] ?? '';
  return svg
    .replace(/^(<svg[^>]*?) style="[^"]*"/, '$1')
    .replace(/^(<svg[^>]*?) width="100%"/, '$1')
    .replace(/^<svg /, `<svg width="${w}" height="${h}" `)
    .replace(/^(<svg[^>]*>)/, `$1<style>${fontFace}#d-${id}{${rootStyle}}</style>`);
}
/** Larger text and tighter spacing, so the drawing is readable at phone width. */
const PHONE_LAYOUT = '%%{init: {"themeVariables": {"fontSize": "19px"}, "flowchart": {"nodeSpacing": 18, "rankSpacing": 34, "padding": 8}}}%%\n';
const outDir = 'src/assets/diagrams';
const browser = await launchChrome();
const page = await browser.newPage();
await page.setContent('<!doctype html><html><body></body></html>');
await page.addStyleTag({ content: fontFace });
await page.evaluate(() => Promise.all([400, 700].map((w) => document.fonts.load(`${w} 16px 'Google Sans Variable'`))));
await page.addScriptTag({ path: 'node_modules/mermaid/dist/mermaid.min.js' });
await page.evaluate(() =>
  window.mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    fontFamily: 'Google Sans Variable, Arial, sans-serif',
    themeVariables: {
      primaryColor: '#e9f2fa',
      primaryBorderColor: '#1f7fc4',
      primaryTextColor: '#15181d',
      lineColor: '#545a66',
      clusterBkg: '#f6f8fa',
      clusterBorder: '#dfe3e8',
      fontSize: '15px',
    },
    flowchart: { htmlLabels: false, curve: 'basis' },
  }),
);
for (const file of readdirSync(srcDir).filter((f) => f.endsWith('.mmd'))) {
  const code = readFileSync(join(srcDir, file), 'utf8');
  const name = basename(file, '.mmd');
  const id = name.replace('.', '-');
  const phone = name.endsWith('.phone');
  const svg = await page.evaluate(async ([i, c]) => (await window.mermaid.render(`d-${i}`, c)).svg, [id, phone ? PHONE_LAYOUT + code : code]);
  writeFileSync(join(outDir, `${name}.svg`), withSize(svg, id));
  console.log(`wrote ${outDir}/${name}.svg`);
}
await browser.close();
