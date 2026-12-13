# Stav implementace

_Aktualizováno 2026-12-13. Podklad pro ChatGPT: [PRO_CHATGPT.md](PRO_CHATGPT.md)_

## Čítárna UX/UI v2 ✅ zveřejněno 2026-12-13

- [x] Nová hierarchie /citarna/: úvod, dvě brány, police, cesty, katalog, studio, O Čítárně
- [x] Katalog Čítárny na /citarna/katalog/ s vyhledáváním; staré parametry filtru přesměrované
- [x] 14 ilustrací polic a 2 ikony bran ze Sketchnotes v1 (podle manifestu)
- [x] Přejmenování: Cesty příběhy, Síla a respekt, Jaké vzory předáváme?, Mnoho způsobů, jak být mužem (ID a adresy beze změny)
- [x] Schváleno a zveřejněno
- [ ] Hlavní ilustrace Čítárny (v balíčku Sketchnotes v1 není)

## Nástrojovna v1b – dokončení po společné kontrole (větev `nastrojovna/v1b-dokonceni`)

- [x] B1: výsledek Průvodce změnou odděluje název, zdůvodnění, časovou náročnost, režim práce a odkaz
- [x] Doporučený další krok na detailu nástroje je „Možné pokračování“ s poznámkou, že nejde o povinný krok (smyčky v datech ponechány)
- [x] Zrcadlo: přilepená navigace (4 oblasti + plán), počty zodpovězených otázek, zvýraznění aktuální části, odkazy na další oblast
- [x] Ověřen tisk Zrcadla a pláten, ovládání klávesnicí a fokus
- [ ] Nová summary osmi metod: čeká na tabulku (nebyla přiložena)
- [x] Pracovní listy A3 osmi nových metod (PDF + DOCX, `public/downloads/nastrojovna/pracovni-listy/`, `content/downloads/<id>-list-a3-{pdf,docx}`); formats pdf, editable, interactive
- [ ] Sketchnotes pro rozcestník, vstupní karty, přehled porad a čtyři týdny 30 dní: až při integraci Sketchnotes

## Nástrojovna v1b ✅ zveřejněno 2026-12-13

