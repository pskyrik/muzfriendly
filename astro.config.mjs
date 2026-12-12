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
  // Akademie byla přejmenována na Imaginaci (/imaginace/), workshopy mají veřejné adresy podle slovesa.
  redirects: {
    '/vyzkum': '/muzfriendly/hlasy-muzu/',
    '/akademie': '/muzfriendly/imaginace/',
    '/akademie/mf01': '/muzfriendly/imaginace/porozumet/',
    '/akademie/mf02': '/muzfriendly/imaginace/navrhovat/',
    '/akademie/mf03': '/muzfriendly/imaginace/oslovovat/',
    '/akademie/mf04': '/muzfriendly/imaginace/overovat/',
  },
});
