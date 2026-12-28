import { defineConfig } from 'astro/config';

// Locally the base is "/". GitHub Actions provides the exact repository path.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
