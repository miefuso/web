import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'url';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://miefuso.co.jp',
  integrations: [sitemap()],
  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url))
      }
    }
  }
});
