/**
 * Designový deník: jedno průběžně rozvíjené portfolio služby napříč workshopy Imaginace.
 *
 * - Uživatel může mít více samostatných deníků (jeden na každou navrhovanou službu).
 * - Kapitola = workshop (mf01–mf04), pole kapitoly definuje kit workshopu (`journal`).
 * - Pole může přebírat údaj z dřívější kapitoly (`from: { workshop, field }`). Převzatý text
 *   je editovatelný. Když se zdroj později změní, deník to oznámí a nabídne převzetí;
 *   nikdy sám nepřepíše, co uživatel napsal.
 * - Vše jen v localStorage (klíč `mf-journals`), bez registrace. Export a import JSON.
 */
import { load, save } from './local';

export interface Chapter {
  fields: Record<string, string>;
  /** Hodnota zdroje v okamžiku posledního převzetí (nebo vědomého ponechání), podle pole. */
  taken: Record<string, string>;
}
export interface Journal { id: string; name: string; created: string; updated: string; chapters: Record<string, Chapter> }
export interface Store { version: 1; active: string; journals: Journal[] }

const KEY = 'journals';
export const EVENT = 'mf:journal';
const now = () => new Date().toISOString();
const newId = () => 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export function emptyJournal(name: string): Journal {
  const t = now();
  return { id: newId(), name, created: t, updated: t, chapters: {} };
}

/** Načte úložiště; při prvním spuštění převezme starší kapitoly uložené po workshopech (`mf-journal-mf0x`). */
export function loadStore(): Store {
  const s = load<Store | null>(KEY, null);
  if (s && Array.isArray(s.journals) && s.journals.length) {
    if (!s.journals.some((j) => j.id === s.active)) s.active = s.journals[0].id;
    return s;
  }
  const j = emptyJournal('Můj návrh služby');
  for (const w of ['mf01', 'mf02', 'mf03', 'mf04']) {
    const old = load<Record<string, string> | null>(`journal-${w}`, null);
    if (old && Object.values(old).some((v) => v?.trim())) j.chapters[w] = { fields: { ...old }, taken: {} };
  }
  const store: Store = { version: 1, active: j.id, journals: [j] };
  saveStore(store);
  return store;
}

export function saveStore(s: Store, source?: string): void {
  save(KEY, s);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: source ?? '' }));
}

export const active = (s: Store) => s.journals.find((j) => j.id === s.active) ?? s.journals[0];

export function chapter(j: Journal, ws: string): Chapter {
  j.chapters[ws] ??= { fields: {}, taken: {} };
  j.chapters[ws].taken ??= {};
  return j.chapters[ws];
}

export function setField(s: Store, ws: string, field: string, value: string, source?: string): void {
  const j = active(s);
  chapter(j, ws).fields[field] = value;
  j.updated = now();
  saveStore(s, source);
}

/** Připojí text na konec pole (např. výstup generátoru „Jak bychom mohli…?“). */
export function appendField(s: Store, ws: string, field: string, text: string): void {
  const c = chapter(active(s), ws);
  const cur = (c.fields[field] ?? '').trim();
  setField(s, ws, field, cur ? `${cur}\n${text}` : text);
}

/**
 * Zdroj převzetí: jedno nebo více polí jedné kapitoly. U více polí se text skládá
 * s otázkou zdroje jako nadpisem (`labels`), prázdná pole se vynechají.
 * `confirm` = prázdné pole se nepředvyplní samo, uživatel převzetí potvrdí.
 */
export interface FromRef { sources: { workshop: string; field: string; label?: string }[]; confirm?: boolean }
export type CarryState =
  | { kind: 'none' }
  | { kind: 'prefilled' } // pole je prázdné a zdroj ještě nebyl převzat → předvyplnit
  | { kind: 'offer'; source: string } // jako prefilled, ale převzetí čeká na potvrzení uživatele
  | { kind: 'changed'; source: string }; // zdroj se od převzetí změnil a pole už má obsah → oznámit

/** Text zdroje: jedno pole beze změny, více polí jako bloky „Otázka:\ntext“. */
export function sourceText(j: Journal, from: FromRef): string {
  const vals = from.sources.map((s) => (j.chapters[s.workshop]?.fields[s.field] ?? '').trim());
  if (from.sources.length === 1) return vals[0];
  return vals
    .map((v, i) => (v ? `${from.sources[i].label ?? from.sources[i].field}\n${v}` : ''))
    .filter(Boolean)
    .join('\n\n');
}

