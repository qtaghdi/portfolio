import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [mdx()],
  site: 'https://park-sangmin.vercel.app',
  redirects: {
    '/projects/intranet': '/projects/everyhive',
    '/en/projects/intranet': '/en/projects/everyhive',
  },
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "/src/styles/_tokens.scss" as *;`,
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },
  },
});
