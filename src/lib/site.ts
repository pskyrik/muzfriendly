/** Globální údaje o webu a navigace. Texty patičky odpovídají povinné publicitě VISK 2. */
export const site = {
  name: 'MužFriendly knihovny',
  description:
    'Poznatky, inspirace a praktické nástroje pro knihovny, které chtějí lépe rozumět mužům a rozvíjet relevantní veřejné služby.',
  lang: 'cs',
};

export const nav = [
  { no: '01', label: 'Proč MužFriendly?', href: '/proc/' },
  { no: '02', label: 'Porozumět maskulinitám', href: '/porozumet/' },
  { no: '03', label: 'Hlasy mužů', href: '/hlasy-muzu/' },
  { no: '04', label: 'Imaginace', sub: 'workshopy', href: '/imaginace/', featured: true },
  { no: '05', label: 'Nástrojovna', href: '/nastrojovna/' },
  { no: '06', label: 'Inspirace', href: '/inspirace/' },
  { no: '07', label: 'Čítárna', sub: 'biblioterapie', href: '/citarna/', featured: true },
  { no: '08', label: 'O projektu', href: '/projekt/' },
] as const;

/** Odkaz s ohledem na base path (GitHub Pages podsložka). */
export function href(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}

/**
 * Veřejné adresy a označení workshopů.
 * Interní ID (mf01–mf04) a kódy (MF01, MF01.1) zůstávají v datech, ve veřejném rozhraní se nezobrazují.
 */
export const workshopSlug: Record<string, string> = { mf01: 'porozumet', mf02: 'navrhovat', mf03: 'oslovovat', mf04: 'overovat' };

/** Odkaz na workshop v Imaginaci, volitelně s kotvou (např. 'zrcadlo'). */
/** Tematické zaměření oddílu Hlasy mužů v jednotlivých workshopech (interpretace téhož souboru 159 záznamů). */
export const voicesFocus: Record<string, string> = {
  mf01: 'potřeby, situace a bariéry',
  mf02: 'designové příležitosti',
  mf03: 'postoje, jazyk a mentální modely',
  mf04: 'předpoklady a otázky k ověření',
};

export function wsHref(id: string, anchor?: string): string {
  return href(`/imaginace/${workshopSlug[id] ?? id}/${anchor ? '#' + anchor : ''}`);
}

/** Veřejné označení workshopu, např. „01 / Porozumět“. */
export function wsLabel(w: { number: string; verb: string }): string {
  return `${w.number} / ${w.verb}`;
}