- [x] Rozcestník /nastrojovna/ (kotvy zachované, návrh služby na #navrh-sluzby), katalog /nastrojovna/katalog/ s filtry v adrese
- [x] Průvodce změnou (17 pravidel, test 1260 kombinací), sjednocené Zrcadlo (40 otázek, priority, plán, export, tisk, import s potvrzením)
- [x] 9 nových nástrojů (strategie 4, veřejná hodnota 4, Kurátorské plátno → studio), 10 porad (první převzatá z Proč), Knihovna za 30 dní, osnova příručky
- [x] Přenos z plátna do Designového deníku s výběrem, náhledem a potvrzením u 20 nástrojů
- [x] Schváleno a zveřejněno (`status: published`)
- [ ] Tiskové verze nových nástrojů (PDF, DOCX) až po skutečném vytvoření

## 08 / O projektu ✅ 2026-12-13

- [x] Finální text (redakční a institucionální vizitka), zvýrazněná myšlenka, kontakt na odpovědného řešitele, povinné údaje o podpoře
- [x] Odstraněny zástupné bloky (tým, partneři, výsledky)
- [ ] Ilustrace Sketchnotes (spolupráce knihoven a univerzity), až bude hotová; portrét jen oficiální s oprávněním

## Nástrojovna v1a ✅ zveřejněno 2026-12-13

- [x] Balíček `nastrojovna-v1a`: slovník 12 situací (`content/toolbox/nastrojovna.json`, nová kolekce `toolbox`)
- [x] Metadata 20 nástrojů (summary, purpose, output, whenToUse, inputs, phase, formats, nextStep, related, situations); názvy, adresy, postupy, čas, plátna a dokumenty beze změny
- [x] Detail nástroje: doporučený další krok na prvním místě, u nástrojů z jiného workshopu označení Imaginace
- [x] Schváleno a zveřejněno (`status: published`)
- [ ] Dodávka v1b

## Laboratoř inspirace v2 ✅ zveřejněno 2026-12-13 (zkontrolováno týmem)

- [x] Balíček `laborator-inspirace-v2`: 41 záznamů (31 nových, 10 sloučených podle ID, původní ID a odkazy zachované), vše `review`
- [x] Schéma `caseStudies` rozšířeno (kolekce, typ, témata, principy, co projekt ukazuje, otázka, hranice, dimenze, workshopy, související, další zdroje); žádná nová kolekce
- [x] Úvod, doporučený výběr (8), slovníky témat, principů a typů v `inspiration/inspirace.json` → `lab`
- [x] Laboratoř: doporučený výběr, zahraniční kolekce s filtrem (téma, princip, země, typ, hledání), Inspirace z Česka; nový detail projektu
- [x] IFLA a Design Thinking for Libraries v Knihovně pro knihovníky (`#organizace`), adresy zachované; Reading Well beze změny; BiblioHelp odkazován z Čítárny
- [x] Redakční kontrola všech 41 záznamů (tým)
- [ ] Ručně ověřit 10 odkazů, které automatickým klientům vracejí 403
- [x] Schváleno a zveřejněno (`status: published`)

## Osm hlavních sekcí (větev `ia/osm-sekci`, 2026-12-13)

- [x] Čítárna oddělena od Inspirace: 07 Čítárna na `/citarna/` (rozcestník, položky, police, itineráře, Kurátorské studio), 06 Inspirace na `/inspirace/` (Laboratoř inspirace, Knihovna pro knihovníky); staré adresy přesměrovány
- [x] Navigace, mobilní menu (od 80rem), patička, drobečková navigace a čísla sekcí 01–08
- [x] Titulní stránka ve třech celcích (Porozumět světu mužů, Měnit knihovny, Objevovat nové možnosti) + O projektu; Nástrojovna s přímými vstupy, Průvodce změnou bez odkazu („připravujeme“)
- [x] sitemap.xml generovaná při buildu
- [ ] Ilustrace MužFriendly Sketchnotes: vizuální identita se teprve připravuje; až bude hotová, doplnit ke každé hlavní sekci vlastní ilustraci (Inspirace a Čítárna rozdílné), viz DESIGN_SYSTEM.md
- [ ] Průvodce změnou: po implementaci změnit vstup na titulní stránce na odkaz (`src/pages/index.astro`, `toolEntries`)

## Fáze 1 – produktová kostra ✅ (první verze)

- [x] Astro 7 + TypeScript, statický build, nasazení na GitHub Pages přes Actions
- [x] Designový systém (tokeny, typografie, stavy, typy tvrzení, tisk, reduced motion)
- [x] Hlavička s navigací (desktop i mobil), patička s povinnou publicitou
- [x] Homepage (8 sekcí)
- [x] 7 obsahových oblastí + Ke stažení + 404 (od 2026-12-13 osm hlavních sekcí)
- [x] Imaginace (dříve Akademie): přehled + jednotná šablona workshopu, adresy podle slovesa, přesměrování z /akademie/
- [x] Šablony: odborná studie, heslo glosáře, nástroj, prototyp (12 bloků), pilot, případová studie
- [x] Glosář s vyhledáváním a filtrem, Nástrojovna s filtry, zdroje s filtrem
- [x] Hlasy mužů (/hlasy-muzu/): interaktivní průzkumník 159 rozhovorů, tipování, pracovní deska s exportem (nahradilo Výzkumný atlas, /vyzkum/ přesměrováno)
- [x] 18 obsahových kolekcí se schématy a vazbami
- [x] Obsahová kostra ze zadání: 4 workshopy, 20 nástrojů, 8 prototypů (stav placeholder)
- [x] content-inbox: kontrola, import s rollbackem, publikace; vzorový balíček
- [x] Dokumentace + prompt pro ChatGPT

## 06 Inspirace a 07 Čítárna ✅ zveřejněno 2026-12-12 (schváleno týmem; jako dvě sekce od 2026-12-13)

- [x] Migrace schématu: `culture` místo `books` a `resources`, nové `shelves`, `itineraries`, `programs`, `inspiration`; rozšířené `caseStudies` ([MIGRACE_INSPIRACE.md](MIGRACE_INSPIRACE.md))
- [x] Balíček `inspirace-v1` importován (151 objektů): 101 položek, 14 polic, 8 itinerářů, 14 programů, 13 projektů; vše review
- [x] Rozcestník, čítárna s kombinovaným filtrem, detail položky, police, itineráře, knihovna pro knihovníky, laboratoř, Kurátorské studio (localStorage, A3, JSON), Atlas péče, lokální návrh nominace
- [x] Ověřeno: odkazy, 37 českých či anglických vydání v katalogu knihovny.cz, 6 epizod Radia Wave (název, pořad, datum, délka), dostupnost webů projektů
- [ ] Redakce: kurátorské interpretace (`curationApproved`), upozornění na citlivý obsah na celých dílech, poslech celých epizod
- [ ] Doplnit u `pending`: vydání a lokalizaci filmů, seriálů a her, 6 knih bez katalogového záznamu, pořady Pochlap se a Balanc
- [ ] Petr Škyřík: příjemce a způsob zpracování nominací (pak externí formulář se správcem, účelem a uchováním)
- [ ] Opravit kurátorské plátno A3 v PDF (chybí diakritika) nebo ponechat jen tisk ze studia

## 02 Porozumět maskulinitám ✅ zveřejněno 2026-12-12 (schváleno garantem)

- [x] Balíček `MuzFriendly_Porozumet_Maskulinitam_Claude_v1` převeden (`content-inbox/porozumet-v1`, 122 objektů, 2 dokumenty); mapování ID v [MIGRACE_POROZUMET.md](MIGRACE_POROZUMET.md)
- [x] Úvod se třemi cestami, pět poznatků, definice, osm dimenzí, atlas (18 uzlů, 20 vztahů), šest sporů, pět mostů do praxe, metodologie; studie (9 kapitol), průvodce oborem, glosář (50 hesel), Akademická knihovna (16 anotací)
- [x] 59 zdrojů: 22 sloučeno s registrem, 36 nových (34 s ověřenými metadaty; APA 2018 a Ralph 2020 neověřeno), 1 autorská syntéza
- [x] Statistiky ve studii ověřeny (Trávníček, ČSÚ, Holt-Lunstad, Maes, Wong, Foettinger, Lenstra); tři pasáže opraveny (audioknihy, Wojnicka, Gater)
- [ ] Schválení garanta podle review/ACADEMIC_GATE.md, odborná relevance 36 nových zdrojů
- [ ] PDF a DOCX studie opravit (audioknihy, „2016–2024“), pak zveřejnit
- [ ] Průvodce oborem: ověřit historické a institucionální údaje a jeho vlastní zdroje
- [ ] Plné zdroje pro wellbeing a sounáležitost (nyní pracovní vymezení projektu)

## 01 Proč MužFriendly? ✅ zveřejněno včetně všech tiskovin (2026-12-12)

- [x] Balíček `MuzFriendly_Proc_Claude_v1` převeden z neutrálního schématu do kolekcí (`content-inbox/proc-v1`, 78 objektů, 16 dokumentů), vše ve stavu review
- [x] Nové kolekce `evidence`, `objections`, `perspectives`, `sections`; rozšířené `arguments` a `dilemmas`; typy tvrzení `normative` a `method`
- [x] Výběr tří argumentů, datové karty s tabulkou, rozbalovací námitky, balíček dilemat, plátno porady se souhlasem s uložením, charta, teorie změny, metodologie a seznam zdrojů
- [x] Údaje 11 datových karet ověřeny proti primárním zdrojům (Trávníček 2024, ČSÚ ×3, Maes 2019, Holt-Lunstad 2015, Wong 2017); vypuštěno: „N=2010“ (e01, e11) a „celkem muži 41 %, ženy 38 %“ (e10) – citované zdroje je neuvádějí
- [x] Metadata 11 nových zdrojů ověřena (Crossref, vydavatel); 12 zdrojů sdílených s Imaginací (už zveřejněné); Trávníček 2024: zpřesněn název časopisu
- [x] 11 nových zdrojů zveřejněno (relevance schválena 2026-12-12)
- [ ] Tiskoviny k opravě (zůstávají v review): Datové karty a Obsahový master (neověřené údaje, pracovní poznámka), Prezentace (zdroje jako interní ID), Metodika (zbytek Markdownu „## Plátno“)
- [x] Zveřejněno 2026-12-12 (67 objektů); Datové karty, Obsahový master, Prezentace a Metodika vráceny do review
- [x] Všech 11 datových karet zveřejněno (karta bez zveřejněného zdroje by se nezobrazila)
- [ ] Kandidátské zdroje z ACADEMIC_GATE (4 DOI z let 2024–2026) a capability approach – nezapracováno, čeká na rozhodnutí

## 01 Proč MužFriendly? – revize v2 ✅ zveřejněno (2026-12-13)

- [x] Nové pořadí: úvod a manifest, kontext, Co je a co není, 10 PROČ, Časté otázky a námitky, Co byste udělali vy?, Životy mužů v číslech, Pojďme o tom mluvit; charta, teorie změny a metodologie ponechány na konci
- [x] „Mužství v číslech“ → „Životy mužů v číslech“ s novým úvodem; data beze změny
- [x] Osm dilemat nahrazeno osmi situačními kartami (`dilemmas/proc-situace-01–08`, `kind: situation`); původní dilemata jen v historii gitu
- [x] Napojení na 12 zveřejněných nástrojů Nástrojovny; ikony ze Sketchnotes (8)
- [x] Kopírování, tisk karty, výběr více situací na poradu; nic se neukládá
- [ ] Tiskoviny „Otázky bez snadných odpovědí – karty dilemat“ (DOCX, PDF) zatím ponechány; rozhodnout o náhradě

## Imaginace: první workshop (Porozumět) ✅ zveřejněno

- [x] Balíček `imaginace-porozumet-v4` zveřejněn (35 objektů, 12 dokumentů); 4 zdroje s ověřenými metadaty zveřejněny
- [x] Stránka workshopu se všemi částmi, interaktivní prvky, kolekce `kits`
- [x] Rozhodnutí týmu (2026-12-12): české názvy a adresy nástrojů, paleta FF MU + geometrické motivy, Designový deník s více deníky a navazujícími kapitolami, demonstrátor `service-explorer`, review dokumenty mimo produkční build, dvoustupňová kontrola bibliografie
- [x] Odborná kontrola relevance všech zdrojů potvrzena týmem (2026-12-12)
- [ ] Ověřit metadata Connell 1995, Trávníček 2024, DCMS/Ipsos 2025, IDEO (katalog / vydavatel)
- [ ] Obsahová kontrola modelových nabídek v demonstrátoru Knihovna v životních změnách
- [x] Ověřovat od ChatGPT (viz níže)

## Imaginace: čtvrtý workshop (Ověřovat) ✅ zveřejněno (bez BetterEvaluation)

- [x] Balíček `imaginace-overovat-v1` (45 objektů, 14 dokumentů) zařazen; doplněn `urlSlug`; schválený název „Plátno teorie změny“ místo „Plátno společné teorie změny“; `phase: evaluation` → `evaluate`; typ zdroje `website` → `web`
- [x] Duplicitní `klin-2018` nahrazen existujícím `klinenberg-2018`; odkazy krátké a týmové cesty vedou na kotvy a nástroje
- [x] Stavitel teorie změny, Puls knihovny (bez sběru dat), Mapa komunitního dopadu; deník p1 přebírá z mf02 a mf03 po potvrzení; závěr „Cyklus pokračuje“ s pěti principy
- [x] Podněty: vazba na témata 159 záznamů ověřena, pracovní poznámka nahrazena popisem; možné budoucnosti: rozlišeny potřeba, princip a fungování
- [x] Metadata: Hughes 2004 (doplněn podtitul), Mayne 2012, Sanders 2008, Topp 2015 (Crossref), Weiss 1995 (katalog), PLA (vydavatel)
- [ ] BetterEvaluation: ověřit ručně (automatický přístup blokován)
- [ ] WHO-5 a UCLA-3: před případným přidáním položek či skórování ověřit českou validaci a licenci (balíček je neobsahuje)
- [x] Zveřejněno i s dokumenty (2026-12-12)
- [x] Zveřejněno 6 nových zdrojů (relevance schválena 2026-12-12)

## Imaginace: třetí workshop (Oslovovat) ✅ zveřejněno

- [x] Balíček `imaginace-oslovovat-v1` (41 objektů, 14 dokumentů) zařazen; doplněn `urlSlug` u 7 souborů; přepsáno 8 zástupných souborů
- [x] Sdílené zdroje `galdas-2023` a `dcms-ipsos-2025` z balíčku vyřazeny (ponechány ověřené záznamy z repozitáře; u DCMS opraven název podle gov.uk)
- [x] `extensions/mf03-interactions.json` převeden do kitu: `campaign-explorer`, `outreach-explorer`, `translator`; deník: p1 přebírá mf02 p1–p3 až po potvrzení
- [x] Bibliografie: Duthie 2024 (doplněni 4 autoři), Entman 1993, Michie 2011 ověřeny přes Crossref
- [x] Možné budoucnosti: rozlišeny `need`, `principle` a „Fungování“ (dříve stejná věta jako teze; formulace Claude z dat balíčku, k obsahové kontrole); šablona skrývá opakované věty
- [x] Podněty: vazba na témata kódování 159 záznamů ověřena, `sample.method` přepsán z pracovního pokynu na popis vazby
- [x] Relevance 3 nových zdrojů potvrzena týmem, bibliografie zveřejněna (2026-12-12)
- [x] Zveřejněno i s dokumenty (2026-12-12)

## Imaginace: druhý workshop (Navrhovat) ✅ zveřejněno

- [x] Balíček `imaginace-navrhovat-v2` (44 objektů, 14 dokumentů) zkontrolován a zařazen; doplněn chybějící `urlSlug` u 7 souborů; přepsáno 8 zástupných souborů
- [x] `service-explorer.json` převeden do `kits/mf02.json` (Dílna dobrých věcí se schématem rozsahu, Soboty s tátou s časovou osou), generátor „Co kdyby…?“, deník: p1 přebírá výzvu z Porozumět (mf01/p5)
- [x] Bibliografie: 5 článků ověřeno přes Crossref (Aabø 2010, Elliott 2016, Foettinger 2022, Galdas 2023, Granovetter 1973), doplněny DOI, úplní autoři a podtitul
- [x] Klinenberg 2018 ověřen u nakladatele (Crown, ISBN 9781524761172)
- [x] Odborná relevance potvrzena týmem, bibliografie zveřejněna (2026-12-12)
- [x] Schváleno a zveřejněno i s dokumenty (2026-12-12)

## Čeká na vstupy od týmu

- [ ] Soubory písem MUNI a Neue Haas Unica (WOFF2) + potvrzení webové licence
- [ ] Logo MUNI ARTS (SVG) z brandcloudu
- [ ] Ověřit pravidla publicity VISK 2 (logo MK ČR?)
- [ ] Kontakty, tým, partneři
- [ ] Souhlasy mužů se zveřejněním výpovědí

## Fáze 2 – interaktivní vrstva (z větší části hotová)

Hotovo: Zrcadlo knihovny, diskusní karty, karty situací, otázka bez snadné odpovědi, generátor HMW, plátna nástrojů, studijní cesty, Designový deník, export .md a tisk, demonstrátory. Zbývá: argumentační karty 10 PROČ, export/import deníku v JSON, globální vyhledávání (Pagefind).

## Fáze 3 – integrace obsahu

Pořadí podle zadání: studie a glosář → 10 PROČ → MF01 → MF02 → MF03 → MF04 → výzkum → případové studie → čítárna → piloty → metodická publikace → závěrečná zpráva.
