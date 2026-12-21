// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://ohad-portfolio.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'he'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
