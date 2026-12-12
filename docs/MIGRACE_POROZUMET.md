# Migrace: 02 Porozumět maskulinitám (balíček porozumet-v1)

_2026-12-12. Zdroj: `MuzFriendly_Porozumet_Maskulinitam_Claude_v1.zip` (neutrální předávací formát). Převod: `content-inbox/porozumet-v1` → `npm run content:import`. Vše ve stavu `review` až do schválení garantem._

## Co kam patří

| Balíček | Web | Kolekce / soubor |
|---|---|---|
| master.md, paths.json, kapitola 8.5 | úvod `/porozumet/`: tři čtenářské cesty, pět poznatků, definice, pět mostů do praxe, metodologie | `overviews/porozumet.json` |
| chapter-1 … chapter-9, chapters.json | `/porozumet/studie/zdrave-maskulinity/` (kotvy `#kapitola-1` … `#kapitola-9`) | `studies/zdrave-maskulinity.md` |
| assets/Zdrave_maskulinity_studie_2_0.pdf, .docx | ke stažení (`section: porozumet`) | `downloads/porozumet-studie-pdf|docx.json`, `public/downloads/porozumet/` |
| pruvodce-puvodni.md (bez „Metodické přílohy (interní)“) | `/porozumet/studie/muzska-studia/` | `studies/muzska-studia.md` (`kind: guide`) |
| glossary.json (g01–g50) | `/porozumet/glosar/<slug>/` | `glossary/<slug>.md` |
| dimensions.json (d01–d08) | `/porozumet/#dimenze` (karty `#dim-<slug>`) | `dimensions/<slug>.json` |
| debates.json (deb1–deb6) | `/porozumet/#spory` (`#spor-<slug>`) | `debates/<slug>.json` |
| atlas.json (18 uzlů, 20 vztahů) | `/porozumet/#atlas` (`#atlas-n01`, `#atlas-e01`) | `atlas/porozumet.json` (ID uzlů a vztahů beze změny) |
| academic-library.json (16) | `/porozumet/knihovna/` (kotva = ID zdroje) | `annotations/<id zdroje>.json` |
| references.json (59) | centrální bibliografie | `bibliography/<id>.json` |
| review/, README_CLAUDE.md, manifest.json | nepřevádí se | – |

Pole `access: "ověřit před publikací"` v academic-library.json je pracovní poznámka; nepřevádí se. Odkaz `project` (autorská syntéza) není bibliografický záznam: v datech je `projectSource: true` a web píše „autorská syntéza projektu“.

## Glosář g01–g50

Stará adresa `/porozumet/glosar/gNN/` přesměrovává na slug (`codeRedirects` v astro.config.mjs; v produkci až po zveřejnění hesla). Kód je v poli `code`.

| Kód | Slug | Heslo |
|---|---|---|
| g01 | `maskulinita` | Maskulinita |
| g02 | `pluralita-maskulinit` | Pluralita maskulinit |
| g03 | `hegemonni-maskulinita` | Hegemonní maskulinita |
| g04 | `komplicitni-podrizene-a-marginalizovane-maskulinity` | Komplicitní, podřízené a marginalizované maskulinity |
| g05 | `hegemonie-muzu` | Hegemonie mužů |
| g06 | `genderovy-rad` | Genderový řád |
| g07 | `doing-gender` | Doing gender |
| g08 | `intersekcionalita` | Intersekcionalita |
| g09 | `kriticka-studia-muzu-a-maskulinit` | Kritická studia mužů a maskulinit |
| g10 | `zdrave-maskulinity` | Zdravé maskulinity |
| g11 | `mozaikove-maskulinity` | Mozaikové maskulinity |
| g12 | `pozitivni-maskulinita` | Pozitivní maskulinita |
| g13 | `pecujici-maskulinity` | Pečující maskulinity |
| g14 | `inkluzivni-maskulinita` | Inkluzivní maskulinita |
| g15 | `hybridni-maskulinity` | Hybridní maskulinity |
| g16 | `toxicka-maskulinita` | Toxická maskulinita |
| g17 | `prekerni-muzstvi` | Prekérní mužství |
| g18 | `napeti-genderovych-roli` | Napětí genderových rolí |
| g19 | `konflikt-genderovych-roli` | Konflikt genderových rolí |
| g20 | `konformita-k-maskulinnim-normam` | Konformita k maskulinním normám |
| g21 | `restriktivni-genderove-normy` | Restriktivní genderové normy |
| g22 | `vyhledavani-pomoci` | Vyhledávání pomoci |
| g23 | `analyticka-individualizace` | Analytická individualizace |
| g24 | `relacne-kulturni-teorie` | Relačně-kulturní teorie |
| g25 | `socialni-izolace-vs-osamelost` | Sociální izolace vs. osamělost |
| g26 | `socialni-infrastruktura` | Sociální infrastruktura |
| g27 | `treti-misto` | Třetí místo |
| g28 | `genderove-citlivy-pristup` | Genderově citlivý přístup |
| g29 | `genderove-transformativni-pristup` | Genderově transformativní přístup |
| g30 | `mens-sheds` | Men’s Sheds |
| g31 | `muzfriendly-instituce` | MužFriendly instituce |
| g32 | `everyday-life-information-seeking` | Everyday Life Information Seeking |
| g33 | `sense-making` | Sense-Making |
| g34 | `information-grounds` | Information Grounds |
| g35 | `informacni-chudoba` | Informační chudoba |
| g36 | `vyhybani-se-informacim` | Vyhýbání se informacím |
| g37 | `informacni-praktiky` | Informační praktiky |
| g38 | `informacni-bariery` | Informační bariéry |
| g39 | `zivotni-draha` | Životní dráha |
| g40 | `zivotni-tranzice` | Životní tranzice |
| g41 | `stredni-vek` | Střední věk |
| g42 | `generativita` | Generativita |
| g43 | `socialni-kapital` | Sociální kapitál |
| g44 | `slabe-vazby` | Slabé vazby |
| g45 | `nizkointenzivni-mista-setkavani` | Nízkointenzivní místa setkávání |
| g46 | `wellbeing` | Wellbeing |
| g47 | `pocit-sounalezitosti` | Pocit sounáležitosti |
| g48 | `pristup-schopnosti` | Přístup schopností |
| g49 | `participativni-design` | Participativní design |
| g50 | `spolutvorba` | Spolutvorba |

