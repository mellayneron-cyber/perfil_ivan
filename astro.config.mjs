import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://mellayneron-cyber.github.io',
  base: '/perfil_ivan',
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