/** Zjistí, co udělat s polem, které přebírá údaj z jiné kapitoly. Nic nemění. */
export function carryState(j: Journal, ws: string, field: string, from: FromRef): CarryState {
  const source = sourceText(j, from).trim();
  const c = j.chapters[ws];
  const value = (c?.fields[field] ?? '').trim();
  const taken = c?.taken?.[field];
  if (!source) return { kind: 'none' };
  if (value === source) return { kind: 'none' };
  if (!value && (taken === undefined || taken.trim() !== source)) return from.confirm || taken !== undefined ? { kind: 'offer', source } : { kind: 'prefilled' };
  if (taken === undefined) return { kind: 'changed', source };
  if (taken.trim() === source) return { kind: 'none' };
  return { kind: 'changed', source };
}

/** Převezme aktuální hodnotu zdroje do pole (přepíše ho) a zapamatuje si ji. */
export function takeSource(s: Store, ws: string, field: string, from: FromRef): void {
  const j = active(s);
  const source = sourceText(j, from);
  const c = chapter(j, ws);
  c.fields[field] = source;
  c.taken[field] = source;
  j.updated = now();
  saveStore(s);
}

/** Ponechá vlastní text pole a označí současnou verzi zdroje za vyřízenou. */
export function keepOwn(s: Store, ws: string, field: string, from: FromRef): void {
  const j = active(s);
  chapter(j, ws).taken[field] = sourceText(j, from);
  saveStore(s);
}

/* ------------------------------------------------------------------ */
/* Správa deníků                                                       */
/* ------------------------------------------------------------------ */

export function createJournal(s: Store, name: string): void {
  const j = emptyJournal(name.trim() || `Návrh služby ${s.journals.length + 1}`);
  s.journals.push(j);
  s.active = j.id;
  saveStore(s);
}

export function renameJournal(s: Store, name: string): void {
  const j = active(s);
  if (!name.trim()) return;
  j.name = name.trim();
  j.updated = now();
  saveStore(s);
}

export function deleteJournal(s: Store): void {
  s.journals = s.journals.filter((j) => j.id !== s.active);
  if (!s.journals.length) s.journals.push(emptyJournal('Můj návrh služby'));
  s.active = s.journals[0].id;
  saveStore(s);
}

export function switchJournal(s: Store, id: string): void {
  if (!s.journals.some((j) => j.id === id)) return;
  s.active = id;
  saveStore(s);
}

/** Export jednoho deníku jako JSON (soubor lze předat kolegům nebo přenést do jiného prohlížeče). */
export function exportJson(j: Journal): string {
  return JSON.stringify({ format: 'muzfriendly-designovy-denik', version: 1, exported: now(), journals: [j] }, null, 2);
}

/**
 * Import ze souboru JSON. Importované deníky se vždy přidají jako nové – nikdy nepřepíšou
 * existující deník (při shodě ID dostanou nové ID a jméno s poznámkou „import“).
 * Vrací počet přidaných deníků.
 */
export function importJson(s: Store, text: string): number {
  const data = JSON.parse(text);
  const list: unknown[] = data?.format === 'muzfriendly-designovy-denik' && Array.isArray(data.journals) ? data.journals : [];
  let added = 0;
  for (const raw of list) {
    const r = raw as Partial<Journal>;
    if (!r || typeof r.name !== 'string' || typeof r.chapters !== 'object' || !r.chapters) continue;
    const chapters: Record<string, Chapter> = {};
    for (const [ws, c] of Object.entries(r.chapters)) {
      if (!/^mf0[1-4]$/.test(ws) || !c || typeof c !== 'object') continue;
      const fields: Record<string, string> = {};
      for (const [k, v] of Object.entries((c as Chapter).fields ?? {})) if (typeof v === 'string') fields[k] = v;
      const taken: Record<string, string> = {};
      for (const [k, v] of Object.entries((c as Chapter).taken ?? {})) if (typeof v === 'string') taken[k] = v;
      chapters[ws] = { fields, taken };
    }
    const clash = s.journals.some((j) => j.id === r.id);
    const j: Journal = {
      id: clash || typeof r.id !== 'string' ? newId() : r.id,
      name: clash ? `${r.name} (import)` : r.name,
      created: typeof r.created === 'string' ? r.created : now(),
      updated: now(),
      chapters,
    };
    s.journals.push(j);
    s.active = j.id;
    added++;
  }
  if (added) saveStore(s);
  return added;
}

export function downloadFile(name: string, text: string, type: string): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

export const fileSlug = (name: string) =>
  name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'denik';
