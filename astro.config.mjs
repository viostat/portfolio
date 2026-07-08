import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Update `site` to your own domain before deploying.
export default defineConfig({
  site: 'https://aidanerguner.com',
  integrations: [tailwind()],
});
