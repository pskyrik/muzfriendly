# Informační architektura a URL

Web běží pod `https://pskyrik.github.io/muzfriendly/`. Všechny cesty níže jsou relativní k této adrese a končí lomítkem.

Interní ID (`mf01`–`mf04`, `mf01-1` …) a kódy (`MF01`, `MF01.1`) se ve veřejném rozhraní (texty, nadpisy, štítky) nezobrazují. Workshopy mají veřejné adresy podle slovesa; mapování ID → adresa je v `src/lib/site.ts` (`workshopSlug`, `wsHref`, `wsLabel`). Nástroje a možné budoucnosti mají české adresy z pole `urlSlug` (`toolPath`, `protoPath` v `src/lib/content.ts`); staré adresy s ID přesměrují.

## Hlavní sekce (od 2026-12-13)

| Č. | V navigaci | Plný název | Adresa |
|---|---|---|---|
| 01 | Proč MužFriendly? | Proč MužFriendly? | `/proc/` |
| 02 | Porozumět maskulinitám | Porozumět maskulinitám | `/porozumet/` |
| 03 | Hlasy mužů | Hlasy mužů | `/hlasy-muzu/` |
| 04 | Imaginace | Imaginace | `/imaginace/` |
| 05 | Nástrojovna | Nástrojovna | `/nastrojovna/` |
| 06 | Inspirace | Inspirace (Knihovny mohou být i jiné.) | `/inspirace/` |
| 07 | Čítárna | Čítárna (plně Biblioterapeutická čítárna MužFriendly, v bloku O Čítárně) | `/citarna/` |
| 08 | O projektu | O projektu | `/projekt/` |

Pořadí a čísla jsou v `src/lib/site.ts` (`nav`); hlavička, mobilní menu i patička je berou odtud. Čísla v záhlaví stránek (`PageHead no`) a na titulní stránce musí odpovídat této tabulce. Inspirace a Čítárna jsou dvě samostatné sekce s jiným publikem; sdílejí data kulturních položek (`culture`) a úvodní texty v `content/inspiration/inspirace.json` (`motto`/`lead` pro Inspiraci, `citarna.motto`/`citarna.lead` pro Čítárnu).

Titulní stránka je rozdělená do tří celků: **I Porozumět světu mužů** (01–03), **II Měnit knihovny** (04–05), **III Objevovat nové možnosti** (06–07), na konci 08 O projektu.

