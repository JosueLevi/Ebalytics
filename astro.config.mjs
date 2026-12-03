import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia `site` cuando tengas el dominio definitivo (por ejemplo https://ebalytics.pe)
export default defineConfig({
  site: 'https://ebalytics.vercel.app',
  integrations: [sitemap()],
});
