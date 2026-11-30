// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Served by GitHub Pages at https://rolands-prohorovs.github.io/CV/
  site: 'https://rolands-prohorovs.github.io',
  base: '/CV',
  vite: {
    plugins: [tailwindcss()]
  }
});
