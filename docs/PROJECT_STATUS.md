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

## Imaginace: první workshop (Porozumět) ✅ zveřejněno

- [x] Balíček `imaginace-porozumet-v4` zveřejněn (35 objektů, 12 dokumentů); 4 zdroje s ověřenými metadaty zveřejněny
- [x] Stránka workshopu se všemi částmi, interaktivní prvky, kolekce `kits`
- [x] Rozhodnutí týmu (2026-12-12): české názvy a adresy nástrojů, paleta FF MU + geometrické motivy, Designový deník s více deníky a navazujícími kapitolami, demonstrátor `service-explorer`, review dokumenty mimo produkční build, dvoustupňová kontrola bibliografie
- [ ] Odborná kontrola relevance zdrojů (`relevanceApproved`) – i u 4 už zveřejněných
- [ ] Ověřit metadata Connell 1995, Trávníček 2024, DCMS/Ipsos 2025, IDEO (katalog / vydavatel)
- [ ] Obsahová kontrola modelových nabídek v demonstrátoru Knihovna v životních změnách
- [ ] Balíček Navrhovat: viz níže
- [ ] Oslovovat a Ověřovat od ChatGPT

## Imaginace: druhý workshop (Navrhovat) – integrován, čeká na schválení

- [x] Balíček `imaginace-navrhovat-v2` (44 objektů, 14 dokumentů) zkontrolován a zařazen; doplněn chybějící `urlSlug` u 7 souborů; přepsáno 8 zástupných souborů
- [x] `service-explorer.json` převeden do `kits/mf02.json` (Dílna dobrých věcí se schématem rozsahu, Soboty s tátou s časovou osou), generátor „Co kdyby…?“, deník: p1 přebírá výzvu z Porozumět (mf01/p5)
- [x] Bibliografie: 5 článků ověřeno přes Crossref (Aabø 2010, Elliott 2016, Foettinger 2022, Galdas 2023, Granovetter 1973), doplněny DOI, úplní autoři a podtitul
- [ ] Klinenberg 2018 (monografie, bez DOI): ověřit v knihovním katalogu nebo u vydavatele (automatický dotaz do katalogu LoC byl zablokován)
- [ ] Odborná kontrola relevance všech 6 zdrojů (`relevanceApproved`)
- [ ] Schválení obsahu týmem → `npm run content:publish -- imaginace-navrhovat-v2` (obsah i dokumenty společně)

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
