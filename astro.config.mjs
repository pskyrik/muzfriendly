// @ts-check
import { defineConfig } from 'astro/config';

// Web běží na GitHub Pages pod https://pskyrik.github.io/muzfriendly/.
// Při přechodu na vlastní doménu změň `site` a nastav `base` na '/'.
export default defineConfig({
  site: 'https://pskyrik.github.io',
  base: '/muzfriendly',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Sekce 03 se původně jmenovala Výzkumný atlas (/vyzkum/).
  redirects: { '/vyzkum': '/muzfriendly/hlasy-muzu/' },
});
