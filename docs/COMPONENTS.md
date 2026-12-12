# Komponenty

## Hotové (1. fáze)

| Komponenta | Soubor | Použití |
|---|---|---|
| BaseLayout | `src/layouts/BaseLayout.astro` | HTML kostra, SEO metadata, skip link, akcent stránky (`accent`) |
| Header | `src/components/Header.astro` | logotyp, hlavní navigace (7 oblastí), mobilní menu (Esc zavírá) |
| Footer | `src/components/Footer.astro` | povinná publicita VISK 2, navigace, instituce |
| PageHead | `src/components/PageHead.astro` | záhlaví obsahové stránky (číslo oblasti, titul, perex) |
| SectionHead | `src/components/SectionHead.astro` | asymetrické záhlaví sekce |
| Placeholder | `src/components/Placeholder.astro` | jasně označená připravovaná pozice (`source` = odkud obsah přijde) |
| StatusBadge | `src/components/StatusBadge.astro` | publikační stav / stav ověření |
| Claim | `src/components/Claim.astro` | typ obsahového tvrzení (6 typů) |
| BarChart | `src/components/research/BarChart.astro` | přístupný graf + skrytá tabulka; povinně n, jmenovatel, zdroj, metoda |
| Záložky cest | v `src/pages/akademie/[id].astro` | WAI-ARIA tabs 210/60/30 min |
| Filtry | Nástrojovna, glosář, zdroje | klientský filtr bez závislostí |

## Plánované (2. fáze)

Komponenty jako ostrovy (Astro islands, vanilla TS nebo Preact):

- **Checklist Engine**: data z `checklists/*.json`, odpovědi ano/částečně/zatím ne/nevíme, výstup doporučení, uložení v localStorage, tisk.
- **Diskusní karty**: postupné procházení / náhodný výběr.
- **Argumentační karty 10 PROČ**: výběr, seskupení, tisk.
- **Karty dilemat**: bez vyhodnocování.
- **HMW generátor**: 4 kroky → editovatelná otázka „Jak bychom mohli…?“.
- **Canvas Engine**: jedna konfigurovatelná komponenta řízená JSON definicí (pole, sloupce, typy) pro všech 20 nástrojů; localStorage, tisk.
- **Design Passport**: více passportů, autosave, export/import JSON, tisk, kopírování, smazání, upozornění na nesynchronizovaná data.
- **Prototypové demonstrátory**: např. rozcestník „Knihovna v životních změnách“.
- **Globální vyhledávání**: Pagefind (statický index, bez serveru).