## Dimenze d01–d08 a spory deb1–deb6

| Kód | Slug | Název |
|---|---|---|
| d01 | `sebepoznani-a-autenticita` | Sebepoznání a autenticita |
| d02 | `emocni-kompetence` | Emoční kompetence |
| d03 | `pece-o-sebe-a-zdravi` | Péče o sebe a zdraví |
| d04 | `vztahy-a-vzajemnost` | Vztahy a vzájemnost |
| d05 | `odpovednost-a-respekt` | Odpovědnost a respekt |
| d06 | `komunita-a-sounalezitost` | Komunita a sounáležitost |
| d07 | `flexibilita-identity` | Flexibilita identity |
| d08 | `smysl-a-rozvoj` | Smysl a rozvoj |
| deb1 | `jsou-tradicni-normy-skodlive` | Jsou tradiční normy škodlivé? |
| deb2 | `toxicke-a-zdrave-maskulinity` | Toxické a zdravé maskulinity? |
| deb3 | `staci-zmenit-postoje-k-peci` | Stačí změnit postoje k péči? |
| deb4 | `jsou-muzi-v-krizi` | Jsou muži v krizi? |
| deb5 | `funguji-komunitni-programy` | Fungují komunitní programy? |
| deb6 | `je-problem-v-muzich-nebo-institucich` | Je problém v mužích, nebo institucích? |

## Bibliografie: ID balíčku → registr

Deduplikace podle DOI, jinak podle prvního autora a roku (ne podle názvu). „existující“ = záznam už v registru, nic se nepřepisuje.

