# Informační architektura a URL

Web běží pod `https://pskyrik.github.io/muzfriendly/`. Všechny cesty níže jsou relativní k této adrese a končí lomítkem.

Interní ID (`mf01`–`mf04`, `mf01-1` …) a kódy (`MF01`, `MF01.1`) se ve veřejném rozhraní (texty, nadpisy, štítky) nezobrazují. Workshopy mají veřejné adresy podle slovesa; mapování ID → adresa je v `src/lib/site.ts` (`workshopSlug`, `wsHref`, `wsLabel`). Adresy detailu nástroje a možné budoucnosti zatím ID obsahují (`/nastrojovna/mf01-1/`).

| URL | Stránka | Zdroj obsahu |
|---|---|---|
| `/` | Homepage | workshops, caseStudies, books, Hlasy mužů |
| `/proc/` | 01 Proč MužFriendly? (`#argumenty`, otázky bez snadných odpovědí, porada `#porada`) | arguments, dilemmas |
| `/porozumet/` | 02 Porozumět maskulinitám | studies, glossary, references |
| `/porozumet/studie/<id>/` | Odborná studie | studies |
| `/porozumet/glosar/` + `/<id>/` | Glosář | glossary |
| `/porozumet/bibliografie/` | Centrální bibliografie | references |
| `/hlasy-muzu/` | 03 Hlasy mužů: průzkumník 159 rozhovorů (`#otazka-1` … `#otazka-6`, `#jak-cist`, `#zkuste-to`) | `public/data/hlasy-muzu.json` |
| `/imaginace/` | 04 Imaginace: přehled čtyř workshopů | workshops |
| `/imaginace/porozumet/` | 01 / Porozumět (mf01) | workshops, kits a vazby |
| `/imaginace/navrhovat/` | 02 / Navrhovat (mf02) | totéž |
| `/imaginace/oslovovat/` | 03 / Oslovovat (mf03) | totéž |
| `/imaginace/overovat/` | 04 / Ověřovat (mf04) | totéž |
| `/imaginace/denik/` | Designový deník: kapitoly všech workshopů (`#kapitola-porozumet` …) | kits (`journal`) |
| `/nastrojovna/` | 05 Nástrojovna (`#toolkit` nástroje, `#checklisty` Zrcadlo knihovny, `#pruvodce` + Designový deník, `#prototypy` Možné budoucnosti, `#piloty`) | tools, checklists, prototypes, pilots |
| `/nastrojovna/<id>/` | Detail nástroje s interaktivním plátnem `#platno` | tools, kits (`canvases`) |
| `/nastrojovna/prototypy/<id>/` | Možná budoucnost s demonstrátorem | prototypes, kits (`demos`) |
| `/nastrojovna/piloty/<id>/` | Skutečná pilotní služba | pilots |
| `/inspirace/` | 06 Inspirace a čítárna (`/praxe/`, `/citarna/`, `/zdroje/`) | caseStudies, books, resources |
| `/projekt/` | 07 O projektu | statický text |
| `/ke-stazeni/` | Všechny dokumenty | downloads |
| `/downloads/…` | Soubory ke stažení, např. `/downloads/imaginace/porozumet/MF01_Metodika.pdf` | `public/downloads/` |

## Kotvy na stránce workshopu

Studijní cesty nahoře (`#paths-title`, záložky 210 / 60 / 30 min), dále:
`#uvod` (`#anotace`, `#cile`, `#otazky`, `#dilema`) · `#perspektivy` · `#hlasy` · `#vzdelavani` (`#prezentace`, `#facilitace`) · `#nastroje` (`#situace`, `#diskuse`) · `#budoucnosti` · `#do-praxe` (`#zrcadlo`, `#experiment`, `#hmw`, `#denik`, `#ke-stazeni`, `#zdroje`).

Krok studijní cesty (`paths.*[].ref`) může odkazovat na kotvu (`#zrcadlo`) nebo na adresu webu (`/nastrojovna/mf01-1/`).

## Přesměrování (statické stránky kompatibilní s GitHub Pages, `astro.config.mjs`)

| Stará adresa | Nová adresa |
|---|---|
| `/vyzkum/` | `/hlasy-muzu/` |
| `/akademie/` | `/imaginace/` |
| `/akademie/mf01/` … `/akademie/mf04/` | `/imaginace/porozumet/` … `/imaginace/overovat/` |

Plánováno: `/hledat/` (globální vyhledávání).
