import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH let the same code run on a custom domain ("/")
// or on a sub-path such as GitHub Pages ("/RAI").
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  image: { layout: 'none' },
});
