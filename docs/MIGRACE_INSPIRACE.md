# Migrace sekce 06 Inspirace a čítárna (balíček inspirace-claude-v1)

Datum: 2026-12-12 · větev `inspirace/migrace-v1` · stav všeho obsahu: **review** (nic nezveřejněno).

Balíček `MuzFriendly_Inspirace_Claude_v1.zip` obsahuje návrhový kontrakt `data/*.json` (ne přímý import do Astro). Převod provedl skript do `content-inbox/inspirace-v1` (151 objektů), import standardně přes `npm run content:import`. Interní `review/AUDIT.md` a `README_CLAUDE.md` nejsou v repozitáři; soubory z `assets/` nejsou převzaté (viz níže).

## 1. Změny schématu (src/content.config.ts)

| Dříve | Nyní | Poznámka |
|---|---|---|
| `books` (`content/reading-room`, jedna `category` z 9 okruhů) | **`culture`** (`content/culture`) | jednotná kolekce: kniha, film, seriál, hra, epizoda podcastu, pořad, odborný text, dobrovolný experiment. Obě původní kolekce byly prázdné, žádné veřejné ID se neztrácí. |
| `resources` (`content/resources`, omezený `kind`) | `culture` | zdroje pro knihovníky = položky s `audiences: ["librarians"]`; odborné studie zůstávají v `references` (pole `culture.reference` dílo s bibliografií propojí). |
| `bookCategory` (9 okruhů), `dimensions.readingRoom` | **`shelves`** (14 polic) | dimenze teď vedou na police, které je uvádějí (`shelves.dimensions`); pole `readingRoom` z dimenzí odstraněno. |
| – | **`itineraries`**, **`programs`** | itinerář = volitelné kroky po týdnech; program = návrh setkání, vždy `validation: concept`. |
| `caseStudies` | `caseStudies` + `transfer`, `evidence`, `linkStatus`, `activity`, `checked` | projekty Laboratoře inspirace; adresy `/inspirace/praxe/<id>/` zůstávají. |
| – | **`inspiration`** (`content/inspiration/inspirace.json`) | motto, úvod, popisy čtyř částí, metodika kurátorství, osm polí plátna, šest oblastí atlasu péče, upozornění k nominaci. |
| `claimType` | + `interpretation` | „Kurátorská interpretace“; vizuálně silný světle modrý okraj, vždy s textovým štítkem. |

Nové výčty: `cultureKind`, `metadataStatus` (`original`, `pending`, `source-linked` = jen připojený zdroj, `catalogue` = vydání ověřeno v katalogu), `languageStatus` (`cs`, `cs-edition`, `unverified`, `not-cs`). Neověřená lokalizace se nikdy nezobrazuje jako česká dostupnost (filtr ji řadí do skupiny „Dostupnost v češtině neověřena“).

Pojistka publikace (`src/lib/inspirace.ts`, `gatedVisible`): police, itinerář nebo program ve stavu `published`, který odkazuje na nezveřejněnou položku, **zastaví produkční build**. Ověřeno pokusem (police `kdo-vlastne-jsem` přepnutá na published → build skončil chybou).

## 2. Trasy

| Adresa | Stav | Obsah |
|---|---|---|
| `/inspirace/` | zachována, přepsána | rozcestník (motto, úvod, 4 části s počtem zveřejněných položek) |
| `/inspirace/citarna/` | zachována (soubor `citarna.astro` → `citarna/index.astro`) | počet zveřejněných položek, filtr téma × médium × publikum × jazyk (`?police=&medium=&publikum=&jazyk=`), police, itineráře, rozbalovací metodická vrstva |
| `/inspirace/citarna/<id>/` | nová | detail položky; ID = ID z balíčku (stabilní slug) |
| `/inspirace/citarna/police/<slug>/` | nová | police |
| `/inspirace/citarna/itinerare/<id>/` | nová | itinerář |
| `/inspirace/zdroje/` | zachována, přepsána | knihovna pro knihovníky: četba, pořady a epizody, `#programy` (kotvy `#program-1` … `#program-14`), `#metodika` |
| `/inspirace/praxe/`, `/inspirace/praxe/<id>/` | zachovány | laboratoř: projekty, `#experimenty`, odkaz do studia |
| `/inspirace/studio/` | nová | Kurátorské studio, Atlas péče, návrh nominace |

