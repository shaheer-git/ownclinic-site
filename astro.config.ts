import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { business, missingConfig } from './src/config/business';
import { seo } from './src/data/seo';

// Pages kept out of the sitemap: anything marked noindex in src/data/seo.ts, and the 404 page.
const excluded = new Set(Object.entries(seo).filter(([, p]) => p.noindex).map(([path]) => path));
const inSitemap = (page: string): boolean => {
  const path = new URL(page).pathname;
  return !excluded.has(path) && !path.startsWith('/404');
};

export default defineConfig({
  ...(business.domain && { site: business.domain }),
  trailingSlash: 'ignore',
  integrations: [
    ...(business.domain ? [sitemap({ filter: inSitemap })] : []),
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
