import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

import cloudflare from "@astrojs/cloudflare";

// Update `site` to your own domain before deploying.
export default defineConfig({
  site: 'https://aidanerguner.com',
  integrations: [tailwind()],
  output: "hybrid",
  adapter: cloudflare()
});