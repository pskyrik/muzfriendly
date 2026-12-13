# Rozhodnutí

Záznam důležitých technických a produktových rozhodnutí. Nové přidávej nahoru.

## 2026-12-13 · Čítárna UX/UI v2
Čítárna se otevírá životními tématy, ne katalogem. Katalog s filtry se přesunul na /citarna/katalog/; skript na /citarna/ přesměruje starší odkazy s parametry filtru, takže nic nepřestane fungovat. Veřejný název itinerářů je Cesty příběhy, interní kolekce, ID a adresy zůstávají. Na kartách polic se používají ilustrace Sketchnotes s prázdným alt (název je v odkazu), na detailu police s popisem z manifestu. Grafická cesta na kartě ukazuje skutečný počet zastavení. Příbuzné police se odvozují ze společných dimenzí v datech.

## 2026-12-13 · Nástrojovna v1b: technická adaptace balíčku
Transportní obálky balíčku `nastrojovna-v1b` jsou převedené do kolekcí: průvodce a Zrcadlo do `toolbox` (s vlastním stavem, objekt zůstává published), porady do nové kolekce `meetings`, program do `sprints`, osnova do `studies` (kind handbook). Porada ze sekce Proč se přesunula do `meetings` beze změny obsahu i klíče plátna a zůstává published, aby nezmizela z /proc/. Nové stránky v1b vznikají jen tehdy, když je jejich obsah veřejný (dynamická cesta bez parametrů), takže se neúplný průvodce nedostane do produkce. Katalog se přesunul na /nastrojovna/katalog/; /nastrojovna/ je rozcestník se zachovanými kotvami.

## 2026-12-13 · Laboratoř inspirace jako mezinárodní kurátorská kolekce
Laboratoř (06 / Inspirace) je mezinárodní kurátorská kolekce projektů podporujících zdravé a pečující maskulinity (balíček `laborator-inspirace-v2`, autoři Petr Škyřík a Ada). Zůstává v kolekci `caseStudies`, rozšířené o kolekci, typ, témata, principy, dimenze, workshopy a související položky; slovníky jsou v `inspiration/inspirace.json` → `lab`. Popis projektu se na kartě i v detailu odděluje od kurátorského návrhu pro knihovny. Filtr: sjednocení uvnitř skupiny, průnik mezi skupinami. Typ iniciativy je šest skupin (`type`), podrobný popis zůstává v `kindLabel`. IFLA a Design Thinking for Libraries se zobrazují v Knihovně pro knihovníky (`collection: professional`) se zachovanými adresami. Sloučené záznamy přešly do `review`, proto se větev sloučí až po schválení, aby z webu nezmizely.

## 2026-12-13 · Plán rozšíření Nástrojovny: dvě dodávky a technické úpravy
Plán `Nastrojovna_plan_k_revizi_v2` (ChatGPT) přijat jako základ s osmi úpravami ze stanoviska Claude: (1) obsah ve dvou dodávkách, `nastrojovna-v1a` jen metadata 20 stávajících nástrojů, `nastrojovna-v1b` nové prvky; (2) slovník situací jako `toolbox.situations`, jediný zdroj pro nástroje, porady i filtr; (3) situace `strategie` se jmenuje `rozvoj-knihovny`; (4) pravidla Průvodce změnou se vyhodnocují podle pořadí, platí první shoda, žádné skryté podmínky v kódu (17 pravidel); (5) čas a režim doporučený krok nemění, jen zobrazí upozornění; (6) mapování do Designového deníku jako `tools.journal: [{workshop, field}]`; (7) příručka jako `studies` s `kind: handbook` na `/nastrojovna/prirucka/`, mimo seznam studií; (8) limit tří priorit Zrcadla jen jako doporučení. Nové kolekce jen `toolbox`, `meetings`, `sprints`. Ilustrace Sketchnotes zatím bez referencí.

## 2026-12-13 · Osm hlavních sekcí: Inspirace a Čítárna samostatně
Tým rozhodl oddělit Biblioterapeutickou čítárnu od Inspirace, protože mají jiné publikum a účel (Inspirace pro knihovníky, Čítárna pro knihovníky i veřejnost) a Čítárna se má dát propagovat a sdílet samostatně. Čítárna má adresu `/citarna/` (sekce 07), Kurátorské studio patří k ní (`/citarna/studio/`); Inspirace zůstává na `/inspirace/` (sekce 06), O projektu je 08. Staré adresy přesměrovávají statické stránky (GitHub Pages nemá serverová přesměrování). Kolekce se neduplikují: obě sekce dál čerpají z `culture` a `inspiration`. Titulní stránka je rozdělená do tří celků. Ilustrace Sketchnotes zatím nejsou; doplní se, až bude hotová vizuální identita.