| URL | Stránka | Zdroj obsahu |
|---|---|---|
| `/` | Titulní stránka: celky I–III a O projektu (`#part-1` … `#part-3`) | sections, evidence, overviews, dimensions, workshops, tools, caseStudies, culture, inspiration, Hlasy mužů |
| `/proc/` | 01 Proč MužFriendly? (pořadí od revize v2: `#manifest`, `#kontext`, `#co-je`, `#argumenty`, `#namitky` Časté otázky a námitky, `#dilemata` Co byste udělali vy? s `#situace-01`–`#situace-08`, `#v-cislech` Životy mužů v číslech, `#porada` Pojďme o tom mluvit, `#charta`, `#teorie-zmeny`, `#zdroje`; kotvy zachovány) | sections, perspectives, evidence, arguments, objections, dilemmas, downloads (`section: proc`) |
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
| `/nastrojovna/` | 05 Nástrojovna: rozcestník (`#pruvodce` Kde začít: Průvodce změnou, porady, 30 dní, odkaz na `#navrh-sluzby`; `#toolkit` přehled rodin a workshopů s odkazem do katalogu; `#checklisty` Zrcadlo knihovny; `#navrh-sluzby` čtyři workshopy + Designový deník; `#prototypy` Možné budoucnosti; `#piloty`) | tools, toolbox, meetings, sprints, studies, checklists, prototypes, pilots |
| `/nastrojovna/katalog/` | Katalog nástrojů, filtry v adrese: `?rodina=&workshop=&cas=&rezim=&faze=&format=&situace=` (cas: 15, 30, 60, vice; rezim: individual, team) | tools, toolbox |
| `/nastrojovna/pruvodce/` | Průvodce změnou; v adrese jen volby `?situace=&podklady=&rezim=&cas=`. Vzniká, jen když je průvodce veřejný | toolbox (guide) |
| `/nastrojovna/zrcadlo/` | Sjednocené Zrcadlo: 4 oblasti (`#mf01-checklist` …), `#plan`. Vzniká, jen když je veřejné | toolbox (mirror), checklists |
| `/nastrojovna/porady/` + `/<id>/` | Porady na 30 minut | meetings |
| `/nastrojovna/30-dni/` | Knihovna za 30 dní (`#tyden-1` … `#tyden-4`) | sprints |
| `/nastrojovna/strategie/`, `/nastrojovna/verejna-hodnota/` | Rodiny nástrojů mimo workshopy | tools (family) |
| `/nastrojovna/prirucka/` | Digitální osnova příručky (`#kapitola-1` … `#kapitola-11`) | studies (kind handbook) |
| `/nastrojovna/<urlSlug>/` | Detail nástroje s interaktivním plátnem `#platno`, např. `/nastrojovna/platno-navrhu-sluzby/` | tools, kits (`canvases`) |
| `/nastrojovna/prototypy/<urlSlug>/` | Možná budoucnost s demonstrátorem, např. `/nastrojovna/prototypy/dilna-dobrych-veci/` | prototypes, kits (`demos`) |
| `/nastrojovna/piloty/<id>/` | Skutečná pilotní služba | pilots |
| `/inspirace/` | 06 Inspirace: rozcestník (Laboratoř inspirace, Knihovna pro knihovníky) | inspiration, culture, caseStudies |
| `/inspirace/praxe/` + `/<id>/` | Laboratoř inspirace: úvod, doporučený výběr, zahraniční kolekce s filtrem (`?tema=&princip=&zeme=&typ=&q=`, více hodnot opakováním parametru, `#zahranici`), `#cesko`, `#experimenty`. Detail: O projektu, Náš návrh pro knihovny, Hranice a doloženost, zařazení, Souvisí | caseStudies, culture, inspiration (`lab`), dimensions, workshops |
| `/inspirace/zdroje/` | Knihovna pro knihovníky: literatura, podcasty, profesní organizace (`#organizace`, caseStudies s `collection: professional`), programy, metodika (`#programy`, `#program-N`, `#metodika`) | culture, caseStudies, programs, inspiration |
| `/citarna/` | 07 Čítárna: úvod, dvě vstupní brány, `#police` Tematické police, `#itinerare` Cesty příběhy, Katalog, Kurátorské studio, `#o-citarne`. Starší odkazy s parametry filtru přesměruje na katalog | culture, shelves, itineraries, inspiration |
| `/citarna/katalog/` | Katalog Čítárny, v adrese `?hledat=&police=&medium=&publikum=&jazyk=` | culture, shelves |
| `/citarna/<id>/` | Detail kulturní položky (ID z content/culture) | culture |
| `/citarna/police/<slug>/` | Tematická police (ilustrace Sketchnotes, otázka, díla, cesty, příbuzné police podle společných dimenzí) | shelves |
| `/citarna/itinerare/<id>/` | Cesta příběhy (interně itinerář), zastavení `#zastaveni-1` … | itineraries |
| `/citarna/studio/` | Kurátorské studio, Atlas péče, návrh díla (jen localStorage) | culture, inspiration |
| `/projekt/` | 08 O projektu: vizitka projektu (`#proc-muzi`, `#proc-knihovny`, `#kontakt`, `#financovani`) | statický text |
| `/sitemap.xml` | Mapa webu: všechny stránky kromě přesměrování a `noindex`, generuje se při buildu | dist |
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
| `/inspirace/citarna/` | `/citarna/` |
| `/inspirace/citarna/<id>/`, `/police/<slug>/`, `/itinerare/<id>/` | `/citarna/<id>/`, `/citarna/police/<slug>/`, `/citarna/itinerare/<id>/` |
| `/inspirace/studio/` | `/citarna/studio/` |

Přesměrování nástrojů a možných budoucností se generují z `content/` při každém buildu; v produkci jen pro obsah, který se zveřejňuje. Dynamická přesměrování Čítárny míří v konfiguraci na trasu bez base path (jinak je Astro odmítne); integrace `muzfriendly:redirect-base` doplní `/muzfriendly` do vygenerovaných stránek. Kotvy (`#police`) se při přesměrování meta refresh nepřenášejí.

Plánováno: `/hledat/` (globální vyhledávání).
