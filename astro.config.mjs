// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync, existsSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const ROOT = fileURLToPath(new URL('.', import.meta.url));

/** Vlastní doména: web běží v kořeni. Na adrese pskyrik.github.io/muzfriendly/ GitHub přesměruje na doménu se stejnou cestou. */
const SITE = 'https://muzi.budoucnosti.cz';
const BASE = '';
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

/**
 * Dynamická přesměrování (např. /inspirace/citarna/[id]) musí v konfiguraci mířit na trasu
 * bez base path; Astro pak cíl vygeneruje bez /muzfriendly. Doplníme ho po sestavení.
 */
/** @type {import('astro').AstroIntegration} */
const redirectBase = {
  name: 'muzfriendly:redirect-base',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const dist = fileURLToPath(dir);
      let fixed = 0;
      /** @param {string} rel */
      const walk = (rel) => {
        for (const name of readdirSync(join(dist, rel))) {
          const r = rel ? `${rel}/${name}` : name;
          if (statSync(join(dist, r)).isDirectory()) { if (name !== 'downloads' && !name.startsWith('_')) walk(r); continue; }
          if (name !== 'index.html') continue;
          const html = readFileSync(join(dist, r), 'utf8');
          const m = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/);
          if (!m || m[1].startsWith(BASE + '/') || /^https?:/.test(m[1])) continue;
          const to = BASE + m[1];
          writeFileSync(join(dist, r), html.split(`"${m[1]}"`).join(`"${to}"`).split(`=${m[1]}"`).join(`=${to}"`).split(`github.io${m[1]}`).join(`github.io${to}`).split(`: ${m[1]}<`).join(`: ${to}<`));
          fixed++;
        }
      };
      walk('');
      logger.info(`Přesměrování doplněná o ${BASE}: ${fixed}`);
    },
  },
};

/**
 * sitemap.xml ze sestavených stránek. Vynechá přesměrovací stránky (meta refresh)
 * a stránky označené noindex. Adresy odpovídají nasazení na GitHub Pages.
 */
/** @type {import('astro').AstroIntegration} */
const sitemap = {
  name: 'muzfriendly:sitemap',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const dist = fileURLToPath(dir);
      /** @type {string[]} */
      const urls = [];
      /** @param {string} rel */
      const walk = (rel) => {
        for (const name of readdirSync(join(dist, rel))) {
          const r = rel ? `${rel}/${name}` : name;
          if (statSync(join(dist, r)).isDirectory()) { if (name !== 'downloads' && !name.startsWith('_')) walk(r); continue; }
          if (name !== 'index.html') continue;
          const html = readFileSync(join(dist, r), 'utf8');
          if (/http-equiv="refresh"/i.test(html) || /<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
          urls.push(`${SITE}${BASE}/${rel ? rel + '/' : ''}`);
        }
      };
      walk('');
      urls.sort();
      writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
      logger.info(`sitemap.xml: ${urls.length} adres`);
    },
  },
};


/**
 * České dělení slov v prohlížeči láme superlativy chybně (ne-jbližším). Do textu stránek
 * vložíme měkké rozdělení za předponu „nej“ (nej\u00ADbližším), takže se slovo rozdělí správně.
 * Jen u superlativů: „nej“ + souhláska; zápory typu nejsou, nejde, nejmenovaný se nemění.
 */
/** @type {import('astro').AstroIntegration} */
const czechHyphenFix = {
  name: 'muzfriendly:czech-hyphen-fix',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const dist = fileURLToPath(dir);
      // Před slovem nesmí být znak adresy (-, /, ., _, =), aby se nezměnily vypsané URL
      const word = /(^|[^\p{L}\-/._=])([Nn]ej)(?=[bcčdďfghklmnňpqrřsštťvwxzž]\p{L}{3,})(?!s(?:ou|em|i|me|te)(?!\p{L})|d(?:e|ou|u|i|eme|ete)(?!\p{L})|menov)/gu;
      let pages = 0, words = 0;
      /** @param {string} rel */
      const walk = (rel) => {
        for (const name of readdirSync(join(dist, rel))) {
          const r = rel ? `${rel}/${name}` : name;
          if (statSync(join(dist, r)).isDirectory()) { if (name !== 'downloads' && !name.startsWith('_')) walk(r); continue; }
          if (!name.endsWith('.html')) continue;
          const html = readFileSync(join(dist, r), 'utf8');
          let n = 0;
          // Jen text mezi značkami, mimo script, style, pre a code
          const out = html.replace(/(<(script|style|pre|code|textarea)\b[\s\S]*?<\/\2>)|>([^<]+)</g, (m, skip, _t, text) => {
            if (skip) return m;
            return '>' + text.replace(word, /** @param {string} _ @param {string} pre @param {string} nej */ (_, pre, nej) => { n++; return pre + nej + '\u00AD'; }) + '<';
          });
          if (n) { writeFileSync(join(dist, r), out); pages++; words += n; }
        }
      };
      walk('');
      logger.info(`Dělení superlativů „nej-“: ${words} slov na ${pages} stránkách`);
    },
  },
};

// Web běží na GitHub Pages pod https://pskyrik.github.io/muzfriendly/.
// Při přechodu na vlastní doménu změň `site` a nastav `base` na '/'.
export default defineConfig({
  site: SITE,
  base: BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [pruneUnpublishedDownloads, redirectBase, sitemap, czechHyphenFix],
  // Sekce 03 se původně jmenovala Výzkumný atlas (/vyzkum/).
  // Čítárna byla do 12/2026 součástí Inspirace (/inspirace/citarna/, /inspirace/studio/); od té doby je samostatná sekce 07 (/citarna/).
  // Akademie byla přejmenována na Imaginaci (/imaginace/), workshopy mají veřejné adresy podle slovesa.
  redirects: {
    '/vyzkum': `${BASE}/hlasy-muzu/`,
    '/akademie': `${BASE}/imaginace/`,
    '/akademie/mf01': `${BASE}/imaginace/porozumet/`,
    '/akademie/mf02': `${BASE}/imaginace/navrhovat/`,
    '/akademie/mf03': `${BASE}/imaginace/oslovovat/`,
    '/akademie/mf04': `${BASE}/imaginace/overovat/`,
    '/inspirace/citarna': `${BASE}/citarna/`,
    '/inspirace/citarna/[id]': '/citarna/[id]',
    '/inspirace/citarna/police/[id]': '/citarna/police/[id]',
    '/inspirace/citarna/itinerare/[id]': '/citarna/itinerare/[id]',
    '/inspirace/studio': `${BASE}/citarna/studio/`,
    ...idRedirects('tools', '/nastrojovna'),
    ...idRedirects('prototypes', '/nastrojovna/prototypy'),
    ...codeRedirects('glossary', '/porozumet/glosar'),
  },
});
