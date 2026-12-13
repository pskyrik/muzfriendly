// Test Průvodce změnou: všech 12 × 7 × 3 × 5 kombinací (node scripts/test-guide.mjs).
// Ověří: první shoda vždy existuje, čas a režim nemění první krok, všechna pravidla jsou
// dosažitelná, cíle doporučení existují, kurátorství, specifické podmínky a fallback.
import fs from 'node:fs';
import { evaluate, optionIds } from '../src/lib/guide.js';

const tb = JSON.parse(fs.readFileSync('content/toolbox/nastrojovna.json', 'utf8'));
const guide = tb.guide;
const sit = tb.situations;
const fm = (id) => fs.readFileSync(`content/tools/${id}.md`, 'utf8');
const tools = {};
for (const f of fs.readdirSync('content/tools')) {
  const t = fm(f.slice(0, -3));
  tools[f.slice(0, -3)] = { minutes: Number(t.match(/^minutes: (\d+)/m)?.[1]) || undefined, mode: [...(t.match(/^mode:\n((?:\s+- .*\n)+)/m)?.[1] ?? '').matchAll(/- (\w+)/g)].map((m) => m[1]) };
}
const meetings = new Set(fs.readdirSync('content/meetings').map((f) => f.slice(0, -5)));
const checklists = new Set(fs.readdirSync('content/checklists').map((f) => f.slice(0, -5)));
const errors = [];
const ok = (c, msg) => { if (!c) errors.push(msg); };

// Cíle doporučení existují
for (const r of [...guide.rules.flatMap((x) => x.recommend), ...guide.fallback]) {
  const exists = r.type === 'tool' ? r.id in tools : r.type === 'meeting' ? meetings.has(r.id) : checklists.has(r.id);
  ok(exists, `neexistující cíl ${r.type}:${r.id}`);
}
// Pravidla podmiňují jen situaci a podklady (režim a čas první krok nemění)
for (const r of guide.rules) ok(Object.keys(r.when).every((k) => k === 'situace' || k === 'podklady'), `${r.id}: podmínka na režim nebo čas`);

const opts = optionIds(guide, sit);
const counts = { combos: 0 };
const hit = new Map(guide.rules.map((r) => [r.id, 0]));
for (const situace of opts.situace) for (const podklady of opts.podklady) {
  let firstStep;
  for (const rezim of opts.rezim) for (const cas of opts.cas) {
    counts.combos++;
    const res = evaluate(guide, sit, { situace, podklady, rezim, cas }, { tools, sprint: true });
    ok(!res.fallback && res.rule, `bez shody: ${situace}/${podklady}/${rezim}/${cas}`);
    hit.set(res.rule, hit.get(res.rule) + 1);
    const key = res.rule + '|' + res.recommend.map((r) => r.type + r.id).join(',');
    if (firstStep === undefined) firstStep = key;
    ok(firstStep === key, `čas/režim mění doporučení: ${situace}/${podklady}/${rezim}/${cas}`);
    if (cas === '30-dni') ok(res.notes.some((n) => n.id === 'program'), 'chybí nabídka programu');
    if (situace === 'spoluvytvaret' && rezim !== 's-lidmi') ok(res.notes.some((n) => n.id === 'priprava'), 'chybí upozornění na přípravu spolutvorby');
    if (situace === 'spoluvytvaret' && rezim === 's-lidmi') ok(!res.notes.some((n) => n.id === 'priprava'), 'příprava i s lidmi');
  }
}
for (const [id, n] of hit) ok(n > 0, `nedosažitelné pravidlo ${id}`);

// Zvlášť: kurátorství, specifické podmínky, fallback
const r = (a) => evaluate(guide, sit, a, { tools, sprint: true });
const base = { podklady: 'predstava', rezim: 'tym', cas: '60-min' };
ok(r({ ...base, situace: 'kuratorovat' }).recommend[0]?.id === 'kuratorske-platno', 'kurátorství nevede na Kurátorské plátno');
ok(r({ ...base, situace: 'hledat-napady', podklady: 'podnety' }).rule === 'r04-vyzva', 'r04');
ok(r({ ...base, situace: 'hledat-napady', podklady: 'nevime' }).rule === 'r05a-podklady', 'r05a');
ok(r({ ...base, situace: 'hledat-napady', podklady: 'napad' }).rule === 'r05-napady', 'r05');
ok(r({ ...base, situace: 'rozpracovat-napad', podklady: 'koncept' }).rule === 'r07-test', 'r07');
ok(r({ ...base, situace: 'rozpracovat-napad', podklady: 'napad' }).rule === 'r06-navrh', 'r06');
ok(r({ ...base, situace: 'oslovit-nove', podklady: 'zkusenost' }).rule === 'r10-outreach', 'r10');
ok(r({ ...base, situace: 'overit-prinos', podklady: 'zkusenost' }).rule === 'r13-reflexe', 'r13');
ok(r({ ...base, situace: 'overit-prinos', podklady: 'koncept' }).rule === 'r12-prinos', 'r12');
const fb = r({ ...base, situace: 'neexistuje' });
ok(fb.fallback && fb.invalid.includes('situace') && fb.recommend[0]?.id === 'mf01-1', 'fallback pro neplatnou volbu');
ok(r({ situace: 'naslouchat' }).fallback, 'fallback pro chybějící volby');
// Neveřejné cíle se nezobrazí
const hidden = evaluate(guide, sit, { ...base, situace: 'rozvoj-knihovny' }, { tools, available: new Set(['tool:mf04-1', 'tool:mf04-2']) });
ok(hidden.recommend.length === 2 && !hidden.recommend.some((x) => x.id === 'strategie-02'), 'neveřejný cíl se zobrazil');
// Volba po reflexi není pravidlo
ok(guide.iterationChoices.map((c) => c.id).join() === 'continue,revise,close', 'iterationChoices');
ok(!guide.rules.some((x) => 'iterace' in x.when), 'iterace v pravidlech');

console.log(`kombinací: ${counts.combos}; pravidel: ${guide.rules.length}; zásahy: ${[...hit].map(([k, v]) => `${k}=${v}`).join(' ')}`);
if (errors.length) { console.error([...new Set(errors)].slice(0, 30).join('\n')); process.exit(1); }
console.log('OK: první shoda vždy existuje, čas a režim nemění první krok, všechna pravidla dosažitelná');