## 2026-12-12 · Zveřejnění sekcí 02 a 06 a zbývajících souborů
Tým a garant schválili veškerý obsah v revizi. Zveřejněny sekce Porozumět maskulinitám a Inspirace a čítárna, tiskoviny sekce Proč, PDF a DOCX studie, průvodce oborem a zbývající bibliografie. Z webu odstraněny ověřovací poznámky a příznaky (stav ověření metadat, „neověřeno na celém díle“, „česká dostupnost neověřena“, pracovní poznámky „ověřit“). Interní pole (`verified`, `contentNoteChecked`, `fullContentReviewed`, `languageStatus`) v datech zůstávají a web je nezobrazuje. U položek bez ověřené české dostupnosti se jazyk neuvádí.

## 2026-12-12 · Jednotná kolekce kulturních položek (sekce Inspirace)
Kolekce `books` a `resources` (obě prázdné) nahradila jedna kolekce `culture` s médiem v poli `kind`; k ní patří police, itineráře a programy. Důvod: knihy, filmy, hry a podcasty sdílejí stejná pole (interpretace, otázka, citlivý obsah, jazyk, publikum) a jedna položka může stát ve více policích. ID z balíčku zůstávají stabilními adresami `/inspirace/citarna/<id>/`, žádná dosavadní adresa nezaniká. Jazyk se eviduje zvlášť od metadat a neověřená lokalizace se nikdy nevydává za českou dostupnost. Police, itinerář ani program nelze zveřejnit s nezveřejněnou položkou (pojistka v buildu). Studio ukládá jen do prohlížeče; nominace jsou do schválení příjemce pouze lokální soubor označený jako neodeslaný. Dimenze z Porozumět vedou na police místo devíti okruhů. Podrobnosti v [MIGRACE_INSPIRACE.md](MIGRACE_INSPIRACE.md).

## 2026-12-12 · Integrace sekce Porozumět maskulinitám
Balíček je neutrální formát; převod popisuje [MIGRACE_POROZUMET.md](MIGRACE_POROZUMET.md). Hesla dostala čitelné české slugy, kódy g01–g50 zůstávají v poli `code` a staré adresy přesměrovávají. Zdroje se slučují podle DOI, jinak podle autora a roku; 22 z 59 už v registru bylo. Atlas, dimenze, spory a anotace mají vlastní kolekce; úvod sekce je `overviews/porozumet.json`. Glosář se s Imaginací propojuje přes perspektivy (`theoryCards`), workshopy samotné se neměnily. Dimenze vedou do okruhů Čítárny, mosty do praxe do Nástrojovny (možné budoucnosti, piloty). Z textu studie vypuštěno tvrzení o audioknihách (zdroj ho neuvádí) a zpřesněny pasáže Wojnicka a Gater; PDF a DOCX zůstávají v review, dokud se neopraví. Průvodce oborem je ve stavu review jako podklad k redakci. Vše čeká na schválení garanta.

## 2026-12-12 · Astro místo Next.js
Zadání preferovalo Next.js. Web ale běží na GitHub Pages, kde by Next.js fungoval jen jako statický export bez většiny svých výhod. **Astro 7** má vestavěné *content collections* s typovanými Zod schématy a vazbami `reference()`, které při buildu odhalí neplatné ID. To přesně odpovídá požadavku na oddělený, validovaný a propojený obsah. Interaktivita se přidává jen tam, kde je potřeba (islands). Výsledek je statické HTML: rychlé, přístupné a bez serveru.

## 2026-12-12 · Vlastní CSS tokeny místo Tailwindu
Designový systém je malý a přísný (linky, mřížka, pár barev). Vlastní CSS proměnné jsou čitelnější pro budoucí správce, bez závislostí.

## 2026-12-12 · Projektová značka pod záštitou FF MU
Zadání (serif, lomená bílá, tlumené barvy) se rozcházelo s manuálem FF MU (MUNI + Unica, MUNI modrá, světle modrá). Zvolena DNA fakultního systému (písmo, barvy, princip linek) a čtyři doplňkové akcenty workshopů. Serifové písmo vypuštěno. Viz DESIGN_SYSTEM.md.

