import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ─────────────────────────────────────────────────────────────
//  INDIRIZZO DEL SITO
//  Il sito si trova su  https://giuliadesogus.github.io/
//  (repository chiamato "giuliadesogus.github.io", senza "/website").
//
//  Se in futuro userai un dominio tuo (per esempio giuliadesogus.it),
//  cambia soltanto la riga "site" qui sotto.
// ─────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://giuliadesogus.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
