/**
 * Sekce 06 Inspirace a čítárna: popisky, adresy a publikační pojistky.
 * Data: kolekce culture, shelves, itineraries, programs, caseStudies, inspiration (src/content.config.ts).
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { isVisible } from './content';

export type Item = CollectionEntry<'culture'>;

export const kindLabel: Record<string, string> = {
  book: 'Kniha', film: 'Film', series: 'Seriál', game: 'Hra', 'podcast-episode': 'Epizoda podcastu',
  'podcast-series': 'Pořad', article: 'Odborný text', experiment: 'Dobrovolný experiment',
};
/** Geometrický motiv karty podle média (bez cizích obálek a plakátů). */
export const kindMotif: Record<string, string> = {
  book: 'square', film: 'circle', series: 'circles', game: 'triangle', 'podcast-episode': 'wave',
  'podcast-series': 'wave', article: 'lines', experiment: 'cross',
};
export const languageLabel: Record<string, string> = {
  cs: 'Původně česky',
  'cs-edition': 'České vydání ověřeno (katalog nebo nakladatel)',
  unverified: 'Česká dostupnost neověřena',
  'not-cs': 'Bez českého vydání',
};
/** Jazykové skupiny pro filtr: neověřená lokalizace se nikdy nepočítá jako česká. */
export const languageGroup = (s: string) => (s === 'cs' || s === 'cs-edition' ? 'cs' : s === 'not-cs' ? 'other' : 'unverified');
export const languageGroupLabel: Record<string, string> = { cs: 'Česky (ověřeno)', unverified: 'Dostupnost v češtině neověřena', other: 'Jen v jiném jazyce' };
export const metadataLabel: Record<string, string> = {
  original: 'Vlastní podnět projektu',
  pending: 'Metadata čekají na ověření',
  'source-linked': 'Připojen zdroj (nejde o úplnou kontrolu)',
  catalogue: 'Vydání ověřeno v knihovním katalogu',
};
export const audienceLabel: Record<string, string> = { public: 'Pro veřejnost', librarians: 'Pro knihovníky' };

export const itemPath = (id: string) => `/inspirace/citarna/${id}/`;
export const shelfPath = (id: string) => `/inspirace/citarna/police/${id}/`;
export const itineraryPath = (id: string) => `/inspirace/citarna/itinerare/${id}/`;
export const programAnchor = (id: string) => `/inspirace/zdroje/#${id}`;

/**
 * Police, itinerář a program se smějí zveřejnit, jen když jsou zveřejněné všechny položky, na které odkazují.
 * Při produkčním buildu porušení zastaví build; ve vývoji se vše zobrazuje.
 */
export async function gatedVisible<C extends 'shelves' | 'itineraries' | 'programs'>(name: C) {
  const items = new Map((await getCollection('culture')).map((i) => [i.id, i.data.status]));
  const all = await getCollection(name);
  const out = [] as typeof all;
  for (const e of all) {
    const d = e.data as { status: string; items?: { id: string }[]; steps?: { item?: { id: string } }[]; experiment?: { id: string } };
    const refs = [...(d.items ?? []).map((r) => r.id), ...(d.steps ?? []).flatMap((s) => (s.item ? [s.item.id] : [])), ...(d.experiment ? [d.experiment.id] : [])];
    const hidden = refs.filter((id) => !isVisible(items.get(id)) || items.get(id) === 'placeholder');
    if (!isVisible(d.status)) continue;
    if (!import.meta.env.DEV && hidden.length) throw new Error(`${name}/${e.id} je „${d.status}“, ale odkazuje na nezveřejněné položky: ${hidden.join(', ')}. Zveřejněte je, nebo ${name}/${e.id} vraťte do review.`);
    out.push(e);
  }
  return out;
}
export const cultureKinds = Object.keys(kindLabel);
