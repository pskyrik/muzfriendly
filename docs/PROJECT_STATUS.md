# Stav implementace

_Aktualizováno 2026-12-12. Podklad pro ChatGPT: [PRO_CHATGPT.md](PRO_CHATGPT.md)_

## Fáze 1 – produktová kostra ✅ (první verze)

- [x] Astro 7 + TypeScript, statický build, nasazení na GitHub Pages přes Actions
- [x] Designový systém (tokeny, typografie, stavy, typy tvrzení, tisk, reduced motion)
- [x] Hlavička s navigací (desktop i mobil), patička s povinnou publicitou
- [x] Homepage (8 sekcí)
- [x] 7 obsahových oblastí + Ke stažení + 404
- [x] Imaginace (dříve Akademie): přehled + jednotná šablona workshopu, adresy podle slovesa, přesměrování z /akademie/
- [x] Šablony: odborná studie, heslo glosáře, nástroj, prototyp (12 bloků), pilot, případová studie
- [x] Glosář s vyhledáváním a filtrem, Nástrojovna s filtry, zdroje s filtrem
- [x] Hlasy mužů (/hlasy-muzu/): interaktivní průzkumník 159 rozhovorů, tipování, pracovní deska s exportem (nahradilo Výzkumný atlas, /vyzkum/ přesměrováno)
- [x] 18 obsahových kolekcí se schématy a vazbami
- [x] Obsahová kostra ze zadání: 4 workshopy, 20 nástrojů, 8 prototypů (stav placeholder)
- [x] content-inbox: kontrola, import s rollbackem, publikace; vzorový balíček
- [x] Dokumentace + prompt pro ChatGPT

## 01 Proč MužFriendly? ✅ zveřejněno (bez nových zdrojů a čtyř tiskovin)

- [x] Balíček `MuzFriendly_Proc_Claude_v1` převeden z neutrálního schématu do kolekcí (`content-inbox/proc-v1`, 78 objektů, 16 dokumentů), vše ve stavu review
- [x] Nové kolekce `evidence`, `objections`, `perspectives`, `sections`; rozšířené `arguments` a `dilemmas`; typy tvrzení `normative` a `method`
- [x] Výběr tří argumentů, datové karty s tabulkou, rozbalovací námitky, balíček dilemat, plátno porady se souhlasem s uložením, charta, teorie změny, metodologie a seznam zdrojů
- [x] Údaje 11 datových karet ověřeny proti primárním zdrojům (Trávníček 2024, ČSÚ ×3, Maes 2019, Holt-Lunstad 2015, Wong 2017); vypuštěno: „N=2010“ (e01, e11) a „celkem muži 41 %, ženy 38 %“ (e10) – citované zdroje je neuvádějí
- [x] Metadata 11 nových zdrojů ověřena (Crossref, vydavatel); 12 zdrojů sdílených s Imaginací (už zveřejněné); Trávníček 2024: zpřesněn název časopisu
- [ ] Odborná kontrola relevance 11 nových zdrojů
- [ ] Tiskoviny k opravě (zůstávají v review): Datové karty a Obsahový master (neověřené údaje, pracovní poznámka), Prezentace (zdroje jako interní ID), Metodika (zbytek Markdownu „## Plátno“)
- [x] Zveřejněno 2026-12-12 (67 objektů); Datové karty, Obsahový master, Prezentace a Metodika vráceny do review
- [ ] Datové karty e05–e08 a e10 se zobrazí až po zveřejnění svých zdrojů (ČSÚ ×3, Maes 2019, Holt-Lunstad 2015); karta bez zveřejněného zdroje se nezobrazuje
- [ ] Kandidátské zdroje z ACADEMIC_GATE (4 DOI z let 2024–2026) a capability approach – nezapracováno, čeká na rozhodnutí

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
