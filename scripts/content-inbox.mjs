#!/usr/bin/env node
/**
 * Příjem obsahových balíčků z content-inbox/ (viz docs/CONTENT_HANDOFF.md).
 *
 *   npm run content:check   -- <balíček> [--verify-doi]
 *   npm run content:import  -- <balíček> [--overwrite]
 *   npm run content:publish -- <balíček>
 *
 * check   – zkontroluje strukturu, povinná pole, unikátnost ID, vazby a soubory. Nic nemění.
 * import  – po úspěšné kontrole zařadí soubory do content/ a public/downloads/, ověří schémata
 *           (astro sync) a při chybě vše vrátí zpět. Existující soubory NEPŘEPÍŠE bez --overwrite.
 * publish – u objektů z balíčku změní stav draft/review na published (po odborném schválení).
 */
import { existsSync, readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, relative, extname, basename, dirname, sep } from 'node:path';
import { execSync } from 'node:child_process';
import { parse as parseYaml } from 'yaml';

const ROOT = process.cwd();
const INBOX = join(ROOT, 'content-inbox');
const CONTENT = join(ROOT, 'content');
const PUBLIC_DL = join(ROOT, 'public', 'downloads');

/** Složka v balíčku → kolekce, cílová složka a formát. */
const COLLECTIONS = {
  workshops: { dir: 'workshops', ext: '.json', name: 'workshops' },
  'theory-cards': { dir: 'theory-cards', ext: '.md', name: 'theoryCards' },
  glossary: { dir: 'glossary', ext: '.md', name: 'glossary' },
  insights: { dir: 'research/insights', ext: '.json', name: 'insights' },
  visualizations: { dir: 'research/visualizations', ext: '.json', name: 'visualizations' },
  tools: { dir: 'tools', ext: '.md', name: 'tools' },
  checklists: { dir: 'checklists', ext: '.json', name: 'checklists' },
  challenges: { dir: 'challenges', ext: '.md', name: 'challenges' },
  dilemmas: { dir: 'dilemmas', ext: '.json', name: 'dilemmas' },
  prototypes: { dir: 'prototypes', ext: '.md', name: 'prototypes' },
  pilots: { dir: 'pilots', ext: '.md', name: 'pilots' },
  'case-studies': { dir: 'case-studies', ext: '.md', name: 'caseStudies' },
  culture: { dir: 'culture', ext: '.json', name: 'culture' },
  shelves: { dir: 'shelves', ext: '.json', name: 'shelves' },
  itineraries: { dir: 'itineraries', ext: '.json', name: 'itineraries' },
  programs: { dir: 'programs', ext: '.json', name: 'programs' },
  inspiration: { dir: 'inspiration', ext: '.json', name: 'inspiration' },
  references: { dir: 'bibliography', ext: '.json', name: 'references' },
  downloads: { dir: 'downloads', ext: '.json', name: 'downloads' },
  studies: { dir: 'studies', ext: '.md', name: 'studies' },
  why: { dir: 'why', ext: '.md', name: 'arguments' },
  evidence: { dir: 'evidence', ext: '.json', name: 'evidence' },
  objections: { dir: 'objections', ext: '.json', name: 'objections' },
  perspectives: { dir: 'perspectives', ext: '.md', name: 'perspectives' },
  sections: { dir: 'sections', ext: '.json', name: 'sections' },
  dimensions: { dir: 'dimensions', ext: '.json', name: 'dimensions' },
  debates: { dir: 'debates', ext: '.json', name: 'debates' },
  atlas: { dir: 'atlas', ext: '.json', name: 'atlas' },
  annotations: { dir: 'annotations', ext: '.json', name: 'annotations' },
  overviews: { dir: 'overviews', ext: '.json', name: 'overviews' },
  kits: { dir: 'kits', ext: '.json', name: 'kits' },
};