## 2026-12-12 · Detail workshopu jako jedna stránka s kotvami
Šest oblastí (Úvod … Do praxe) je na jedné stránce s bočním obsahem a kotvami (`#nastroje`), ne v záložkách. Odkazy na konkrétní část fungují i bez JavaScriptu, obsah jde vytisknout a prohledat. Hlavní volba uživatele je čas (210 / 60 / 30 min) – přístupné záložky nahoře.

## 2026-12-12 · Jeden objekt = jeden soubor, ID = název souboru
Čisté rozdíly v gitu, žádné kolize při souběžné práci, ID nelze omylem duplikovat. Nástroj je uložen jednou (`content/tools/`) a workshop na něj odkazuje.

## 2026-12-12 · Publikační filtr: veřejně `published` + `placeholder`
Placeholder je ohlášená, jasně označená pozice, ne obsah. Díky tomu je veřejná kostra webu vidět od začátku, ale nic rozpracovaného (`draft`, `review`) se na veřejný web nedostane.

## 2026-12-12 · Kontrola balíčků: vlastní skript + schémata Astra
`scripts/content-inbox.mjs` dělá strukturální kontroly (struktura, povinná pole, ID, vazby, DOI, soubory). Úplnou validaci dělá `astro sync` proti stejným schématům, jaká používá web, takže se pravidla nedefinují dvakrát. Import je transakční: při chybě se vše vrátí.

## 2026-12-12 · Žádné externí služby
Žádné Google Fonts, analytika ani CDN. Vyhledávání bude statické (Pagefind). Volitelné ověření DOI (Crossref) se spouští ručně jen při kontrole balíčku a neodesílá žádná osobní data.

## 2026-12-12 · Akademie → Imaginace, nová terminologie
Vzdělávací část se jmenuje **Imaginace** („Od představivosti ke změně.“), adresa `/imaginace/`; staré adresy `/akademie/…` přesměrovávají. Veřejné názvy: Nástrojovna, Designový deník, Experiment do praxe, Perspektivy, Možné budoucnosti, Zrcadlo knihovny, Otázky bez snadných odpovědí, Hlasy mužů. Technické názvy kolekcí a složek se nemění, aby se nerozbily vazby a import.

## 2026-12-12 · Definitivní struktura workshopů
01 / Porozumět (Koho naše knihovna (možná) nevidí?) · 02 / Navrhovat (Jakou hodnotu můžeme vytvořit?) · 03 / Oslovovat (Jak dostaneme tuto hodnotu k lidem?) · 04 / Ověřovat (Jak poznáme, že to má smysl?). Adresy podle slovesa: `/imaginace/porozumet/` atd.

## 2026-12-12 · Interní ID se veřejně nezobrazují
`mf01`, `MF01`, `MF01.1`, `MF01-P1` zůstávají v datech, názvech souborů a vazbách. Rozhraní ukazuje „01 / Porozumět“ a názvy nástrojů bez kódu. Od 2026-12-12 mají i nástroje a možné budoucnosti české adresy (viz níže).

## 2026-12-12 · Kolekce `kits` pro interaktivní prvky
Karty, scénář facilitace, kapitola deníku, pole pláten a data demonstrátorů jednoho workshopu jsou v jednom souboru `content/kits/<workshop>.json`. Odborné objekty (nástroje, možné budoucnosti) tak zůstávají čitelné a interaktivní vrstva se dá doplnit nebo upravit odděleně. Komponenty jsou statické Astro skripty bez frameworku, data jen v localStorage, bez registrace.

## 2026-12-12 · Integrace sekce Proč MužFriendly?
Neutrální přenosové schéma balíčku (cards, evidence, faq, dilemmas, master.md, team.md) je namapované na nové kolekce `evidence`, `objections`, `perspectives` a `sections` a na rozšířené `arguments` a `dilemmas`. ID z balíčku zůstala (why-01…10, e01…11, faq-01…15; dilemata jako proc-dilema-01…08, aby nekolidovala s dilematy workshopů). Zdroje deduplikované podle DOI/URL na existující záznamy (12 sdílených). Typy tvrzení rozšířeny o `normative` a `method`, aby šlo rozlišit empirická zjištění, teorii, normativní argumenty, hypotézy a metodologii (ACADEMIC_GATE).

