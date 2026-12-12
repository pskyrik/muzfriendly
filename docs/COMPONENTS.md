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
| Záložky cest | v `src/pages/imaginace/[slug].astro` | WAI-ARIA tabs 210/60/30 min |
| Filtry | Nástrojovna, glosář, zdroje | klientský filtr bez závislostí |

## Hotové (Imaginace, `src/components/imaginace/`)

Mirror (Zrcadlo knihovny), SituationCards, DiscussionCards, Canvas (plátna nástrojů), Journal (Designový deník), HmwGenerator, ListeningDemo, LifeSituationsDemo, ServiceExplorerDemo, CampaignExplorerDemo, OutreachExplorerDemo, IdeaGenerator („Co kdyby…?“), Translator (Překladač knihovničtiny), TheoryOfChangeBuilder, PulseExplorerDemo, ImpactMapDemo, WorkshopMotif. Popis, třídy a úložiště v [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md#interaktivní-prvky-imaginace-srccomponentsimaginace). Sdílené funkce (localStorage, kopírování, stažení .md) v `src/scripts/local.ts`. Data čtou z kolekce `kits` (viz CONTENT_SCHEMA.md).

## Hotové (sekce Proč MužFriendly?, `src/components/proc/`)

ArgumentPicker (10 PROČ s výběrem tří), EvidenceCards (Mužství v číslech), DilemmaDeck (Otázky bez snadných odpovědí). Opakovaně použité: Canvas (s volbou `consent`), Claim, SectionHead, PageHead, Placeholder, StatusBadge, WorkshopMotif. Citace: `citation()` a `shortCite()` v `src/lib/content.ts`.

## Hotové (sekce Porozumět maskulinitám, `src/components/porozumet/`)

DimensionWheel (osm dimenzí: kruh osmi stejných výsečí + seznam, šipky, „zobrazit všechny“, bez skóre), ConceptAtlas (atlas: vrstvy, čtyři typy vztahů odlišené barvou, čarou i textem, filtr vrstev, detail uzlu a vztahu, textová alternativa v tabulce). Glosář: hledání bez diakritiky, filtr oblastí v adrese (`?q=`, `?oblast=`). Akademická knihovna: filtr typu a kopírování citace (`copyText`). Opakovaně použité: Claim, SectionHead, PageHead, Placeholder, StatusBadge, `citation()`/`shortCite()`.

## Hotové (sekce Inspirace a čítárna)

CultureCard (`src/components/inspirace/`), stránky čítárny, police, itineráře, knihovny pro knihovníky, laboratoře a Kurátorského studia (`src/pages/inspirace/`). Pomocné funkce a publikační pojistka `gatedVisible` v `src/lib/inspirace.ts`; `downloadJson` v `src/scripts/local.ts`; rozbalení `<details>` při tisku v `src/scripts/print-details.ts`.

## Plánované

- **Argumentační karty 10 PROČ**: výběr, seskupení, tisk.
- **Další typy demonstrátorů** podle možných budoucností workshopů Navrhovat, Oslovovat a Ověřovat.
- **Globální vyhledávání**: Pagefind (statický index, bez serveru).
