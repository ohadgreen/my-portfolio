import { chromium } from '@playwright/test';
import { preview } from 'astro';

/** Launch the installed Chrome (no Playwright browser download needed). */
export function launchChrome() {
  return chromium.launch({ channel: 'chrome' });
}

/** Serve the built site (dist/) on port 4322 for the duration of `fn`. */
export async function withPreviewServer(fn) {
  const server = await preview({ root: process.cwd(), server: { port: 4322 }, logLevel: 'warn' });
  try {
    return await fn('http://localhost:4322');
  } finally {
    await server.stop();
  }
}
