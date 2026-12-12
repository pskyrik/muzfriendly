# Informační architektura a URL

Web běží pod `https://pskyrik.github.io/muzfriendly/`. Všechny cesty níže jsou relativní k této adrese a končí lomítkem.

Interní ID (`mf01`–`mf04`, `mf01-1` …) a kódy (`MF01`, `MF01.1`) se ve veřejném rozhraní (texty, nadpisy, štítky) nezobrazují. Workshopy mají veřejné adresy podle slovesa; mapování ID → adresa je v `src/lib/site.ts` (`workshopSlug`, `wsHref`, `wsLabel`). Nástroje a možné budoucnosti mají české adresy z pole `urlSlug` (`toolPath`, `protoPath` v `src/lib/content.ts`); staré adresy s ID přesměrují.

| URL | Stránka | Zdroj obsahu |
|---|---|---|
| `/` | Homepage | workshops, caseStudies, culture, Hlasy mužů |
| `/proc/` | 01 Proč MužFriendly? (`#manifest`, `#kontext`, `#v-cislech`, `#argumenty`, `#co-je`, `#namitky`, `#dilemata`, `#porada`, `#charta`, `#teorie-zmeny`, `#zdroje`) | sections, perspectives, evidence, arguments, objections, dilemmas, downloads (`section: proc`) |
| `/porozumet/` | 02 Porozumět maskulinitám (`#uvod`, `#poznatky`, `#definice`, `#studie`, `#dimenze` + `#dim-<slug>`, `#atlas` + `#atlas-n01`/`#atlas-e01`, `#spory` + `#spor-<slug>`, `#mosty`, `#metodologie`) | overviews, dimensions, atlas, debates, studies, glossary, annotations |
| `/porozumet/studie/<id>/` | Odborná studie (`zdrave-maskulinity`, kotvy `#kapitola-1` … `#kapitola-9`) a průvodce oborem (`muzska-studia`) | studies |
| `/porozumet/glosar/` + `/<slug>/` | Glosář (`?q=`, `?oblast=`); `/porozumet/glosar/g01/` … přesměrovává na slug | glossary |
| `/porozumet/knihovna/` | Akademická knihovna (kotva = ID zdroje) | annotations, references |
| `/porozumet/bibliografie/` | Centrální bibliografie | references |
| `/hlasy-muzu/` | 03 Hlasy mužů: průzkumník 159 rozhovorů (`#otazka-1` … `#otazka-6`, `#jak-cist`, `#zkuste-to`) | `public/data/hlasy-muzu.json` |
| `/imaginace/` | 04 Imaginace: přehled čtyř workshopů | workshops |
| `/imaginace/porozumet/` | 01 / Porozumět (mf01) | workshops, kits a vazby |
| `/imaginace/navrhovat/` | 02 / Navrhovat (mf02) | totéž |
| `/imaginace/oslovovat/` | 03 / Oslovovat (mf03) | totéž |
| `/imaginace/overovat/` | 04 / Ověřovat (mf04) | totéž |
| `/imaginace/denik/` | Designový deník: kapitoly všech workshopů (`#kapitola-porozumet` …) | kits (`journal`) |
| `/nastrojovna/` | 05 Nástrojovna (`#toolkit` nástroje, `#checklisty` Zrcadlo knihovny, `#pruvodce` + Designový deník, `#prototypy` Možné budoucnosti, `#piloty`) | tools, checklists, prototypes, pilots |
| `/nastrojovna/<urlSlug>/` | Detail nástroje s interaktivním plátnem `#platno`, např. `/nastrojovna/platno-navrhu-sluzby/` | tools, kits (`canvases`) |
| `/nastrojovna/prototypy/<urlSlug>/` | Možná budoucnost s demonstrátorem, např. `/nastrojovna/prototypy/dilna-dobrych-veci/` | prototypes, kits (`demos`) |
| `/nastrojovna/piloty/<id>/` | Skutečná pilotní služba | pilots |
| `/inspirace/` | 06 Inspirace a čítárna: rozcestník | inspiration, culture, caseStudies |
| `/inspirace/citarna/` | Čítárna (`?police=&medium=&publikum=&jazyk=`, `#police`, `#itinerare`) | culture, shelves, itineraries |
| `/inspirace/citarna/<id>/` | Detail kulturní položky (ID z content/culture) | culture |
| `/inspirace/citarna/police/<slug>/` | Tematická police | shelves |
| `/inspirace/citarna/itinerare/<id>/` | Kulturní itinerář | itineraries |
| `/inspirace/zdroje/` | Knihovna pro knihovníky (`#programy`, `#program-N`, `#metodika`) | culture, programs, inspiration |
| `/inspirace/praxe/` + `/<id>/` | Laboratoř inspirace (`#experimenty`) | caseStudies, culture |
| `/inspirace/studio/` | Kurátorské studio, Atlas péče, návrh nominace (jen localStorage) | culture, inspiration |
| `/projekt/` | 07 O projektu | statický text |
| `/ke-stazeni/` | Všechny dokumenty | downloads |
| `/downloads/…` | Soubory ke stažení, např. `/downloads/imaginace/porozumet/MF01_Metodika.pdf` | `public/downloads/` |

## Kotvy na stránce workshopu

Kromě oddílů níže: `#teorie-zmeny` (Stavitel teorie změny), `#novy-cyklus` (závěr posledního workshopu), `#prekladac` (Překladač knihovničtiny, jen pokud ho kit obsahuje), `#co-kdyby` (generátor designové imaginace, jen pokud ho kit obsahuje), `#hmw` (generátor „Jak bychom mohli…?“, jen u workshopu s vlastním polem pro výzvu nebo bez generátoru „Co kdyby…?“).


Studijní cesty nahoře (`#paths-title`, záložky 210 / 60 / 30 min), dále:
`#uvod` (`#anotace`, `#cile`, `#otazky`, `#dilema`) · `#perspektivy` · `#hlasy` · `#vzdelavani` (`#prezentace`, `#facilitace`) · `#nastroje` (`#situace`, `#diskuse`) · `#budoucnosti` · `#do-praxe` (`#zrcadlo`, `#experiment`, `#hmw`, `#denik`, `#ke-stazeni`, `#zdroje`).

Krok studijní cesty (`paths.*[].ref`) může odkazovat na kotvu (`#zrcadlo`) nebo na adresu webu. Adresu nástroje či možné budoucnosti lze psát s ID (`/nastrojovna/mf01-1/`); web ji převede na českou adresu (`resolvePath`).

## Přesměrování (statické stránky kompatibilní s GitHub Pages, `astro.config.mjs`)

| Stará adresa | Nová adresa |
|---|---|
| `/vyzkum/` | `/hlasy-muzu/` |
| `/akademie/` | `/imaginace/` |
| `/akademie/mf01/` … `/akademie/mf04/` | `/imaginace/porozumet/` … `/imaginace/overovat/` |
| `/porozumet/glosar/g01/` … `/porozumet/glosar/g50/` | `/porozumet/glosar/<slug>/` (po zveřejnění hesla) |
| `/nastrojovna/mf01-1/` … (ID nástroje) | `/nastrojovna/<urlSlug>/` |
| `/nastrojovna/prototypy/mf01-p1/` … | `/nastrojovna/prototypy/<urlSlug>/` |

Přesměrování nástrojů a možných budoucností se generují z `content/` při každém buildu; v produkci jen pro obsah, který se zveřejňuje.

Plánováno: `/hledat/` (globální vyhledávání).