/** Povinná pole (zbytek ověří schéma v src/content.config.ts při `astro sync`). */
const BASE_REQUIRED = ['title', 'updated'];
const REQUIRED = {
  workshops: [...BASE_REQUIRED, 'code', 'number', 'verb', 'mainQuestion', 'accent', 'outcome'],
  tools: [...BASE_REQUIRED, 'code', 'workshop', 'urlSlug'],
  prototypes: [...BASE_REQUIRED, 'code', 'workshop', 'urlSlug'],
  pilots: [...BASE_REQUIRED, 'library'],
  culture: [...BASE_REQUIRED, 'kind', 'metadataStatus', 'languageStatus'],
  shelves: [...BASE_REQUIRED, 'code', 'order'],
  itineraries: [...BASE_REQUIRED, 'shelf', 'steps'],
  programs: [...BASE_REQUIRED, 'shelf', 'minutes', 'steps'],
  inspiration: [...BASE_REQUIRED, 'methodology', 'studio'],
  references: ['authors', 'year', 'title', 'type'],
  downloads: [...BASE_REQUIRED, 'file', 'format', 'kind'],
  visualizations: [...BASE_REQUIRED, 'kind', 'sample', 'rows'],
  arguments: [...BASE_REQUIRED, 'order'],
  evidence: [...BASE_REQUIRED, 'order', 'population', 'period', 'table', 'interpretation', 'limit', 'references'],
  objections: [...BASE_REQUIRED, 'order', 'answer'],
  perspectives: [...BASE_REQUIRED, 'order'],
  dimensions: [...BASE_REQUIRED, 'code', 'order', 'definition'],
  debates: [...BASE_REQUIRED, 'code', 'order', 'perspective', 'critique', 'synthesis'],
  atlas: [...BASE_REQUIRED, 'layers', 'nodes', 'edges'],
  annotations: [...BASE_REQUIRED, 'reference', 'order', 'studyType', 'annotation'],
  overviews: [...BASE_REQUIRED, 'definition', 'bridges', 'methodology'],
  kits: [...BASE_REQUIRED, 'workshop'],
};

/** Vazbová pole: pole → cílová kolekce. */
const REFS = {
  workshops: { dilemma: 'dilemmas', theoryCards: 'theoryCards', insights: 'insights', glossary: 'glossary', tools: 'tools', prototypes: 'prototypes', checklist: 'checklists', challenge: 'challenges', downloads: 'downloads', references: 'references', next: 'workshops' },
  theoryCards: { workshops: 'workshops', glossary: 'glossary', references: 'references' },
  glossary: { related: 'glossary', workshops: 'workshops', references: 'references', theoryCards: 'theoryCards' },
  insights: { workshops: 'workshops', tools: 'tools', prototypes: 'prototypes' },
  visualizations: { insights: 'insights' },
  tools: { workshop: 'workshops', downloads: 'downloads', related: 'tools', nextStep: 'tools' },
  checklists: { workshop: 'workshops' },
  challenges: { workshop: 'workshops' },
  dilemmas: { workshops: 'workshops' },
  prototypes: { workshop: 'workshops', tools: 'tools', insights: 'insights' },
  pilots: { prototype: 'prototypes', tools: 'tools' },
  caseStudies: { concepts: 'glossary', references: 'references' },
  culture: { shelves: 'shelves', dimensions: 'dimensions', reference: 'references' },
  shelves: { dimensions: 'dimensions', items: 'culture' },
  itineraries: { shelf: 'shelves' },
  programs: { shelf: 'shelves', items: 'culture', experiment: 'culture' },
  downloads: { workshop: 'workshops' },
  studies: { pdf: 'downloads', docx: 'downloads', references: 'references' },
  dimensions: { references: 'references' },
  debates: { references: 'references' },
  annotations: { reference: 'references' },
  arguments: { references: 'references' },
  evidence: { references: 'references' },
  objections: { references: 'references' },
  perspectives: { references: 'references' },
  kits: { workshop: 'workshops' },
};

const STATUSES = ['draft', 'placeholder', 'review', 'published', 'archived'];
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/* ------------------------------------------------------------------ */

const walk = (dir) =>
  existsSync(dir)
    ? readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? walk(p) : [p];
      })
    : [];

function readObject(file) {
  const raw = readFileSync(file, 'utf8');
  if (file.endsWith('.json')) return { data: JSON.parse(raw), body: '' };
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error('chybí YAML frontmatter mezi řádky ---');
  return { data: parseYaml(m[1]) ?? {}, body: m[2] };
}

