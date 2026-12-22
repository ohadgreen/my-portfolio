// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://my-portfolio.ohad-green.workers.dev',
  output: 'static',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', he: 'he' } },
      // Print and image-source pages are build helpers, not pages to find.
      filter: (page) => !/\/(cv-print|og-card)\//.test(page),
    }),
  ],
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'he'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
