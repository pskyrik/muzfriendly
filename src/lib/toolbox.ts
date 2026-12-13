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
