// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const ROOT = fileURLToPath(new URL('.', import.meta.url));

const BASE = '/muzfriendly';
const PUBLIC_STATUSES = ['published', 'placeholder'];
const DEV = process.argv.includes('dev');

/**
 * Přečte jednoduché pole z YAML frontmatteru (`urlSlug: …`, `status: …`).
 * @param {string} text
 * @param {string} name
 */
const field = (text, name) => text.match(new RegExp(`^${name}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm'))?.[1];

/**
 * Staré adresy nástrojů a možných budoucností s interním ID (/nastrojovna/mf01-1/)
 * přesměrují na české adresy (/nastrojovna/mapa-predpokladu-a-evidence/).
 * V produkci jen pro obsah, který se na veřejném webu skutečně vygeneruje.
 * @param {string} folder
 * @param {string} prefix
 */
function idRedirects(folder, prefix) {
  /** @type {Record<string, string>} */
  const out = {};
  for (const f of readdirSync(join(ROOT, `content/${folder}`)).filter((n) => n.endsWith('.md') && !n.startsWith('_'))) {
    const text = readFileSync(join(ROOT, `content/${folder}/${f}`), 'utf8');
    const id = f.replace(/\.md$/, '');
    const slug = field(text, 'urlSlug');
    const status = field(text, 'status') ?? 'placeholder';
    if (!slug || slug === id) continue;
    if (!DEV && !PUBLIC_STATUSES.includes(status)) continue;
    out[`${prefix}/${id}`] = `${BASE}${prefix}/${slug}/`;
  }
  return out;
}

/**
 * Stará adresa podle kódu z předávacího balíčku (např. /porozumet/glosar/g01) → čitelný slug.
 * @param {string} folder
 * @param {string} prefix
 */
function codeRedirects(folder, prefix) {
  /** @type {Record<string, string>} */
  const out = {};
  for (const f of readdirSync(join(ROOT, `content/${folder}`)).filter((n) => n.endsWith('.md') && !n.startsWith('_'))) {
    const text = readFileSync(join(ROOT, `content/${folder}/${f}`), 'utf8');
    const code = field(text, 'code');
    const status = field(text, 'status') ?? 'placeholder';
    if (!code) continue;
    if (!DEV && !PUBLIC_STATUSES.includes(status)) continue;
    out[`${prefix}/${code}`] = `${BASE}${prefix}/${f.replace(/\.md$/, '')}/`;
  }
  return out;
}

/**
 * Soubory ke stažení, jejichž záznam není zveřejněný (např. `review`), se do produkčního
 * buildu nedostanou: po sestavení se z dist/downloads/ odstraní. Ve vývojovém náhledu
 * (npm run dev) jsou dostupné všechny. Zveřejněním záznamu (content:publish) se soubor
 * do dalšího buildu dostane spolu s obsahem.
 */
/** @type {import('astro').AstroIntegration} */
const pruneUnpublishedDownloads = {
  name: 'muzfriendly:prune-unpublished-downloads',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const dist = fileURLToPath(dir);
      const recDir = join(ROOT, 'content/downloads');
      let removed = 0;
      for (const f of readdirSync(recDir).filter((n) => n.endsWith('.json') && !n.startsWith('_'))) {
        const rec = JSON.parse(readFileSync(join(recDir, f), 'utf8'));
        if (PUBLIC_STATUSES.includes(rec.status ?? 'placeholder') || !rec.file) continue;
        const target = join(dist, 'downloads', rec.file);
        if (existsSync(target)) { rmSync(target); removed++; }
      }
      logger.info(`Nezveřejněné dokumenty ke stažení vynechány z buildu: ${removed}`);
    },
  },
};

// Web běží na GitHub Pages pod https://pskyrik.github.io/muzfriendly/.
// Při přechodu na vlastní doménu změň `site` a nastav `base` na '/'.
export default defineConfig({
  site: 'https://pskyrik.github.io',
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [pruneUnpublishedDownloads],
  // Sekce 03 se původně jmenovala Výzkumný atlas (/vyzkum/).
  // Akademie byla přejmenována na Imaginaci (/imaginace/), workshopy mají veřejné adresy podle slovesa.
  redirects: {
    '/vyzkum': `${BASE}/hlasy-muzu/`,
    '/akademie': `${BASE}/imaginace/`,
    '/akademie/mf01': `${BASE}/imaginace/porozumet/`,
    '/akademie/mf02': `${BASE}/imaginace/navrhovat/`,
    '/akademie/mf03': `${BASE}/imaginace/oslovovat/`,
    '/akademie/mf04': `${BASE}/imaginace/overovat/`,
    ...idRedirects('tools', '/nastrojovna'),
    ...idRedirects('prototypes', '/nastrojovna/prototypy'),
    ...codeRedirects('glossary', '/porozumet/glosar'),
  },
});