Staré kotvy `/inspirace/citarna/#identita` apod. (9 okruhů) zanikly; odkazovala na ně jen nezveřejněná sekce Porozumět (dimenze), která teď vede na police. Přesměrování adres nebylo potřeba: žádná dosavadní adresa nezaniká.

## 3. Mapování ID

Police (`data/shelves.json` id 1–14 → slug, kód `s01`–`s14`); dimenze 1–8 → existující `d01`–`d08`:

| Č. | ID police | Název | Dimenze | Položky |
|---|---|---|---|---|
| 1 | `kdo-vlastne-jsem` | Kdo vlastně jsem? | sebepoznani-a-autenticita, flexibilita-identity | 6 |
| 2 | `co-citim-a-co-s-tim` | Co cítím a co s tím? | emocni-kompetence, sebepoznani-a-autenticita | 7 |
| 3 | `mit-nekoho-komu-zavolam` | Mít někoho, komu zavolám | vztahy-a-vzajemnost, komunita-a-sounalezitost | 6 |
| 4 | `byt-tatou` | Být tátou | vztahy-a-vzajemnost, odpovednost-a-respekt | 7 |
| 5 | `domov-tvorime-spolecne` | Domov tvoříme společně | odpovednost-a-respekt, vztahy-a-vzajemnost | 7 |
| 6 | `byt-spolu` | Být spolu | vztahy-a-vzajemnost, emocni-kompetence | 6 |
| 7 | `sila-bez-ublizovani` | Síla bez ubližování | odpovednost-a-respekt, emocni-kompetence | 6 |
| 8 | `nemusim-vsechno-zvladnout-sam` | Nemusím všechno zvládnout sám | pece-o-sebe-a-zdravi, vztahy-a-vzajemnost | 6 |
| 9 | `kdyz-se-zivot-zmeni` | Když se život změní | flexibilita-identity, sebepoznani-a-autenticita | 6 |
| 10 | `zivot-neni-jen-prace` | Život není jen práce | smysl-a-rozvoj, pece-o-sebe-a-zdravi | 9 |
| 11 | `mam-co-nabidnout` | Mám co nabídnout | komunita-a-sounalezitost, smysl-a-rozvoj | 5 |
| 12 | `umeni-starnout` | Umění stárnout | flexibilita-identity, smysl-a-rozvoj | 6 |
| 13 | `jakymi-muzi-budou-nasi-synove` | Jakými muži budou naši synové? | odpovednost-a-respekt, flexibilita-identity | 7 |
| 14 | `muzstvi-jinak` | Mužství jinak | sebepoznani-a-autenticita, odpovednost-a-respekt | 7 |

Itineráře (ID beze změny, `shelf` číslo → slug):

| ID | Název | Police | Kroků |
|---|---|---|---|
| `co-zustane-po-mne` | Co zůstane po mně | `mam-co-nabidnout` | 4 |
| `druha-polovina-zivota` | Druhá polovina života | `umeni-starnout` | 4 |
| `jak-se-hadat-a-neznicit-vztah` | Jak se hádat a nezničit vztah | `byt-spolu` | 4 |
| `odvaha-nebyt-silny` | Odvaha nebýt silný | `co-citim-a-co-s-tim` | 4 |
| `pece-neni-pomoc-nekomu-jinemu` | Péče není pomoc někomu jinému | `domov-tvorime-spolecne` | 4 |
| `pratelstvi-neni-samozrejmost` | Přátelství není samozřejmost | `mit-nekoho-komu-zavolam` | 4 |
| `tata-kterym-chci-byt` | Táta, kterým chci být | `byt-tatou` | 4 |
| `zivot-mimo-vykon` | Život mimo výkon | `zivot-neni-jen-prace` | 4 |

Programy `program-1` … `program-14`: ID beze změny, `shelf` → slug, `itemIds` → `items`, `experimentId` → `experiment`, doplněno `validation: concept`.

