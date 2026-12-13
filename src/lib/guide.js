/**
 * Průvodce změnou: čisté vyhodnocení voleb (bez DOM), sdílené stránkou /nastrojovna/pruvodce/
 * a testem scripts/test-guide.mjs.
 *
 * - Pravidla se procházejí shora, první shoda vyhrává. Podmínka `when` je výslovný seznam
 *   povolených ID pro danou otázku; otázky, které pravidlo neuvádí, neomezuje.
 * - Režim a čas první krok nemění. Jen přidávají upozornění (čas, tým, příprava) a při
 *   rozložení do více dnů nabídnou program Knihovna za 30 dní.
 * - Fallback jen pro neplatnou nebo chybějící volbu.
 * - Doporučení se nikdy nehodnotí ani neboduje.
 *
 * @typedef {{ type: 'tool'|'meeting'|'mirror', id: string, why: string }} Rec
 * @typedef {{ id: string, when: Record<string, string[]>, recommend: Rec[] }} Rule
 * @typedef {{ id: string, label: string, options?: {id: string, label: string}[], optionsSource?: string }} Question
 * @typedef {{ questions: Question[], rules: Rule[], fallback: Rec[] }} Guide
 * @typedef {{ minutes?: number, mode?: string[] }} ToolInfo
 */

const MINUTES = { '15-min': 15, '30-min': 30, '60-min': 60 };

/** Povolené odpovědi pro každou otázku. */
export function optionIds(guide, situations) {
  /** @type {Record<string, string[]>} */
  const out = {};
  for (const q of guide.questions) {
    out[q.id] = q.optionsSource === 'toolbox.situations' ? situations.map((s) => s.id) : (q.options ?? []).map((o) => o.id);
  }
  return out;
}

/**
 * @param {Guide} guide
 * @param {{id: string}[]} situations
 * @param {Record<string, string|undefined>} answers
 * @param {{ available?: Set<string>, tools?: Record<string, ToolInfo>, sprint?: boolean }} [ctx]
 *   available = klíče „typ:id“ veřejně dostupných cílů (neveřejné se nezobrazí)
 */
export function evaluate(guide, situations, answers, ctx = {}) {
  const allowed = optionIds(guide, situations);
  const invalid = guide.questions.filter((q) => !answers[q.id] || !allowed[q.id].includes(/** @type {string} */ (answers[q.id]))).map((q) => q.id);
  const keep = (/** @type {Rec[]} */ list) => list.filter((r) => !ctx.available || ctx.available.has(`${r.type}:${r.id}`));

  if (invalid.length) return { rule: null, fallback: true, invalid, recommend: keep(guide.fallback), notes: [] };

  const rule = guide.rules.find((r) => Object.entries(r.when).every(([q, ids]) => ids.includes(/** @type {string} */ (answers[q]))));
  if (!rule) return { rule: null, fallback: true, invalid: [], recommend: keep(guide.fallback), notes: [] };
  const recommend = keep(rule.recommend);
  if (!recommend.length) return { rule: rule.id, fallback: true, invalid: [], recommend: keep(guide.fallback), notes: [] };
  return { rule: rule.id, fallback: false, invalid: [], recommend, notes: notes(answers, recommend[0], ctx) };
}

/** Upozornění podle režimu a času; první krok nemění. */
function notes(answers, first, ctx) {
  /** @type {{ id: string, text: string }[]} */
  const out = [];
  const tool = first.type === 'tool' ? ctx.tools?.[first.id] : undefined;
  const avail = MINUTES[answers.cas];
  if (tool?.minutes && avail && tool.minutes > avail) {
    out.push({ id: 'cas', text: `První krok trvá přibližně ${tool.minutes} minut. Teď si můžete připravit podklady a na práci si vyhradit čas.` });
  }
  if (answers.cas === '30-dni' && ctx.sprint) {
    out.push({ id: 'program', text: 'Práci můžete rozložit do programu Knihovna za 30 dní.' });
  }
  if (answers.rezim === 'sam' && tool?.mode?.length && !tool.mode.includes('individual')) {
    out.push({ id: 'tym', text: 'Metoda počítá s prací v týmu. Sami si můžete připravit podklady a domluvit se s kolegy.' });
  }
  if (answers.situace === 'spoluvytvaret' && answers.rezim !== 's-lidmi') {
    out.push({ id: 'priprava', text: 'Bez lidí, kterých se služba týká, jde zatím jen o přípravu spolutvorby. Samotný návrh vzniká až společně s nimi.' });
  }
  if (answers.rezim === 's-lidmi' && answers.situace !== 'spoluvytvaret') {
    out.push({ id: 'ucast', text: 'Práce s lidmi, kterých se služba týká, potřebuje přípravu: dobrovolnou účast, srozumitelný účel a bezpečné prostředí.' });
  }
  return out;
}
