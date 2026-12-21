import { defineConfig } from '@playwright/test';

const externalBase = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: externalBase ?? 'http://localhost:4321',
    channel: 'chrome',
  },
  webServer: externalBase
    ? undefined
    : {
        command: 'npm run build && npm run preview -- --port 4321',
        port: 4321,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
      },
});
