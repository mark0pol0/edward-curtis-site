// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://edwardcurtisprints.com',
  build: {
    assets: 'assets',
  },
  vite: {
    css: {
      devSourcemap: true,
    },
  },
});