| ID v balíčku | ID v registru | Stav | Ověření metadat |
|---|---|---|---|
| aabo2010 | `aabo-2010` | existující | ověřeno (crossref) |
| addis2003 | `addis-2003` | nový | ověřeno (crossref) |
| americanpsychologicalassociation2018 | `apa-2018` | nový | neověřeno |
| anderson2009 | `anderson-2009` | nový | ověřeno (katalog) |
| audunson2005 | `audunson-2005` | nový | ověřeno (crossref) |
| bridges2014 | `bridges-2014` | nový | ověřeno (crossref) |
| brod1987 | `brod-1987` | nový | ověřeno (katalog) |
| chatman1996 | `chatman-1996` | nový | ověřeno (crossref) |
| connell1987 | `connell-1987` | nový | ověřeno (katalog) |
| connell1995 | `connell-1995` | existující | ověřeno (katalog) |
| connell2005 | `connell-messerschmidt-2005` | existující | ověřeno (crossref) |
| crenshaw1989 | `crenshaw-1989` | existující | ověřeno (vydavatel) |
| departmentforculture2025 | `dcms-ipsos-2025` | existující | ověřeno (vydavatel) |
| dervin1998 | `dervin-1998` | nový | ověřeno (crossref) |
| dibianca2022 | `di-bianca-2022` | nový | ověřeno (crossref) |
| elder1998 | `elder-1998` | nový | ověřeno (crossref) |
| elliott2016 | `elliott-2016` | existující | ověřeno (crossref) |
| erikson1950 | `erikson-1950` | nový | ověřeno (katalog) |
| eskstatistickad2026a | `csu-sebevrazdy` | existující | ověřeno (vydavatel) |
| eskstatistickad2026b | `csu-nadeje-doziti` | existující | ověřeno (vydavatel) |
| foettinger2022 | `foettinger-2022` | existující | ověřeno (crossref) |
| galdas2023 | `galdas-2023` | existující | ověřeno (crossref) |
| galdas2026 | `galdas-2026` | nový | ověřeno (crossref) |
| gater2026 | `gater-2026` | nový | ověřeno (crossref) |
| granovetter1973 | `granovetter-1973` | existující | ověřeno (crossref) |
| griffith2022 | `griffith-2022` | nový | ověřeno (crossref) |
| harrington2021 | `harrington-2021` | nový | ověřeno (crossref) |
| hearn2004 | `hearn-2004` | nový | ověřeno (crossref) |
| heise2019 | `heise-2019` | nový | ověřeno (crossref) |
| holtlunstad2015 | `holt-lunstad-2015` | existující | ověřeno (crossref) |
| iflaunesco2022 | `ifla-unesco-2022` | existující | ověřeno (vydavatel) |
| klinenberg2018 | `klinenberg-2018` | existující | ověřeno (vydavatel) |
| lachman2015 | `lachman-2015` | existující | ověřeno (crossref) |
| lenstra2026 | `lenstra-2026` | existující | ověřeno (crossref) |
| maes2019 | `maes-2019` | existující | ověřeno (crossref) |
| mahalik2003 | `mahalik-2003` | nový | ověřeno (crossref) |
| mdov2025 | `smidova-2025` | nový | ověřeno (vydavatel) |
| oldenburg1989 | `oldenburg-1989` | nový | ověřeno (katalog) |
| oneil2008 | `oneil-2008` | nový | ověřeno (crossref) |
| pettigrew1999 | `pettigrew-1999` | nový | ověřeno (crossref) |
| pleck1981 | `pleck-1981` | nový | ověřeno (katalog) |
| putnam2000 | `putnam-2000` | nový | ověřeno (katalog) |
| ralph2020 | `ralph-2020` | nový | neověřeno (autoři v Crossref: VicHealth) |
| roberts2024 | `roberts-2024` | nový | ověřeno (crossref) |
| sanders2008 | `sanders-2008` | existující | ověřeno (crossref) |
| savolainen1995 | `savolainen-1995` | existující | ověřeno (crossref) |
| savolainen2008 | `savolainen-2008` | nový | ověřeno (katalog) |
| scambor2014 | `scambor-2014` | nový | ověřeno (crossref) |
| seidler2016 | `seidler-2016` | existující | ověřeno (crossref) |
| sen1999 | `sen-1999` | nový | ověřeno (katalog) |
| sweeny2010 | `sweeny-2010` | nový | ověřeno (crossref) |
| trvnek2024 | `travnicek-2024` | existující | ověřeno (vydavatel) |
| vandello2013 | `vandello-2013` | nový | ověřeno (crossref) |
| waling2019 | `waling-2019` | nový | ověřeno (crossref) |
| west1987 | `west-1987` | nový | ověřeno (crossref) |
| wilson2022 | `wilson-2022` | nový | ověřeno (crossref) |
| wojnicka2025 | `wojnicka-2025` | nový | ověřeno (crossref) |
| wong2017 | `wong-2017` | existující | ověřeno (crossref) |
| project | – (`projectSource: true`) | – | autorská syntéza |

## Úpravy textu oproti balíčku

| Místo | Původně | Nyní | Důvod |
|---|---|---|---|
| Studie, kap. 2 | „…výzkum uvádí také častější poslech audioknih mezi muži.“ | věta vypuštěna | Trávníček (2024) uvádí jen celkový nárůst e-knih a audioknih, ne rozdíl mezi muži a ženami. |
| Studie, kap. 5 | Wojnicka a de Boise: „54 článků z let 2016–2024“ | „54 recenzovaných článků publikovaných od roku 2016“ | abstrakt uvádí „since 2016“, konec období neuvádí. |
| Studie, kap. 5 | Gater: „Programy … podle něj postrádají dlouhodobé evaluace a intersekcionální perspektivu.“ | „Shrnuje přehledy, podle nichž programům … chybějí robustní dlouhodobé evaluace, a zdůrazňuje význam intersekcionality a místa.“ | v článku jde o shrnutí citovaných přehledů. |
| Průvodce | tabulky Pandoc, interní příloha | tabulky Markdown, příloha vynechána | formát webu, interní obsah. |

PDF a DOCX studie obsahují původní znění (audioknihy, „2016–2024“), proto zůstávají ve stavu review do opravy.

## Nová schémata (src/content.config.ts)

- `glossary`: + code, english, limitation, library, origin, projectSource, theoryCards (vazba na perspektivy Imaginace).
- `studies`: + docx, kind (study | guide), note, chapters[{id, title}].
- nové kolekce `dimensions`, `debates`, `atlas`, `annotations`, `overviews`; `downloads.section` + `porozumet`; sdílený enum `bookCategory` (pozdější migrace Inspirace ho nahradila policemi, viz MIGRACE_INSPIRACE.md).
