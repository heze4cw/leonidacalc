import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export const SITE_URL = 'https://leonidacalc.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
