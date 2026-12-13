/**
 * Sekce 06 Inspirace a 07 Čítárna: popisky, adresy a publikační pojistky (sdílená data kulturních položek).
 * Data: kolekce culture, shelves, itineraries, programs, caseStudies, inspiration (src/content.config.ts).
 */
import sketch from './sketchnotes-citarna.json';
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
  'cs-edition': 'Vychází česky',
  unverified: '',
  'not-cs': 'Bez českého vydání',
};
/** Jazykové skupiny pro filtr: neověřená lokalizace se nikdy nepočítá jako česká. */
export const languageGroup = (s: string) => (s === 'cs' || s === 'cs-edition' ? 'cs' : 'other');
export const languageGroupLabel: Record<string, string> = { cs: 'Česky', other: 'Ostatní' };
export const metadataLabel: Record<string, string> = {
  original: 'Vlastní podnět projektu',
  pending: 'Metadata čekají na ověření',
  'source-linked': 'Připojen zdroj (nejde o úplnou kontrolu)',
  catalogue: 'Vydání ověřeno v knihovním katalogu',
};
export const audienceLabel: Record<string, string> = { public: 'Pro veřejnost', librarians: 'Pro knihovníky' };
/** Přístup k pořadu nebo epizodě; neznámý přístup se nevydává za bezplatný. */
export const accessLabel: Record<string, string> = { free: 'Zdarma', paid: 'Placené', 'preview-paid': 'Ukázka zdarma, celé placené', unknown: 'Přístup neověřen' };
export const availabilityStatusLabel: Record<string, string> = { active: 'Vychází', archive: 'Archiv (pořad skončil)', complete: 'Uzavřená série', unknown: '' };

export const itemPath = (id: string) => `/citarna/${id}/`;
export const shelfPath = (id: string) => `/citarna/police/${id}/`;
export const itineraryPath = (id: string) => `/citarna/itinerare/${id}/`;
/** Příběhy, které nás spojují: modelový scénář setkání. */
export const meetingPath = (id: string) => `/citarna/setkani/${id}/`;
export const meetingsPdf = 'citarna/pribehy-ktere-nas-spojuji-metodicke-karty.pdf';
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

/** Katalog Čítárny: všechna díla s filtry (dříve přímo na /citarna/). */
export const catalogPath = '/citarna/katalog/';

/** Ilustrace MužFriendly Sketchnotes pro Čítárnu (výběr z manifestu balíčku, viz sketchnotes-citarna.json). */
export type Art = { src: string; width: number; height: number; alt: string };
const art = sketch.assets as Record<string, Art>;
/** Ilustrace police podle jejího kódu (s07 → shelf-07-…); manifest páruje police podle pořadí. */
export const shelfArt = (code: string): Art | undefined => {
  const key = Object.keys(art).find((k) => k.startsWith(`shelf-${code.replace('s', '')}-`));
  return key ? art[key] : undefined;
};
export const citArt = (id: 'media-bookshelf' | 'media-itinerary' | 'citarna-hero'): Art | undefined => art[id];

/**
 * Vlastní náhled Čítárny (CultureArtwork): motiv média ze Sketchnotes, poměr stran podle média
 * a barevná varianta odvozená deterministicky z ID díla (stejné dílo má vždy stejný náhled).
 */
export const kindArtId: Record<string, string> = {
  book: 'media-book', film: 'media-film', series: 'media-tv-series', game: 'media-video-game',
  'podcast-episode': 'media-podcast', 'podcast-series': 'media-podcast', article: 'knowledge-evidence', experiment: 'tool-experiment',
};
export const kindArt = (kind: string): Art | undefined => art[kindArtId[kind]];
/** Poměr stran náhledu: knihy, filmy, seriály, texty a experimenty 2 : 3, podcasty 1 : 1, hry 4 : 3. */
export const artRatio = (kind: string) => (kind.startsWith('podcast') ? 'square' : kind === 'game' ? 'wide' : 'tall');
export const artVariants = ['blue', 'sky', 'paper', 'ink'] as const;
export const artVariant = (id: string) => {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619);
  return artVariants[(h >>> 0) % artVariants.length];
};
/** Délková třída názvu pro velikost písma v náhledu (dlouhé názvy se nezkracují, jen zmenší). */
export const titleSize = (title: string) => (title.length <= 16 ? 'xl' : title.length <= 30 ? 'l' : title.length <= 50 ? 'm' : title.length <= 70 ? 's' : 'xs');

/** České tvary počtu: plural(5, ['dílo', 'díla', 'děl']). */
export const plural = (n: number, [one, few, many]: [string, string, string]) => `${n} ${n === 1 ? one : n >= 2 && n <= 4 ? few : many}`;

/** Česká typografie: jednopísmenné předložky a spojky se nezalomí na konec řádku. */
export const cz = (t: string) => t.replace(/(^|\s)([AIKOSUVZaikosuvz])\s/g, '$1$2 ');
