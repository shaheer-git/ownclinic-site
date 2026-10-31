import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { business, missingConfig } from './src/config/business';

export default defineConfig({
  ...(business.domain && { site: business.domain }),
  trailingSlash: 'ignore',
  integrations: [
    ...(business.domain ? [sitemap({ filter: (page) => !page.includes('/thank-you') })] : []),
    {
      name: 'config-check',
      hooks: {
        'astro:build:done': ({ logger }) => {
          const missing = missingConfig();
          if (missing.length) logger.warn(`src/config/business.ts is missing, so these stay hidden: ${missing.join(', ')}`);
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