/** ID všech existujících objektů v content/ podle kolekce. */
function existingIds() {
  const ids = {};
  for (const c of Object.values(COLLECTIONS)) {
    ids[c.name] = new Set(
      walk(join(CONTENT, c.dir))
        .filter((f) => f.endsWith(c.ext) && !basename(f).startsWith('_'))
        .map((f) => basename(f, c.ext)),
    );
  }
  return ids;
}

function loadPackage(pkgName) {
  const dir = join(INBOX, pkgName);
  const errors = [];
  const warnings = [];
  const items = [];
  const assets = [];

  if (!existsSync(dir)) return { errors: [`Balíček content-inbox/${pkgName} neexistuje.`], warnings, items, assets, dir };

  // 1. manifest
  const mPath = join(dir, 'manifest.json');
  let manifest = {};
  if (!existsSync(mPath)) errors.push('manifest.json: chybí.');
  else {
    try {
      manifest = JSON.parse(readFileSync(mPath, 'utf8'));
      for (const k of ['package', 'version', 'description']) if (!manifest[k]) errors.push(`manifest.json: chybí pole „${k}“.`);
    } catch (e) {
      errors.push(`manifest.json: neplatný JSON (${e.message}).`);
    }
  }

  // 2. struktura
  for (const f of walk(dir)) {
    const rel = relative(dir, f).split(sep).join('/');
    if (rel === 'manifest.json' || rel.toLowerCase() === 'readme.md') continue;
    const [top, ...rest] = rel.split('/');
    if (top === 'assets') { assets.push({ src: f, rel: rest.join('/') }); continue; }
    const col = COLLECTIONS[top];
    if (!col) { errors.push(`${rel}: neznámá složka „${top}“. Povolené: ${Object.keys(COLLECTIONS).join(', ')}, assets.`); continue; }
    if (rest.length !== 1) { errors.push(`${rel}: soubory patří přímo do složky ${top}/ (bez podsložek).`); continue; }
    if (extname(f) !== col.ext) { errors.push(`${rel}: kolekce ${top} očekává soubory ${col.ext}.`); continue; }
    const id = basename(f, col.ext);
    if (!ID_RE.test(id)) { errors.push(`${rel}: ID „${id}“ musí být malá písmena bez diakritiky, číslice a pomlčky.`); continue; }
    try {
      const { data, body } = readObject(f);
      items.push({ file: f, rel, id, col, data, body });
    } catch (e) {
      errors.push(`${rel}: ${e.message}`);
    }
  }
  return { errors, warnings, items, assets, dir, manifest };
}

/** Mapa urlSlug → ID pro danou kolekci: zařazený obsah (bez objektů, které balíček přepisuje) + balíček. */
function slugOwners(col, items) {
  const map = new Map();
  const inPkg = new Set(items.filter((x) => x.col.name === col.name).map((x) => x.id));
  const dir = join(CONTENT, col.dir);
  if (existsSync(dir)) {
    for (const f of readdirSync(dir).filter((n) => n.endsWith(col.ext) && !n.startsWith('_'))) {
      const id = basename(f, col.ext);
      if (inPkg.has(id)) continue;
      try { const { data } = readObject(join(dir, f)); if (data.urlSlug) map.set(String(data.urlSlug), id); } catch { /* nic */ }
    }
  }
  for (const x of items.filter((y) => y.col.name === col.name)) {
    if (x.data.urlSlug && !map.has(String(x.data.urlSlug))) map.set(String(x.data.urlSlug), x.id);
  }
  return map;
}

