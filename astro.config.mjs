// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Set ASTRO_BASE=/salon-demo when deploying under a sub-path (GitHub Pages).
  base: process.env.ASTRO_BASE ?? '/',
});