Kulturní položky (ID z `data/items.json` beze změny; 5 nových z `data/librarians.json`). Souhrn: 101 položek; metadata {"catalogue":37,"pending":36,"source-linked":14,"original":14}; jazyk {"cs-edition":30,"unverified":41,"cs":30}.

| ID | Médium | Název | Metadata | Jazyk | Vydání / zdroj |
|---|---|---|---|---|---|
| `promeny-muzu-a-setrvalost-muzstvi-article` | text | Proměny mužů a setrvalost mužství | zdroj připojen | původně česky | Masarykova univerzita |
| `a-presto-rici-zivotu-ano-book` | kniha | A přesto říci životu ano | katalog | české vydání ověřeno | Karmelitánské nakladatelství, 2018, 978-80-7566-022-0 |
| `cesta-book` | kniha | Cesta | katalog | české vydání ověřeno | Argo, 2019, 9788025728673 |
| `co-by-muj-syn-mel-vedet-o-svete-book` | kniha | Co by můj syn měl vědět o světě | katalog | české vydání ověřeno | Host, 2017, 978-80-7577-122-3 |
| `ctyri-tisice-tydnu-book` | kniha | Čtyři tisíce týdnů | katalog | české vydání ověřeno | Jan Melvil Publishing, 2022, 978-80-7555-160-3 |
| `deep-secrets-book` | kniha | Deep Secrets | čeká | neověřeno | – |
| `dobry-zivot-book` | kniha | Dobrý život | katalog | české vydání ověřeno | Euromedia Group, 2023, 978-80-242-9404-9 |
| `druha-smena-book` | kniha | Druhá směna | čeká | neověřeno | – |
| `drzme-se-pevne-book` | kniha | Držme se pevně | katalog | české vydání ověřeno | Portál, 2018, 978-80-262-1376-5 |
| `duvody-proc-zustat-nazivu-book` | kniha | Důvody, proč zůstat naživu | katalog | české vydání ověřeno | Dobrovský s.r.o., 2016, 978-80-7390-477-7 |
| `fair-play-book` | kniha | Fair Play | čeká | neověřeno | – |
| `giovanniho-pokoj-book` | kniha | Giovanniho pokoj | katalog | české vydání ověřeno | Odeon, 2026, 978-80-207-2314-7 |
| `kdyz-nietzsche-plakal-book` | kniha | Když Nietzsche plakal | katalog | české vydání ověřeno | Portál, 2014, 978-80-262-0641-5 |
| `klub-rvacu-book` | kniha | Klub rváčů | katalog | české vydání ověřeno | Odeon, 2015, 978-80-207-1674-3 |
| `kluk-v-suknich-book` | kniha | Kluk v sukních | katalog | české vydání ověřeno | Argo, 2013, 978-80-257-0839-2 |
| `konstrukce-maskulinni-identity-v-minulosti-a-soucasnosti-book` | kniha | Konstrukce maskulinní identity v minulosti a současnosti | katalog | původně česky | NLN, Nakladatelství Lidové noviny, 2012, 978-80-7422-218-4 |
| `maly-princ-book` | kniha | Malý princ | katalog | české vydání ověřeno | Euromedia Group, 2025, 978-80-284-0405-5 |
| `masculinities-book` | kniha | Masculinities | katalog | neověřeno | University of California Press, 2005, 0520246985 · bibliografie `connell-1995` |
| `muz-jmenem-ove-book` | kniha | Muž jménem Ove | katalog | české vydání ověřeno | Host, 2023, 978-80-275-1544-8 |
| `muz-ktery-sazel-stromy-book` | kniha | Muž, který sázel stromy | katalog | české vydání ověřeno | Vyšehrad, 2025, 978-80-267-3215-0 |
| `na-zemi-jsme-na-okamzik-nadherni-book` | kniha | Na Zemi jsme na okamžik nádherní | katalog | české vydání ověřeno | Vyšehrad, 2024, 978-80-267-3087-3 |
| `narcis-a-goldmund-book` | kniha | Narcis a Goldmund | katalog | české vydání ověřeno | Argo, 2005, 80-7203-698-X |
| `nenasilna-komunikace-rec-zivota-book` | kniha | Nenásilná komunikace: Řeč života | katalog | české vydání ověřeno | Portál, 2022, 978-80-262-1785-5 |
| `normalni-lidi-book` | kniha | Normální lidi | katalog | české vydání ověřeno | Argo, 2020, 9788025733134 |
| `o-mysich-a-lidech-book` | kniha | O myších a lidech | katalog | české vydání ověřeno | Alpress, 2023, 978-80-7218-497-2 |
| `of-boys-and-men-book` | kniha | Of Boys and Men | katalog | neověřeno | Swift, 2022, 978-1-80075-054-8 |
| `palaces-for-the-people-book` | kniha | Palaces for the People | katalog | neověřeno | Vintage, 2020, 978-1-784-70751-4 · bibliografie `klinenberg-2018` |
| `pan-much-book` | kniha | Pán much | katalog | české vydání ověřeno | Maťa, 2021, 978-80-7287-272-5 |
| `pecujici-otcove-book` | kniha | Pečující otcové: Příběhy plné odlišnosti | zdroj připojen | původně česky | Sociologický ústav AV ČR |
| `pro-muze-book` | kniha | Pro muže | katalog | původně česky | Nastole, 2026, 978-80-7448-719-4 |
| `promeny-maskulinit-book` | kniha | Proměny maskulinit | katalog | původně česky | Akademie výtvarných umění v Praze, 2025, 978-80-88366-51-5 |
| `pulnocni-knihovna-book` | kniha | Půlnoční knihovna | katalog | české vydání ověřeno | Dobrovský s.r.o., 2022, 978-80-277-0246-6 |
| `rok-magickeho-mysleni-book` | kniha | Rok magického myšlení | čeká | neověřeno | – |
| `spolecnost-unavy-book` | kniha | Společnost únavy | čeká | neověřeno | – |
| `srdcervaci-book` | kniha | Srdcerváči | katalog | české vydání ověřeno | CooBoo, 2026, 978-80-267-4309-5 |
| `starec-a-more-book` | kniha | Stařec a moře | katalog | české vydání ověřeno | Odeon, 2015, 978-80-207-1621-7 |
| `stolety-starik-ktery-vylezl-z-okna-a-zmizel-book` | kniha | Stoletý stařík, který vylezl z okna a zmizel | katalog | české vydání ověřeno | Panteon, 2025, 978-80-87697-83-2 |
| `tata-za-vsechny-prachy-book` | kniha | Táta za všechny prachy | katalog | české vydání ověřeno | Argo, 2018, 978-80-257-2578-8 |
| `telo-scita-rany-book` | kniha | Tělo sčítá rány | katalog | české vydání ověřeno | Jan Melvil Publishing, 2021, 978-80-7555-130-6 |
| `tovarna-na-absolutno-book` | kniha | Továrna na absolutno | katalog | původně česky | Saga Egmont, 2022, 9788728428283 |
| `umeni-milovat-book` | kniha | Umění milovat | katalog | české vydání ověřeno | Portál, 2015, 978-80-262-0806-8 |
| `uterky-s-morriem-book` | kniha | Úterky s Morriem | katalog | české vydání ověřeno | Rybka Publishers, 2012, 978-80-87067-46-8 |
| `v-pasti-pohlavi-book` | kniha | V pasti pohlaví | katalog | původně česky | Host, 2023, 9788027515905 |
| `vule-ke-zmene-book` | kniha | Vůle ke změně | zdroj připojen | české vydání ověřeno | Artmap |
| `walden-aneb-zivot-v-lesich-book` | kniha | Walden aneb Život v lesích | katalog | české vydání ověřeno | Leda, 2019, 978-80-7335-610-1 |
| `zabit-ptacka-book` | kniha | Zabít ptáčka | čeká | neověřeno | – |
| `experiment-1` | experiment | Mapa očekávání | vlastní | původně česky | – |
| `experiment-10` | experiment | Večer bez výkonu | vlastní | původně česky | – |
| `experiment-11` | experiment | Co můžu předat? | vlastní | původně česky | – |
| `experiment-12` | experiment | Dopis budoucnosti | vlastní | původně česky | – |
| `experiment-13` | experiment | Rozhovor o vzorech | vlastní | původně česky | – |
| `experiment-14` | experiment | Jiná perspektiva | vlastní | původně česky | – |
| `experiment-2` | experiment | Slovník emocí | vlastní | původně česky | – |
| `experiment-3` | experiment | Mapa vztahů | vlastní | původně česky | – |
| `experiment-4` | experiment | Den vedený dítětem | vlastní | původně česky | – |
| `experiment-5` | experiment | Audit domácnosti | vlastní | původně česky | Férová domácnost |
| `experiment-6` | experiment | Jeden rozhovor jinak | vlastní | původně česky | – |
| `experiment-7` | experiment | Pauza před konfliktem | vlastní | původně česky | – |
| `experiment-8` | experiment | Mapa podpory | vlastní | původně česky | – |
| `experiment-9` | experiment | Kapitola, kterou začínám | vlastní | původně česky | – |
| `aftersun-film` | film | Aftersun | čeká | neověřeno | – |
| `billy-elliot-film` | film | Billy Elliot | čeká | neověřeno | – |
| `dobry-will-hunting-film` | film | Dobrý Will Hunting | čeká | neověřeno | – |
| `dokonale-dny-film` | film | Dokonalé dny | zdroj připojen | neověřeno | Aerofilms |
| `klub-rvacu-film` | film | Klub rváčů | čeká | neověřeno | – |
| `kluk-na-kole-film` | film | Kluk na kole | čeká | neověřeno | – |
| `kramerova-versus-kramer-film` | film | Kramerová versus Kramer | čeká | neověřeno | – |
| `manchester-by-the-sea-film` | film | Manchester by the Sea | čeká | neověřeno | – |
| `manzelska-historie-film` | film | Manželská historie | čeká | neověřeno | – |
| `moonlight-film` | film | Moonlight | čeká | neověřeno | – |
| `nedotknutelni-film` | film | Nedotknutelní | čeká | neověřeno | – |
| `pribeh-alvina-straighta-film` | film | Příběh Alvina Straighta | čeká | neověřeno | – |
| `stazista-film` | film | Stážista | čeká | neověřeno | – |
| `tohle-je-nas-svet-film` | film | Tohle je náš svět | čeká | neověřeno | – |
| `vily-z-inisherinu-film` | film | Víly z Inisherinu | čeká | neověřeno | – |
| `zit-film` | film | Žít | čeká | neověřeno | – |
| `celeste-game` | hra | Celeste | čeká | neověřeno | – |
| `disco-elysium-game` | hra | Disco Elysium | čeká | neověřeno | – |
| `dorfromantik-game` | hra | Dorfromantik | čeká | neověřeno | – |
| `it-takes-two-game` | hra | It Takes Two | zdroj připojen | neověřeno | Electronic Arts |
| `overcooked-2-game` | hra | Overcooked! 2 | čeká | neověřeno | – |
| `red-dead-redemption-2-game` | hra | Red Dead Redemption 2 | čeká | neověřeno | – |
| `spiritfarer-game` | hra | Spiritfarer | zdroj připojen | neověřeno | Thunder Lotus |
| `stardew-valley-game` | hra | Stardew Valley | čeká | neověřeno | – |
| `tell-me-why-game` | hra | Tell Me Why | čeká | neověřeno | – |
| `unravel-two-game` | hra | Unravel Two | čeká | neověřeno | – |
| `financni-tisen-a-kult-uspechu` | epizoda | Finanční tíseň a kult úspěchu. Mladí muži v Česku neví, co znamená být chlapem | zdroj připojen | původně česky | Moderní láska, 2025-05-14, 39 min |
| `jak-vychovat-muze-pro-21-stoleti` | epizoda | Jak vychovat muže pro 21. století? Poslechněte si dokument o krizi mužství | zdroj připojen | původně česky | Radio Wave (dokument), 2020-02-08, 29 min |
| `muzske-vzory-generace-k-a-incelove` | epizoda | Mužské vzory, generace K a incelové. Proč musíme mluvit o moderní maskulinitě? | zdroj připojen | původně česky | Bojs, 2025-09-21, 72 min |
| `muzsky-prostor-muzi-a-emoce` | epizoda | Mužský prostor: Muži a emoce (pilotní díl) | zdroj připojen | původně česky | Mužský prostor |
| `po-dvaceti-letech-v-managementu-znovu-hledam-kdo-vlastne-jsem` | epizoda | Po dvaceti letech v managementu znovu hledám, kdo vlastně jsem, říká Ondřej Tyl | zdroj připojen | původně česky | Bojs, 2026-12-09, 38 min |
| `tatu-nikdy-nepoznal-po-triceti-letech-ho-vyrazil-hledat` | epizoda | Tátu nikdy nepoznal, po třiceti letech ho vyrazil hledat. Roman Kunčar otevřeně v Bojs | zdroj připojen | původně česky | Bojs, 2026-09-14, 57 min |
| `v-pasti-pohlavi-jsme-uvizli-vsichni` | epizoda | V pasti pohlaví jsme uvízli všichni. Proč už nefungují tradiční role muže a ženy? | zdroj připojen | původně česky | Moderní láska, 2024-02-21, 41 min |
| `balanc-podcast` | pořad | Balanc | čeká | neověřeno | – |
| `bojs-podcast` | pořad | Bojs | zdroj připojen | původně česky | Radio Wave (Český rozhlas) |
| `pochlap-se-podcast` | pořad | Pochlap se | čeká | původně česky | – |
| `adolescence-series` | seriál | Adolescence | čeká | neověřeno | – |
| `bluey-series` | seriál | Bluey | čeká | neověřeno | – |
| `breaking-bad-series` | seriál | Breaking Bad | čeká | neověřeno | – |
| `ted-lasso-series` | seriál | Ted Lasso | čeká | neověřeno | – |
| `the-office-series` | seriál | The Office | čeká | neověřeno | – |