async function check(pkgName, { verifyDoi = false } = {}) {
  const pkg = loadPackage(pkgName);
  const { errors, warnings, items, assets } = pkg;
  const existing = existingIds();
  const all = Object.fromEntries(Object.entries(existing).map(([k, v]) => [k, new Set(v)]));
  const collisions = [];
  const seen = new Set();

  for (const it of items) {
    const key = `${it.col.name}/${it.id}`;
    if (seen.has(key)) errors.push(`${it.rel}: duplicitní ID v balíčku.`);
    seen.add(key);
    if (existing[it.col.name].has(it.id)) collisions.push(`content/${it.col.dir}/${it.id}${it.col.ext}`);
    all[it.col.name].add(it.id);
  }

  for (const it of items) {
    const d = it.data;
    // 3. povinná pole
    for (const f of REQUIRED[it.col.name] ?? BASE_REQUIRED) {
      if (d[f] === undefined || d[f] === null || d[f] === '') errors.push(`${it.rel}: chybí povinné pole „${f}“.`);
    }
    if (d.status !== undefined && !STATUSES.includes(d.status)) errors.push(`${it.rel}: neplatný stav „${d.status}“ (${STATUSES.join(', ')}).`);
    if (d.status === 'published') warnings.push(`${it.rel}: přichází rovnou jako „published“. Doporučený stav pro nový obsah je „review“.`);
    if (it.col.ext === '.md' && !it.body.trim() && d.status !== 'placeholder') warnings.push(`${it.rel}: prázdné tělo textu.`);
    if (it.col.name === 'prototypes') {
      const keys = ['summary', 'thesis', 'need', 'principle'].filter((k) => typeof d[k] === 'string' && d[k].trim());
      const dup = keys.filter((k, i) => keys.findIndex((x) => d[x].trim() === d[k].trim()) !== i);
      if (dup.length) warnings.push(`${it.rel}: pole ${dup.join(', ')} opakují stejnou větu jako jiné pole (summary/thesis/need/principle mají říkat různé věci: teze, výchozí potřeba, princip). Web opakování skryje.`);
    }
    if (it.col.name === 'insights' && /před zveřejněním|ověřit/i.test(d.sample?.method ?? '')) warnings.push(`${it.rel}: sample.method obsahuje pracovní pokyn („ověřit…“); do dat patří popis, z čeho podnět vychází.`);

    // 4. vazby
    for (const [field, target] of Object.entries(REFS[it.col.name] ?? {})) {
      const v = d[field];
      if (v === undefined) continue;
      for (const ref of Array.isArray(v) ? v : [v]) {
        if (typeof ref !== 'string') { errors.push(`${it.rel}: pole „${field}“ musí obsahovat ID (text).`); continue; }
        if (!all[target].has(ref)) errors.push(`${it.rel}: „${field}“ odkazuje na neexistující ${target}/${ref}.`);
      }
    }

    // 4b. vnořené vazby v podkladech pro interaktivní prvky
    if (it.col.name === 'kits') {
      const nested = [['facilitation', 'tool', 'tools'], ['canvases', 'tool', 'tools'], ['demos', 'prototype', 'prototypes']];
      for (const [arr, field, target] of nested) {
        for (const [i, x] of (Array.isArray(d[arr]) ? d[arr] : []).entries()) {
          if (x?.[field] !== undefined && !all[target].has(x[field])) errors.push(`${it.rel}: „${arr}[${i}].${field}“ odkazuje na neexistující ${target}/${x[field]}.`);
        }
      }
    }

    // 4b'. vnořené vazby itinerářů
    if (it.col.name === 'itineraries') {
      for (const [i, x] of (Array.isArray(d.steps) ? d.steps : []).entries()) {
        if (!all.culture.has(x?.item)) errors.push(`${it.rel}: „steps[${i}].item“ odkazuje na neexistující culture/${x?.item}.`);
      }
    }

    // 4c. veřejné adresy nástrojů a možných budoucností (urlSlug): formát a jedinečnost
    if ((it.col.name === 'tools' || it.col.name === 'prototypes') && d.urlSlug !== undefined) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(d.urlSlug))) errors.push(`${it.rel}: urlSlug „${d.urlSlug}“ musí být malá písmena bez diakritiky, číslice a pomlčky.`);
      const owner = slugOwners(it.col, items).get(String(d.urlSlug));
      if (owner && owner !== it.id) errors.push(`${it.rel}: urlSlug „${d.urlSlug}“ už používá ${it.col.name}/${owner}.`);
      if (/^mf0\d/.test(String(d.urlSlug))) warnings.push(`${it.rel}: urlSlug obsahuje interní ID; veřejná adresa má být srozumitelná česky.`);
    }

    // 4d. Designový deník: přebírání z jiné kapitoly
    if (it.col.name === 'kits') {
      for (const [i, x] of (Array.isArray(d.journal) ? d.journal : []).entries()) {
        const srcWs = x?.from ? (x.from.sources ?? [{ workshop: x.from.workshop }]).map((y) => y.workshop) : [];
        for (const ws of srcWs) if (!all.workshops.has(ws)) errors.push(`${it.rel}: „journal[${i}].from“ odkazuje na neexistující workshop ${ws}.`);
      }
    }

    // 5. bibliografie: žádné vymyšlené identifikátory
    if (it.col.name === 'references') {
      if (d.doi && !/^10\.\d{4,9}\/\S+$/.test(d.doi)) errors.push(`${it.rel}: DOI „${d.doi}“ nemá platný formát (10.xxxx/…).`);
      if (!d.doi && !d.isbn && !d.url) warnings.push(`${it.rel}: záznam nemá DOI, ISBN ani URL – nutné ruční ověření.`);
      if (!d.doi) warnings.push(`${it.rel}: bez DOI – metadata ověřte v knihovním katalogu nebo u původního vydavatele (metadataSource: katalog | vydavatel).`);
      if (d.verified !== true) warnings.push(`${it.rel}: metadata nejsou ověřena (verified: true) – záznam zůstane ve stavu review.`);
      if (d.verified === true && !d.metadataSource) warnings.push(`${it.rel}: chybí metadataSource (crossref | katalog | vydavatel | jiny).`);
      if (d.relevanceApproved !== true) warnings.push(`${it.rel}: chybí odborná kontrola relevance (relevanceApproved: true) – záznam zůstane ve stavu review.`);
      if (verifyDoi && d.doi) {
        try {
          const r = await fetch(`https://api.crossref.org/works/${encodeURIComponent(d.doi)}`, { headers: { 'User-Agent': 'muzfriendly-content-check' } });
          if (r.status === 404) errors.push(`${it.rel}: DOI ${d.doi} v Crossrefu neexistuje.`);
          else if (r.ok) {
            const j = await r.json();
            const t = (j.message?.title?.[0] ?? '').toLowerCase();
            if (t && !t.includes(String(d.title).toLowerCase().slice(0, 25))) warnings.push(`${it.rel}: název u DOI v Crossrefu („${j.message.title[0]}“) neodpovídá záznamu.`);
          }
        } catch (e) {
          warnings.push(`${it.rel}: DOI se nepodařilo ověřit (${e.message}).`);
        }
      }
    }

    // 6. soubory ke stažení
    if (it.col.name === 'downloads' && d.file) {
      const inPkg = assets.some((a) => a.rel === d.file);
      const inPublic = existsSync(join(PUBLIC_DL, d.file));
      if (!inPkg && !inPublic) errors.push(`${it.rel}: soubor „${d.file}“ není v assets/ balíčku ani v public/downloads/.`);
    }
  }

  return { ...pkg, collisions };
}

