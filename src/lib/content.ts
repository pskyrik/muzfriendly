import { getCollection, type CollectionKey } from 'astro:content';
import { wsHref, wsLabel } from './site';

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

/** Úplná citace bibliografického záznamu jako prostý text (pro export a tisk). */
export function citation(r: { data: { authors: string[]; year: number | string; title: string; container?: string; publisher?: string; doi?: string; url?: string } }): string {
  const d = r.data;
  const where = d.container ?? d.publisher;
  const link = d.doi ? `https://doi.org/${d.doi}` : d.url;
  const end = /[.?!]$/.test(d.title) ? '' : '.';
  return `${d.authors.join(', ')} (${d.year === 'n.d.' ? 'b. d.' : d.year}). ${d.title}${end}${where ? ` ${where}.` : ''}${link ? ` ${link}` : ''}`;
}

/** Krátká citace autor–rok. */
export function shortCite(r: { data: { authors: string[]; year: number | string } }): string {
  const a = r.data.authors;
  const surname = (n: string) => (n.includes(' ') && !/[úÚ]řad|Office|Institute|IFLA|UNESCO|DCMS|Ipsos/.test(n) ? n.split(' ').slice(-1)[0] : n);
  const who = a.length > 2 ? `${surname(a[0])} et al.` : a.map(surname).join(' a ');
  return `${who} (${r.data.year === 'n.d.' ? 'b. d.' : r.data.year})`;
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
  normative: 'Normativní argument',
  method: 'Metodologický princip',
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

/* ------------------------------------------------------------------ */
/* Veřejné adresy nástrojů a možných budoucností                       */
/* ------------------------------------------------------------------ */

type Sluggable = { id: string; data: { urlSlug?: string } };

/** Adresa detailu nástroje: srozumitelný český slug, záložně interní ID. */
export const toolPath = (t: Sluggable) => `/nastrojovna/${t.data.urlSlug ?? t.id}/`;
/** Adresa detailu možné budoucnosti. */
export const protoPath = (p: Sluggable) => `/nastrojovna/prototypy/${p.data.urlSlug ?? p.id}/`;

/**
 * Převede odkaz z obsahu na veřejnou adresu. Obsah smí na nástroj či možnou budoucnost
 * odkazovat interním ID (`/nastrojovna/mf02-1/`, `/nastrojovna/prototypy/mf02-p1/`);
 * web ho přeloží na český slug. Ostatní adresy vrací beze změny.
 */
export async function resolvePath(ref: string): Promise<string> {
  const m = ref.match(/^\/nastrojovna\/(?:(prototypy)\/)?(mf0[1-4]-[a-z0-9]+)\/?(#.*)?$/);
  if (!m) return ref;
  const [, proto, id, anchor = ''] = m;
  const all = await getCollection(proto ? 'prototypes' : 'tools');
  const e = all.find((x) => x.id === id);
  if (!e) return ref;
  return (proto ? protoPath(e) : toolPath(e)) + anchor;
}

/* ------------------------------------------------------------------ */
/* Designový deník                                                      */
/* ------------------------------------------------------------------ */

/**
 * Kapitoly Designového deníku pro komponentu Journal. Pole s `from` dostane popisek zdroje
 * (kapitola a otázka), aby uživatel věděl, odkud se text převzal.
 */
export async function journalChapters(only?: string) {
  const workshops = await allWorkshops();
  const kits = (await getCollection('kits')).filter((k) => isVisible(k.data.status));
  const kitOf = (id: string) => kits.find((k) => k.data.workshop.id === id);
  return workshops
    .filter((w) => !only || w.id === only)
    .map((w) => {
      const fields = kitOf(w.id)?.data.journal ?? [];
      return {
        ws: w.id,
        label: wsLabel(w.data),
        title: w.data.title,
        href: wsHref(w.id, 'denik'),
        open: isVisible(w.data.status) && fields.length > 0,
        fields: fields.map((f) => {
          const pairs = !f.from ? [] : f.from.sources ?? (f.from.fields ?? [f.from.field!]).map((field) => ({ workshop: f.from!.workshop!, field }));
          const resolved = pairs.map((s) => {
            const w = workshops.find((x) => x.id === s.workshop);
            const q = kitOf(s.workshop)?.data.journal.find((x) => x.id === s.field);
            return w && q ? { workshop: s.workshop, field: s.field, chapter: wsLabel(w.data), label: q.label } : undefined;
          });
          const ok = f.from && resolved.length > 0 && resolved.every(Boolean);
          const srcs = resolved.filter((x) => x !== undefined);
          const chapters = [...new Set(srcs.map((s) => s.chapter))];
          return {
            id: f.id,
            label: f.label,
            prompt: f.prompt,
            from: ok
              ? {
                  sources: srcs.map(({ workshop, field, label }) => ({ workshop, field, label })),
                  confirm: f.from!.confirm,
                  chapterLabel: chapters.join(' a '),
                  where: `${chapters.length > 1 ? 'kapitol' : 'kapitoly'} ${chapters.join(' a ')} (pole „${srcs.map((s) => s.label).join('“, „')}“)`,
                }
              : undefined,
          };
        }),
      };
    });
}