Ověření dat proti primárním zdrojům (12. 12. 2026): e01–e04 a e11 v článku Trávníček 2024 (web vydavatele), e05 a e06 na stránkách ČSÚ, e10 v článku ČSÚ o AES 2022, e07–e09 v abstraktech (Crossref, PubMed). Vypuštěno: velikost vzorku „N=2010“ (článek ji neuvádí) a hodnota „neformální vzdělávání celkem muži 41 %, ženy 38 %“ (citovaný článek ČSÚ ji neuvádí, uvádí jen celkových 40 %). Pracovní poznámka u e11 nahrazena přesným zněním ukazatele ze zdroje. U metaanalýz je místo „období“ uveden rok publikace (a u Holt-Lunstad období zahrnutých studií). Pruhy jen u podílů se stejným jmenovatelem; e10 je jen tabulka, protože řádek „jen pracující“ má jiný jmenovatel.

Tiskoviny balíčku nejdou upravit bez zdrojových souborů, proto se dokumenty s neověřenými údaji nebo vadami nezveřejní, dokud nepřijdou opravené. Plátno porady ukládá do prohlížeče až po souhlasu (`Canvas consent`). Datová karta se na webu zobrazí, jen když jsou zveřejněné všechny její zdroje.

## 2026-12-12 · Integrace Ověřovat
`journal[].from.sources` umožňuje převzít pole z více kapitol (Ověřovat: služba, hodnota a předpoklady z Navrhovat, sdělení z Oslovovat). Nové prvky `theoryOfChange`, `pulse-explorer` a `impact-map` vznikly z návrhu `extensions/mf04-interactions.json`; všechny příklady jsou označené jako hypotetické, bez skóre a predikcí, Puls knihovny nic nesbírá. Poslední workshop nemá `next`; místo odkazu na další workshop nabídne závěr cyklu s pěti principy a návratem k Porozumět. Konfigurace Astra čte obsah relativně ke svému souboru (dev server lze spustit z jiné složky).

## 2026-12-12 · Opakované věty a pracovní poznámky v obsahu
Šablona možné budoucnosti nezobrazí blok, jehož text opakuje tezi nebo předchozí blok; stránka workshopu nezobrazí tezi, pokud je shodná s potřebou. `content:check` na shodná pole a na pracovní pokyny v `sample.method` upozorní. U Oslovovat Claude doplnil rozlišené `need`, `principle` a „Fungování“ výhradně z dat balíčku (podněty, varianty, rizika, otázky workshopu) na pokyn týmu.

## 2026-12-12 · Integrace Oslovovat: rozšíření deníku a nové interakce
`journal[].from` umí více polí jedné kapitoly (`fields`) a převzetí po potvrzení (`confirm`); zpětně kompatibilní s `{ workshop, field }`. Převzetí z více polí skládá text s otázkami zdroje jako nadpisy. Nové typy `campaign-explorer` a `outreach-explorer` a klíč `translator` vznikly z návrhu `extensions/mf03-interactions.json` (složka sama do repozitáře nepatří). Demonstrátory nikdy nepřepíší text upravený uživatelem bez potvrzení. Sdílené zdroje se z balíčků nepřebírají, pokud už jsou v repozitáři ověřené.

## 2026-12-12 · Integrace Navrhovat: data demonstrátorů do kitu
Soubor `service-explorer.json` mimo importní balíček převeden do `kits/mf02.json` (`demos`, nový klíč `ideaGenerator`, `journal[0].from` místo `journalPrefill`). Varianty Dílny dobrých věcí dostaly čitelná ID a `scale` 1–3 podle původních s/m/l; schéma prostoru a ukazatel náročnosti jsou ilustrace relativního rozsahu, ne odborné tvrzení. Pole deníku Navrhovat zůstala `p1`–`p7` podle balíčku (vazba je vždy workshop + pole, kolize s Porozumět nehrozí). Generátor „Jak bychom mohli…?“ se na stránce Navrhovat nezobrazuje, výzva se přebírá z Porozumět a jeho místo zastupuje „Co kdyby…?“.

## 2026-12-12 · Workshop jako stránka vždy, obsah až po schválení
Stránka workshopu existuje vždy (navigace, adresy). Dokud workshop není `published`, produkční web ukáže jen hlavičku a oznámení „Připravujeme“. Náhled celého obsahu je jen ve vývojovém režimu. Odkazy z veřejných stránek na nástroje ve stavu `review` se vykreslují podmíněně.

