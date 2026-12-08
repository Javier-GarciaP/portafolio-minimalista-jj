// @ts-check
import { defineConfig } from 'astro/config';

const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://portafolio-minimalista-jj.vercel.app');

// https://astro.build/config
export default defineConfig({
  site,
});
