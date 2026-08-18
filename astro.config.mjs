// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://davidbarnesdj-ops.github.io',
  base: '/kontent-king-site',
  vite: {
    plugins: [tailwindcss()],
  },
});