## 2026-12-12 · Rozhodnutí týmu po integraci workshopu Porozumět
Platí i pro zbývající workshopy.
- **Demonstrátory:** zůstávají typy `listening` a `life-situations`; nový znovupoužitelný typ `service-explorer` (volba varianty modelové služby a její důsledky). Obsah dodá ChatGPT.
- **Názvy nástrojů:** schválené české veřejné názvy pro workshopy 02–04 (tabulka v PRO_CHATGPT.md); interní ID beze změny.
- **Hlasy mužů:** oddíl ve všech čtyřech workshopech; každý má vlastní tematické interpretace téhož souboru 159 záznamů (Porozumět: potřeby, situace a bariéry · Navrhovat: designové příležitosti · Oslovovat: postoje, jazyk a mentální modely · Ověřovat: předpoklady a otázky k ověření). Žádná duplicitní databáze ani nové statistiky.
- **Vizuální identita:** zrušeny individuální barvy workshopů; jen paleta FF MU. Workshopy rozlišuje geometrický motiv, typografie, kompozice, názvy a čísla. Na světle modré ploše tmavý text. Stejně upraveny barvy typů tvrzení a stavových štítků.
- **Designový deník:** jedno průběžné portfolio služby; více deníků; kapitoly navazují (Navrhovat ← výzva z Porozumět; Oslovovat ← návrh služby a hodnotová nabídka; Ověřovat ← návrh služby, kritické předpoklady, komunikační koncept). Převzaté údaje editovatelné, starší záznamy se bez upozornění nepřepisují. Lokální ukládání, export a import, bez registrace.
- **Adresy:** nástroje a možné budoucnosti mají české adresy bez diakritiky (`urlSlug`); staré adresy s ID přesměrovány. Pole se jmenuje `urlSlug`, protože `slug` ve frontmatteru Astro používá jako ID záznamu.
- **Publikační proces:** dokumenty zůstávají v ZIP balíčcích; obsah a dokumenty ve stavu `review` nejsou v produkčním buildu, jen ve vývojovém náhledu; po schválení se publikují společně. Tým ví, že veřejný repozitář důvěrnost nezajišťuje.
- **Porozumět:** výstup cesty 60 min „Jedna otázka k ověření, rozpracovaný Designový deník a konkrétní další krok.“ Modelové nabídky demonstrátoru Knihovna v životních změnách zůstávají jako ilustrativní návrhy k obsahové kontrole.
- **Bibliografie:** odděleně kontrola metadat (`verified`, `metadataSource`) a odborná kontrola relevance (`relevanceApproved`). Zveřejnění vyžaduje obojí. Publikace bez DOI se ověřují v katalozích nebo u vydavatelů.

## 2026-12-13 · Proč MužFriendly? v2: situace z praxe místo dilemat
- Situační karty jsou redakční obsah stránky Proč, ne metodická kolekce Nástrojovny. Ukládají se do existující kolekce `dilemmas` (`kind: situation`), nová kolekce nevznikla.
- Pohledy jsou rovnocenné (stejný vizuál, žádné hodnocení), bez hlasování a bez ukládání postojů.
- Kotvy zůstávají: `#dilemata` vede na Co byste udělali vy?, `#namitky` na Časté otázky a námitky, `#porada` na Pojďme o tom mluvit, `#v-cislech` na Životy mužů v číslech.
- „Pojďme o tom mluvit“ je nově název týmové aktivity (dříve „Otevřete téma na poradě“); FAQ se jmenuje „Časté otázky a námitky“.
- Ikony karet jsou existující ilustrace Sketchnotes podle manifestu; nové ilustrace pro situace zatím nevznikají.

## 2026-12-13 · Nástrojovna v1b schválena, fáze dokončování
Koncepce a informační architektura schváleny (společná kontrola s Adou). Nástrojovna se už nerozšiřuje, jen dokončuje.
- Nové metody se zatím nemapují do Designového deníku; Průvodce neukládá rozhodnutí; Zrcadlo nepřenáší plán do deníku.
- Kurátorské plátno zůstává propojené s Kurátorským studiem.
- Tiskové PDF a DOCX osmi nových metod se připraví samostatně.
- Metodická příručka zůstává osnovou; kapitola Zkušenosti z praxe až po skutečných pilotních realizacích.
- Smyčky doporučených kroků (strategie-03 ↔ 04, hodnota-02 ↔ 03) zůstávají jako možná iterace; rozhraní je nabízí jako „Možné pokračování“, ne povinný krok.
- Sketchnotes pro rozcestník, vstupní karty, přehled porad a týdny programu 30 dní až při integraci Sketchnotes.
- Globální jazyková revize nadále odložena.
