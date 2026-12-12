import { getCollection, type CollectionKey } from 'astro:content';

/**
 * Publikační filtr.
 * - Vývoj (npm run dev): zobrazuje se vše včetně draft/review, s označením stavu.
 * - Produkce (build): jen `published` a `placeholder` (= ohlášená, jasně označená připravovaná část).
 *   `draft`, `review` a `archived` se na veřejný web nedostanou.
 */
export const PUBLIC_STATUSES = ['published', 'placeholder'] as const;

export function isVisible(status: string | undefined): boolean {
  if (import.meta.env.DEV) return true;
  return (PUBLIC_STATUSES as readonly string[]).includes(status ?? 'placeholder');
}

export async function visible<C extends CollectionKey>(name: C) {
  const all = await getCollection(name);
  return all.filter((e) => isVisible((e.data as { status?: string }).status));
}

/**
 * Všechny workshopy seřazené podle čísla, bez ohledu na publikační stav.
 * Workshop je strukturální část webu (navigace, adresy); jeho odborný obsah se filtruje zvlášť přes isVisible().
 */
export async function allWorkshops() {
  return (await getCollection('workshops')).sort((a, b) => a.data.number.localeCompare(b.data.number));
}

export const statusLabel: Record<string, string> = {
  draft: 'Rozpracováno',
  placeholder: 'Připravujeme',
  review: 'V odborné kontrole',
  published: 'Publikováno',
  archived: 'Archiv',
};

export const validationLabel: Record<string, string> = {
  concept: 'Koncept',
  prototype: 'Prototyp',
  tested: 'Uživatelsky testováno',
  pilot: 'Pilotní provoz',
  operational: 'Fungující služba',
};

export const claimLabel: Record<string, string> = {
  finding: 'Výzkumné zjištění',
  voices: 'Z rozhovorů s muži',
  concept: 'Teoretický koncept',
  synthesis: 'Syntéza projektu',
  hypothesis: 'Pracovní hypotéza',
  recommendation: 'Doporučení pro praxi',
  example: 'Ukázkový koncept',
};

export const bookCategories: Record<string, string> = {
  identita: 'Mužství a identita',
  otcovstvi: 'Otcovství a péče',
  pratelstvi: 'Přátelství a osamělost',
  emoce: 'Emoce a duševní zdraví',
  vztahy: 'Partnerství a vztahy',
  zmeny: 'Životní změny',
  prace: 'Práce, výkon a smysl',
  uceni: 'Učení a osobní rozvoj',
  beletrie: 'Beletrie a reflexe životních zkušeností',
};