Projekty (`data/projects.json` → `content/case-studies/<id>.md`, ID beze změny):

| ID | Země | Odkaz | Aktuální činnost |
|---|---|---|---|
| `.gitkeep` |  |  |  |
| `bibliohelp` | ČR | link-checked | Web dostupný; nejnovější datovaný obsah na stránce je z roku 2012. Aktuální činnost neověřena. |
| `booktrust` | UK | link-checked | Web dostupný 12. 12. 2026; nejnovější datovaný obsah na stránce: 28 October 2026. |
| `design-thinking-for-libraries` | Mezinárodní | link-checked | Web dostupný, ale bez datovaného obsahu; aktuální činnost neověřena. |
| `ferova-domacnost` | ČR | link-checked | Web dostupný, ale bez datovaného obsahu; aktuální činnost neověřena. |
| `ifla` | Mezinárodní | pending-link-check | Web při kontrole vrátil HTTP 403 (ochrana proti automatickému přístupu); neověřeno. |
| `liga-otevrenych-muzu` | ČR | link-checked | Web dostupný 12. 12. 2026; nejnovější datovaný obsah na stránce: 14.10.2026. |
| `na-ceste-k-muzum` | ČR/SR | link-checked | Web dostupný 12. 12. 2026; nejnovější datovaný obsah na stránce: 23. 1. 2026. |
| `nevypust-dusi` | ČR | link-checked | Web dostupný 12. 12. 2026; nejnovější datovaný obsah na stránce: 25. 11. 2026. |
| `reading-well` | UK | link-checked | Web dostupný 12. 12. 2026; nejnovější datovaný obsah na stránce: 04 February 2026. |
| `repair-cafe` | Mezinárodní | link-checked | Web dostupný, ale bez datovaného obsahu; aktuální činnost neověřena. |
| `the-reader` | UK | link-checked | Web dostupný; nejnovější datovaný obsah na stránce je z roku 2022. Aktuální činnost neověřena. |
| `uk-mens-sheds-association` | UK | link-checked | Web dostupný, ale bez datovaného obsahu; aktuální činnost neověřena. |
| `vyzva-muzum` | ČR | link-checked | Web dostupný, ale bez datovaného obsahu; aktuální činnost neověřena. |

