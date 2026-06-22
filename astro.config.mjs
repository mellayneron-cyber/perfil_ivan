import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://yifan-zhao.vercel.app',
  integrations: [
    tailwind()
  ],
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en', 'es'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
