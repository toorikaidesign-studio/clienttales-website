// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://clienttales.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/\/(admin|privacy|terms|refunds)\/|\.(txt|xml)$/.test(page),
      lastmod: new Date(),        // date of each build
      changefreq: 'weekly',
    }),
  ],
});
