/**
 * Společný slovník situací Nástrojovny (content/toolbox/nastrojovna.json → situations).
 * Jediný zdroj pro nástroje, později i pro porady, Průvodce změnou a filtr katalogu.
 * Neznámé ID situace u nástroje zastaví build.
 */
import { getEntry, getCollection } from 'astro:content';

export async function situations() {
  const tb = await getEntry('toolbox', 'nastrojovna');
  const list = tb?.data.situations ?? [];
  const ids = new Set(list.map((s) => s.id));
  if (ids.size !== list.length) throw new Error('toolbox: duplicitní ID situace');
  for (const t of await getCollection('tools')) {
    const bad = t.data.situations.filter((s) => !ids.has(s));
    if (bad.length) throw new Error(`Nástroj ${t.id}: neznámá situace ${bad.join(', ')} (doplňte ji do content/toolbox/nastrojovna.json)`);
  }
  return { list, label: Object.fromEntries(list.map((s) => [s.id, s.label])) as Record<string, string> };
}

/** Rodiny nástrojů: workshopy Imaginace a tři rodiny mimo workshopy (filtr katalogu). */
export const families: Record<string, { label: string; href?: string }> = {
  imaginace: { label: 'Workshopy Imaginace' },
  strategie: { label: 'Strategie a rozvoj', href: '/nastrojovna/strategie/' },
  'verejna-hodnota': { label: 'Veřejná hodnota', href: '/nastrojovna/verejna-hodnota/' },
  kuratorstvi: { label: 'Kurátorství' },
};
export const familyOf = (t: { data: { family?: string } }) => t.data.family ?? 'imaginace';

/** Celý objekt toolbox (situace, úvod, průvodce, zrcadlo). */
export async function toolbox() {
  const tb = await getEntry('toolbox', 'nastrojovna');
  if (!tb) throw new Error('chybí content/toolbox/nastrojovna.json');
  return tb.data;
}

/** Cesta k cíli doporučení (nástroj, porada, oblast Zrcadla). */
export async function targetInfo() {
  const { visible, isVisible, toolPath } = await import('./content');
  /** kind: typ cíle pro text odkazu; time a mode se ve výsledku průvodce zobrazují odděleně. */
  const out: Record<string, { title: string; href: string; kind: 'tool' | 'meeting' | 'mirror'; time: string; mode: string }> = {};
  for (const t of await visible('tools')) out[`tool:${t.id}`] = { title: t.data.title, href: toolPath(t), kind: 'tool', time: t.data.minutes ? `${t.data.minutes} min` : '', mode: t.data.mode.map((m) => (m === 'team' ? 'tým' : 'jednotlivec')).join(', ') };
  for (const m of await visible('meetings')) out[`meeting:${m.id}`] = { title: m.data.title, href: `/nastrojovna/porady/${m.id}/`, kind: 'meeting', time: '30 min', mode: 'porada týmu' };
  const tb = await toolbox();
  if (tb.mirror && isVisible(tb.mirror.status)) for (const a of tb.mirror.areas) out[`mirror:${a.checklist.id}`] = { title: `${tb.mirror.title}: ${a.label}`, href: `/nastrojovna/zrcadlo/#${a.checklist.id}`, kind: 'mirror', time: '10 otázek', mode: 'jednotlivec nebo tým' };
  return out;
}
