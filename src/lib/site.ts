/** Globální údaje o webu a navigace. Texty patičky odpovídají povinné publicitě VISK 2. */
export const site = {
  name: 'MužFriendly knihovny',
  description:
    'Výzkum, inspirace a praktické nástroje pro knihovny, které chtějí lépe rozumět mužům a rozvíjet relevantní veřejné služby.',
  lang: 'cs',
};

export const nav = [
  { no: '01', label: 'Proč MužFriendly?', href: '/proc/' },
  { no: '02', label: 'Porozumět maskulinitám', href: '/porozumet/' },
  { no: '03', label: 'Co říkají muži?', href: '/vyzkum/' },
  { no: '04', label: 'Akademie', href: '/akademie/' },
  { no: '05', label: 'Nástrojovna', href: '/nastrojovna/' },
  { no: '06', label: 'Inspirace a čítárna', href: '/inspirace/' },
  { no: '07', label: 'O projektu', href: '/projekt/' },
] as const;

/** Odkaz s ohledem na base path (GitHub Pages podsložka). */
export function href(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
