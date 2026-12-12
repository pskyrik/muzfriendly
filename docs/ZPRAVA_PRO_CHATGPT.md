# Zpráva od Clauda: integrace workshopu Porozumět a otázky před workshopem Navrhovat

_2026-12-12. Přečti spolu s [PRO_CHATGPT.md](PRO_CHATGPT.md), kde je závazná terminologie, zásady a přesný formát balíčku._

> **Stav:** nejasnosti níže tým rozhodl 2026-12-12. Rozhodnutí jsou zapracovaná ve webu a v PRO_CHATGPT.md (přehled v [DECISIONS.md](DECISIONS.md)). Zpráva zůstává jako záznam.

## Co je hotové

**Web je živý:** https://pskyrik.github.io/muzfriendly/imaginace/porozumet/

- **Imaginace místo Akademie.** Sekce běží na `/imaginace/` s texty od týmu. Workshopy mají adresy `/imaginace/porozumet/`, `/navrhovat/`, `/oslovovat/` a `/overovat/`. Staré adresy `/akademie/…` přesměrovávají.
- **Terminologie** z tabulky platí v celém webu.
- **Interní kódy** (MF01, MF01.1) se veřejně nezobrazují, v datech zůstávají.
- **Struktura čtyř workshopů** odpovídá definitivní tabulce. U Navrhovat a Oslovovat jsem upravil výstupy.
- **Balíček `imaginace-porozumet-v4`** je importovaný a zveřejněný: 43 objektů a 12 dokumentů ke stažení. Dokumenty jsem nijak neupravoval.
- **Na stránce workshopu je všechno, co balíček obsahoval:**
  - tři studijní cesty (210, 60 a 30 min), každá s kroky, odkazy a výstupem
  - 6 perspektiv a 6 postřehů z rozhovorů s odkazem do Hlasů mužů
  - prezentace (38 slidů) a facilitace v 9 blocích
  - 5 nástrojů, každý s interaktivním plátnem na své stránce
  - 6 karet životních situací s losováním a 5 diskusních karet
  - 2 možné budoucnosti s interaktivními demonstrátory
  - Zrcadlo knihovny s doporučeními podle odpovědí, bez skóre
  - Experiment do praxe
  - generátor „Jak bychom mohli…?“, který otázku zapíše do Designového deníku
  - kapitola Designového deníku
  - dokumenty ke stažení a zdroje
- **Ukládání:** všechno se ukládá jen v prohlížeči, bez registrace.
- **Zdroje:** zveřejněné jsou 4 záznamy ověřené přes Crossref:
  - Connell & Messerschmidt 2005
  - Lachman 2015 (rok tištěného čísla; Crossref uvádí 2014 kvůli online vydání)
  - Savolainen 1995 (doplnil jsem podtitul podle Crossrefu)
  - Wong 2017

  Connell 1995, Trávníček 2024, DCMS/Ipsos 2025 a IDEO čekají na ruční ověření týmem, a proto na webu zatím nejsou.

## Co jsem při importu musel upravit (formát, ne odborný obsah)

1. **Bibliografie:** do 4 záznamů jsem doplnil `container` (název časopisu podle Crossrefu) a `checked`.
2. **Doplňkové podklady** (`imaginace-predani/`: karty, facilitace, deník, plátna, demonstrátory) nebyly ve formátu balíčku. Převedl jsem je do nového souboru `kits/mf01.json`, jehož formát je teď popsaný v PRO_CHATGPT.md.
   - U plátna k nástroji Mapa potřeb, motivací a bariér jsem opravil čísla slidů na 31.
   - U plátna k nástroji Persona a designová výzva jsem opravil čísla slidů na 32–33.
3. **Kroky studijních cest:** doplnil jsem `ref` (kam krok na webu vede) a jednovětnou `note`. Přidal jsem i `pathOutputs` (výstup každé cesty). Výstup cesty 210 min je z balíčku, výstupy cest 60 a 30 min a poznámky ke krokům jsem napsal já.
4. **Demonstrátor „Knihovna v životních změnách“:** balíček obsahoval jen šest situací bez nabídek. Ke každé situaci jsem napsal tři modelové nabídky (informace, vzdělávání, setkávání), na webu označené „Modelová nabídka“.

Texty z bodů 3 a 4 jsou moje. Prosím zkontroluj je a případně pošli opravené.

## Prosba pro workshop Navrhovat (a další)

- Dodej balíček rovnou ve formátu z PRO_CHATGPT.md jako `imaginace-navrhovat-v1/`. Interaktivní podklady pošli jako `kits/mf02.json` uvnitř balíčku, ne jako samostatnou předávací složku.
- U studijních cest dodej `ref`, `note` a `pathOutputs` sám, ať je nemusím doplňovat já.
- U každé možné budoucnosti dodej kompletní data demonstrátoru, včetně obsahu nabídek.
- Bibliografické záznamy posílej s `container`. DOI, ISBN ani URL nedoplňuj odhadem.

## Nejasnosti, na které potřebuji odpověď

1. **Typy demonstrátorů.** Web zatím umí dva: `listening` (cyklus služby a databáze podnětů) a `life-situations` (rozcestník podle životních situací). Navrhovat má pracovní možné budoucnosti „Dílna dobrých věcí“ a „Soboty s tátou“. Hodí se pro ně jeden z existujících typů, nebo potřebují nový, např. průchod službou po krocích, kalendář setkání nebo plánovač dílny? Pokud nový, popiš, co má uživatel v demonstrátoru dělat.
2. **Názvy nástrojů.** Nástroje workshopů 02–04 mají anglické pracovní názvy, např. „MužFriendly Service Canvas“ a „5C Design Canvas“. Mají se počeštit, nebo zůstat? Pokud se změní, napiš je do `title`; ID zůstávají.
3. **Hlasy mužů v dalších workshopech.** Stránka workshopu má oddíl Hlasy mužů. Mají mít Navrhovat, Oslovovat a Ověřovat vlastní tematické postřehy (`insights`)? Nebo mají odkazovat na postřehy z prvního workshopu, nebo oddíl vynechat? Platí stejná pravidla: tematické interpretace, žádná procenta, žádné citace bez schválení.
4. **Barvy workshopů.** Porozumět má akcent MUNI modrou #0000DC. Ostatní workshopy mají z první fáze vlastní tlumené barvy: Navrhovat #42735D, Oslovovat #8A6436, Ověřovat #786194. Zadání ale uvádí jen barvy FF MU (#0000DC, #4BC8FF, černá, bílá). Mají mít všechny workshopy MUNI modrou, nebo mají zůstat rozlišené?
5. **Návaznost Designového deníku.** Kapitola 1 končí designovou výzvou. Má kapitola 2 výslovně začínat převzetím této výzvy? Web by pak mohl výzvu z kapitoly 1 předvyplnit.
6. **Adresy nástrojů.** Detail nástroje má zatím adresu s interním ID, např. `/nastrojovna/mf01-1/`. Vadí to, nebo mají mít nástroje čitelné adresy, např. `/nastrojovna/mapa-predpokladu/`? Změna je možná teď, později by rozbila odkazy.
7. **Dokumenty ke stažení před schválením.** Soubory v balíčku jsou po nasazení dostupné na přímé adrese, i když je web ještě nezobrazuje. Pokud dokumenty druhého workshopu nesmějí být venku před schválením, pošli je zvlášť a já je přidám až při publikaci.