function report(res, label) {
  const { errors, warnings, items, assets, collisions } = res;
  console.log(`\n${label}: ${items.length} objektů, ${assets.length} souborů v assets/`);
  for (const it of items) console.log(`  · ${it.col.name}/${it.id}  (${it.data.status ?? 'bez stavu'})`);
  if (collisions.length) {
    console.log(`\nExistující obsah, který by byl přepsán (${collisions.length}):`);
    collisions.forEach((c) => console.log(`  ! ${c}`));
  }
  if (warnings.length) { console.log(`\nUpozornění (${warnings.length}):`); warnings.forEach((w) => console.log(`  ~ ${w}`)); }
  if (errors.length) { console.log(`\nCHYBY (${errors.length}) – balíček odmítnut:`); errors.forEach((e) => console.log(`  ✗ ${e}`)); }
  else console.log('\n✓ Strukturální kontrola prošla.');
}

async function doImport(pkgName, { overwrite }) {
  const res = await check(pkgName);
  report(res, `Import ${pkgName}`);
  if (res.errors.length) process.exit(1);
  if (res.collisions.length && !overwrite) {
    console.log('\nImport zastaven: balíček by přepsal existující odborný obsah. Zkontroluj rozdíly a spusť znovu s --overwrite.');
    process.exit(1);
  }
  const backups = [];
  const written = [];
  const put = (src, dest) => {
    if (existsSync(dest)) backups.push({ dest, data: readFileSync(dest) });
    else written.push(dest);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
  };
  for (const it of res.items) put(it.file, join(CONTENT, it.col.dir, `${it.id}${it.col.ext}`));
  for (const a of res.assets) put(a.src, join(PUBLIC_DL, a.rel));

  console.log('\nOvěřuji schémata (astro sync)…');
  try {
    execSync('npx astro sync', { stdio: 'inherit' });
  } catch {
    console.log('\n✗ Obsah neodpovídá schématu – import vrácen zpět. Oprav chyby výše a zkus to znovu.');
    backups.forEach((b) => writeFileSync(b.dest, b.data));
    written.forEach((w) => rmSync(w, { force: true }));
    process.exit(1);
  }
  console.log(`\n✓ Zařazeno ${res.items.length} objektů a ${res.assets.length} souborů. Náhled: npm run dev (zobrazí i draft/review).`);
  console.log(`  Po odborném schválení: npm run content:publish -- ${pkgName}`);
}