## 4. Deduplikace

- `masculinities-book` → `connell-1995`, `palaces-for-the-people-book` → `klinenberg-2018` (pole `reference`; dílo je zároveň odborným zdrojem).
- Pořad „Mužský prostor“ ze seznamu pro knihovníky sloučen s položkou `muzsky-prostor-muzi-a-emoce` (stejná adresa; jde o pilotní díl podcastu).
- Kniha i film „Klub rváčů“ zůstávají jako dvě položky (různá média).
- Článek Šmídová „Proměny mužů a setrvalost mužství“ (záznam MU 2512564) **není** totožný s `smidova-2025` (Institutions of Ageing Czech Men); vznikla samostatná položka.
- Nové bibliografické záznamy pro metodiku: `jarvholm-2025`, `milani-2025` (Crossref ověřen, review, relevance neschválena).

## 5. Ověření (12. 12. 2026)

- **Odkazy**: 36 kontrol adres z balíčku (stránka LOM dvakrát). 34 vrací stránku odpovídající názvu; `avu.cz/publikace/promeny-maskulinit` vrací 404 (odkaz odstraněn, vydání doplněno z katalogu); `ifla.org` blokuje automatický přístup (HTTP 403, ochrana neobcházena). Reading Well přesměrovává na The Reading Agency (adresa aktualizována).
- **Knihy**: souborný katalog knihovny.cz (API). Shoda přesného názvu, hlavního autora a roku; slovenská vydání vyřazena podle údaje o vydání (např. Malý princ, „Vydanie prvé“). Adaptace a pokračování vyřazeny (komiks podle Cesty, Klub rváčů 2). U 37 knih uveden nakladatel, rok, ISBN a odkaz na katalogový záznam. Nenalezeno: Fair Play, Druhá směna, Rok magického myšlení (záznam bez roku), Společnost únavy, Zabít ptáčka, Deep Secrets → `pending`. Vůle ke změně (stránka nakladatele Artmap) a Pečující otcové (stránka SOÚ AV ČR) mají jen připojený zdroj, údaje o vydání doplnit.
- **Podcasty**: přesný název, pořad, datum a délka ze stránek Radia Wave; názvy upraveny podle vysílatele. Celý obsah epizod neposlechnut (`fullContentReviewed: false`).
- **Filmy, seriály, hry**: distribuce, lokalizace a klasifikace neověřeny; jazyk `unverified`.
- **Projekty**: dostupnost webu a nejnovější datovaný obsah na stránce (ne doklad o činnosti programu).
- **Citlivý obsah**: upozornění převzata z návrhu, `contentNoteChecked: false`.
- **Kurátorská interpretace**: `curationApproved: false` u všech položek; schvaluje redakce samostatně.

## 6. Co nebylo převzato

- `assets/Kuratorske_platno_A3.pdf`: chybné písmo (bez české diakritiky, např. „Kur?torsk? pl?tno“). Nahrazuje ho tisk plátna A3 přímo ze studia.
- `assets/Metodika_kuratorstvi.md`: text převzat do `inspiration.methodology` (zobrazen na `/inspirace/zdroje/#metodika`), soubor ke stažení nevznikl.
- `review/AUDIT.md`, `README_CLAUDE.md`, `manifest.json` balíčku: interní, mimo repozitář.

## 7. Studio a soukromí

Kolekce (název, položky, pořadí, 8 polí plátna) a Atlas péče se ukládají jen do `localStorage` prohlížeče (`mf-studio-v1`, `mf-pece-v1`); export a import JSON, kopie textu, tisk A3, mazání. Návrh nominace se neukládá ani neodesílá: lze ho jen stáhnout jako soubor označený „NEODESLÁNO“. Po schválení příjemce a způsobu zpracování (Petr Škyřík) doplnit externí formulář a informace o správci, účelu a době uchování. Na webu je studio do zveřejnění sekce zástupnou stránkou; nabídka položek obsahuje jen zveřejněné položky.