async function publish(pkgName) {
  const res = loadPackage(pkgName);
  if (res.errors.length) { report({ ...res, collisions: [] }, `Publikace ${pkgName}`); process.exit(1); }
  let n = 0;
  for (const it of res.items) {
    const dest = join(CONTENT, it.col.dir, `${it.id}${it.col.ext}`);
    if (!existsSync(dest)) { console.log(`  ! ${it.col.name}/${it.id}: není zařazen, přeskočeno.`); continue; }
    if (it.col.name === 'references') {
      const d = JSON.parse(readFileSync(dest, 'utf8'));
      if (d.verified !== true) { console.log(`  ! references/${it.id}: metadata nejsou ověřena, zůstává ve stavu ${d.status ?? 'review'}.`); continue; }
      if (d.relevanceApproved !== true) { console.log(`  ! references/${it.id}: chybí odborná kontrola relevance, zůstává ve stavu ${d.status ?? 'review'}.`); continue; }
    }
    const raw = readFileSync(dest, 'utf8');
    const next = it.col.ext === '.json'
      ? raw.replace(/"status"\s*:\s*"(draft|review)"/, '"status": "published"')
      : raw.replace(/^(---[\s\S]*?\nstatus:\s*)(draft|review)(\s*\n)/, '$1published$3');
    if (next !== raw) { writeFileSync(dest, next); n++; console.log(`  ✓ ${it.col.name}/${it.id} → published`); }
  }
  console.log(`\nPublikováno ${n} objektů. Zkontroluj build (npm run build) a nahraj změny.`);
}

/* ------------------------------------------------------------------ */
const [cmd, pkgName, ...flags] = process.argv.slice(2);
if (!cmd || !pkgName) {
  console.log('Použití: node scripts/content-inbox.mjs <check|import|publish> <balíček> [--overwrite] [--verify-doi]');
  console.log(`Balíčky v content-inbox/: ${existsSync(INBOX) ? readdirSync(INBOX).filter((d) => statSync(join(INBOX, d)).isDirectory()).join(', ') || '(žádné)' : '(složka chybí)'}`);
  process.exit(cmd ? 1 : 0);
}
if (cmd === 'check') {
  const res = await check(pkgName, { verifyDoi: flags.includes('--verify-doi') });
  report(res, `Kontrola ${pkgName}`);
  process.exit(res.errors.length ? 1 : 0);
} else if (cmd === 'import') {
  await doImport(pkgName, { overwrite: flags.includes('--overwrite') });
} else if (cmd === 'publish') {
  await publish(pkgName);
} else {
  console.log(`Neznámý příkaz „${cmd}“.`);
  process.exit(1);
}
