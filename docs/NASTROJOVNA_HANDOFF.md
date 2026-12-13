# Nástrojovna: technické a obsahové podklady pro rozšíření (v1)

_Stav k 2026-12-12. Podklady vycházejí z commitu `19914ef` na větvi `main` (= `origin/main`, nasazeno na https://pskyrik.github.io/muzfriendly/). V době přípravy nebyly v repozitáři žádné nepublikované změny obsahu: pracovní strom byl čistý a žádný obsahový soubor nebyl ve stavu `review` ani `draft`. Commit s tímto dokumentem mění jen `docs/`, web se tím nemění._

Dokument je podkladem pro obsahovou práci ChatGPT na rozšíření sekce **05 / Nástrojovna**. Nic z navrženého zatím není implementováno. Části C a D jsou **návrhy** k odsouhlasení týmem; nová schémata Claude zavede až s prvním obsahovým balíčkem.

Strojově čitelný inventář všech nástrojů, Zrcadel, možných budoucností, sad (`kits`) a 72 dokumentů ke stažení je v souboru `inventar.json` v předávacím balíčku `MuzFriendly_Nastrojovna_Podklady_v1.zip` (v repozitáři jako `docs/nastrojovna-inventar.json`).

**Plánované funkce (zadání týmu):**

1. sjednocený katalog metodických nástrojů včetně Kurátorského plátna
2. Průvodce změnou
3. sjednocené Zrcadlo knihovny
4. širší propojení s Designovým deníkem
5. Knihovna za 30 minut (10 scénářů porad)
6. Knihovna za 30 dní
7. nástroje pro začlenění tématu do strategie knihovny
8. nástroje pro formulaci a obhajobu veřejné hodnoty
9. Metodická příručka MužFriendly
10. propojení s Možnými budoucnostmi, piloty a čítárnou

---

## A. Inventář existujících nástrojů

### A1. Dvacet metodických nástrojů (`content/tools/<id>.md`)

Všech 20 nástrojů je zveřejněných.

- **Interaktivní plátno:** každý nástroj ho má na své stránce. Data jsou v `kits/<workshop>.json`, pole `canvases`.
- **Tiskový pracovní list:** A3 v PDF i DOCX. Je jeden společný pro všech pět nástrojů workshopu (`<workshop>-pracovni-listy-a3-*`, u Porozumět `mf01-toolkit-a3-*`).
- **Stará adresa:** adresa s ID (`/nastrojovna/mf01-1/`) přesměruje na českou adresu.

Sloupce:

- **Min:** časová náročnost
- **Režim:** `mode`
- **Fáze:** `phase`
- **Plátno:** interaktivní plátno na webu
- **Tisk:** pracovní list ke stažení
- **Další krok:** `nextStep`
- **Nevyplněno / pozn.:** prázdná pole a strojově zjištěné nesrovnalosti

| ID | Veřejný název | Workshop | Min | Režim | Fáze | Výstup | Plátno | Tisk | Stav | Další krok | Nevyplněno / pozn. |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mf01-1` | [Mapa předpokladů a evidence](https://pskyrik.github.io/muzfriendly/nastrojovna/mapa-predpokladu-a-evidence/) | 01 / Porozumět | 20 | jednotlivec, tým | research | Otázka k ověření | ano (5 polí) | A3 PDF + DOCX | published | – | summary; nextStep; má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf01-2` | [Mapa životních situací](https://pskyrik.github.io/muzfriendly/nastrojovna/mapa-zivotnich-situaci/) | 01 / Porozumět | 20 | tým | research | Mapa životních situací | ano (7 polí) | A3 PDF + DOCX | published | – | summary; nextStep; má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf01-3` | [Mapa potřeb, motivací a bariér](https://pskyrik.github.io/muzfriendly/nastrojovna/mapa-potreb-motivaci-a-barier/) | 01 / Porozumět | 30 | tým | research | Mapa potřeb a bariér | ano (5 polí) | A3 PDF + DOCX | published | – | summary; nextStep; má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf01-4` | [Scénář uživatelského rozhovoru](https://pskyrik.github.io/muzfriendly/nastrojovna/scenar-uzivatelskeho-rozhovoru/) | 01 / Porozumět | 25 | jednotlivec, tým | research | Anonymizované poznámky | ano (10 otázek) | A3 PDF + DOCX | published | – | summary; nextStep; má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf01-5` | [Persona a designová výzva (HMW)](https://pskyrik.github.io/muzfriendly/nastrojovna/persona-a-designova-vyzva/) | 01 / Porozumět | 30 | tým | define | Designová výzva | ano (5 polí) | A3 PDF + DOCX | published | – | summary; nextStep; má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf02-1` | [Karty designových příležitostí](https://pskyrik.github.io/muzfriendly/nastrojovna/karty-designovych-prilezitosti/) | 02 / Navrhovat | 25 | jednotlivec, tým | research | Tři odlišné koncepty a jeden k rozpracování. | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf02-2` | [Plátno návrhu služby](https://pskyrik.github.io/muzfriendly/nastrojovna/platno-navrhu-sluzby/) | 02 / Navrhovat | 30 | jednotlivec, tým | research | Srozumitelný koncept služby. | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf02-3` | [Pět perspektiv návrhu](https://pskyrik.github.io/muzfriendly/nastrojovna/pet-perspektiv-navrhu/) | 02 / Navrhovat | 10 | jednotlivec, tým | research | Jedna prioritní změna návrhu. | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf02-4` | [Mapa uživatelské cesty a storyboard](https://pskyrik.github.io/muzfriendly/nastrojovna/mapa-uzivatelske-cesty/) | 02 / Navrhovat | 10 | jednotlivec, tým | research | Šest scén a jedno kritické místo. | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf02-5` | [Karta prototypu a experimentu](https://pskyrik.github.io/muzfriendly/nastrojovna/karta-prototypu-a-experimentu/) | 02 / Navrhovat | 10 | jednotlivec, tým | research | Testovatelný plán s odpovědností a termínem. | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf03-1` | [Audit viditelnosti a reprezentace](https://pskyrik.github.io/muzfriendly/nastrojovna/audit-viditelnosti-a-reprezentace/) | 03 / Oslovovat | 30 | jednotlivec, tým | research | Jedna doložená změna komunikace | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf03-2` | [Plátno komunikačního rámování](https://pskyrik.github.io/muzfriendly/nastrojovna/platno-komunikacniho-ramovani/) | 03 / Oslovovat | 25 | jednotlivec, tým | research | Tři alternativní sdělení | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf03-3` | [Plátno hodnotové nabídky](https://pskyrik.github.io/muzfriendly/nastrojovna/platno-hodnotove-nabidky/) | 03 / Oslovovat | 20 | jednotlivec, tým | research | Srozumitelná hodnotová nabídka | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf03-4` | [Mapa kontaktů a oslovování](https://pskyrik.github.io/muzfriendly/nastrojovna/mapa-kontaktu-a-oslovovani/) | 03 / Oslovovat | 20 | jednotlivec, tým | research | Tři cesty k potenciálním uživatelům | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf03-5` | [Karta testování sdělení](https://pskyrik.github.io/muzfriendly/nastrojovna/karta-testovani-sdeleni/) | 03 / Oslovovat | 20 | jednotlivec, tým | research | Plán kvalitativního testu | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf04-1` | [Plátno teorie změny](https://pskyrik.github.io/muzfriendly/nastrojovna/platno-teorie-zmeny/) | 04 / Ověřovat | 35 | jednotlivec, tým | evaluate | Společná hypotéza změny | ano (8 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf04-2` | [Mapa výsledků a ukazatelů](https://pskyrik.github.io/muzfriendly/nastrojovna/mapa-vysledku-a-ukazatelu/) | 04 / Ověřovat | 25 | jednotlivec, tým | evaluate | Dohodnuté ukazatele | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf04-3` | [Nástroje uživatelské zpětné vazby](https://pskyrik.github.io/muzfriendly/nastrojovna/nastroje-uzivatelske-zpetne-vazby/) | 04 / Ověřovat | 20 | jednotlivec, tým | evaluate | Přiměřený nástroj zpětné vazby | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf04-4` | [Plán evaluace](https://pskyrik.github.io/muzfriendly/nastrojovna/plan-evaluace/) | 04 / Ověřovat | 25 | jednotlivec, tým | evaluate | Realizovatelný evaluační plán | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |
| `mf04-5` | [Reflexe pilotní služby](https://pskyrik.github.io/muzfriendly/nastrojovna/reflexe-pilotni-sluzby/) | 04 / Ověřovat | 20 | jednotlivec, tým | evaluate | Rozhodnutí a další experiment | ano (6 polí) | A3 PDF + DOCX | published | – | nextStep; summary = purpose (shodný text); purpose = output (shodný text); má interaktivní plátno, ale formats neobsahuje "interactive" |

**Účel, použití, vstupy a vazby:**

| ID | Účel | Kdy použít | Vstupy | Vazby (related) |
|---|---|---|---|---|
| `mf01-1` | Odlišit poznatky od předpokladů. | Při poznávání uživatelů a přípravě designové výzvy. | Podněty, zkušenosti a otázky k ověření | mf01-2, mf01-3, mf01-4, mf01-5 |
| `mf01-2` | Porozumět životním situacím. | Při poznávání uživatelů a přípravě designové výzvy. | Podněty, zkušenosti a otázky k ověření | mf01-1, mf01-3, mf01-4, mf01-5 |
| `mf01-3` | Najít potřeby, bariéry a alternativy. | Při poznávání uživatelů a přípravě designové výzvy. | Podněty, zkušenosti a otázky k ověření | mf01-1, mf01-2, mf01-4, mf01-5 |
| `mf01-4` | Učit se ptát a naslouchat. | Při poznávání uživatelů a přípravě designové výzvy. | Podněty, zkušenosti a otázky k ověření | mf01-1, mf01-2, mf01-3, mf01-5 |
| `mf01-5` | Formulovat otevřenou designovou výzvu. | Při poznávání uživatelů a přípravě designové výzvy. | Podněty, zkušenosti a otázky k ověření | mf01-1, mf01-2, mf01-3, mf01-4 |
| `mf02-1` | Vytvořit alternativy místo prvního nápadu. | Při návrhu a ověřování služby. | Designová výzva a podněty | mf02-2, mf02-3, mf02-4, mf02-5 |
| `mf02-2` | Proměnit nápad v popis fungující služby. | Při návrhu a ověřování služby. | Designová výzva a podněty | mf02-1, mf02-3, mf02-4, mf02-5 |
| `mf02-3` | Prověřit návrh pomocí adaptace 5C. | Při návrhu a ověřování služby. | Designová výzva a podněty | mf02-1, mf02-2, mf02-4, mf02-5 |
| `mf02-4` | Zviditelnit zkušenost člověka před, během a po využití služby. | Při návrhu a ověřování služby. | Designová výzva a podněty | mf02-1, mf02-2, mf02-3, mf02-5 |
| `mf02-5` | Ověřit kritický předpoklad co nejmenším experimentem. | Při návrhu a ověřování služby. | Designová výzva a podněty | mf02-1, mf02-2, mf02-3, mf02-4 |
| `mf03-1` | Jedna doložená změna komunikace | Při přípravě komunikace konkrétní služby. | Návrh služby a komunikační materiály | mf03-2, mf03-3, mf03-4, mf03-5 |
| `mf03-2` | Tři alternativní sdělení | Při přípravě komunikace konkrétní služby. | Návrh služby a komunikační materiály | mf03-1, mf03-3, mf03-4, mf03-5 |
| `mf03-3` | Srozumitelná hodnotová nabídka | Při přípravě komunikace konkrétní služby. | Návrh služby a komunikační materiály | mf03-1, mf03-2, mf03-4, mf03-5 |
| `mf03-4` | Tři cesty k potenciálním uživatelům | Při přípravě komunikace konkrétní služby. | Návrh služby a komunikační materiály | mf03-1, mf03-2, mf03-3, mf03-5 |
| `mf03-5` | Plán kvalitativního testu | Při přípravě komunikace konkrétní služby. | Návrh služby a komunikační materiály | mf03-1, mf03-2, mf03-3, mf03-4 |
| `mf04-1` | Společná hypotéza změny | Při přípravě a reflexi pilotní služby. | Návrh služby a komunikační koncept | mf04-2, mf04-3, mf04-4, mf04-5 |
| `mf04-2` | Dohodnuté ukazatele | Při přípravě a reflexi pilotní služby. | Návrh služby a komunikační koncept | mf04-1, mf04-3, mf04-4, mf04-5 |
| `mf04-3` | Přiměřený nástroj zpětné vazby | Při přípravě a reflexi pilotní služby. | Návrh služby a komunikační koncept | mf04-1, mf04-2, mf04-4, mf04-5 |
| `mf04-4` | Realizovatelný evaluační plán | Při přípravě a reflexi pilotní služby. | Návrh služby a komunikační koncept | mf04-1, mf04-2, mf04-3, mf04-5 |
| `mf04-5` | Rozhodnutí a další experiment | Při přípravě a reflexi pilotní služby. | Návrh služby a komunikační koncept | mf04-1, mf04-2, mf04-3, mf04-4 |

Těla nástrojů mají oddíly `## Postup`, `## Pracovní pole` a `## Modelový příklad`. Kde který oddíl chybí, uvádí `inventar.json` v poli `bodySections`.

### A2. Zjištěné mezery a nesrovnalosti (k obsahové opravě)

Jde o data, ne o chyby kódu. Opravit je lze v obsahovém balíčku (soubory `tools/*.md`), schéma se nemění.

1. **Žádný nástroj nemá ve `formats` hodnotu `interactive`**, přestože všech 20 má interaktivní plátno. Filtr „Formát: Interaktivní“ v Nástrojovně proto dnes nevrací nic. Je potřeba doplnit `interactive` ke všem nástrojům.
2. **Fáze (`phase`) neodpovídají práci nástroje.**
   - Navrhovat a Oslovovat mají u všech nástrojů `research`.
   - Navrhovat by měl mít `ideate`, `prototype` a `test`, Oslovovat `communicate` (případně `test`).
   - Ověřovat má všude `evaluate`, Porozumět `research` a u výzvy `define`.
   - Filtr podle fáze je proto zavádějící.
3. **`summary` chybí** u všech nástrojů Porozumět. U ostatních je doslova stejné jako `purpose`.
4. **U Oslovovat a Ověřovat je `purpose` totožné s `output`** (např. „Plán kvalitativního testu“). Účel má říkat, k čemu nástroj slouží; výstup, co bude mít tým v ruce.
5. **`whenToUse` a `inputs` jsou v rámci workshopu shodné** pro všech pět nástrojů (jedna obecná věta). Pro Průvodce změnou je potřeba je rozlišit.
6. **Vazby jsou jen uvnitř workshopu.** `related` obsahuje vždy čtyři sourozence z téhož workshopu a `nextStep` nemá žádný nástroj. Chybí vazby přes workshopy, např. Persona a designová výzva → Karty designových příležitostí.
7. **Režim:** 18 z 20 nástrojů je `individual` i `team`. Jen Mapa životních situací a Mapa potřeb, motivací a bariér jsou čistě týmové. Je potřeba ověřit, zda to odpovídá skutečnosti.
8. **Pole `canvas`** ve schématu nástroje se nepoužívá, plátna jsou v kitech.
9. **Shodné texty u možných budoucností:** všech osm má v polích `thesis`, `summary`, `need` a `principle` aspoň jednu dvojici se shodným textem (tabulka A4). Web opakování skryje, obsah je ale chudší.

### A3. Další nástroje a interaktivní prvky mimo katalog

Nejsou to záznamy kolekce `tools`, ale fungují jako nástroje a sjednocený katalog s nimi může počítat.

| Prvek | Kde je | Data | Výstup / ukládání |
|---|---|---|---|
| Zrcadlo knihovny ×4 (40 otázek) | `/imaginace/<workshop>/#zrcadlo`, přehled `/nastrojovna/#checklisty` | `checklists/mf0X-checklist.json` | doporučení podle odpovědí, bez skóre; `mf-mirror-<id>`; kopie, .md, tisk |
| Designový deník | `/imaginace/denik/`, kapitola na stránce workshopu `#denik` | `kits/*.json` → `journal` | `mf-journals`; více deníků; export/import JSON, .md, tisk |
| Experiment do praxe ×4 (4 týdny) | `/imaginace/<workshop>/#experiment` | `challenges/mf0X-challenge.md` | jen text, bez interakce |
| Generátor „Jak bychom mohli…?“ | detail nástroje s výzvou, workshop `#hmw` | bez dat (logika v komponentě) | zápis do deníku |
| Generátor „Co kdyby…?“ | `/imaginace/navrhovat/#co-kdyby` | `kits/mf02.json` → `ideaGenerator` | kopie, zápis do deníku |
| Překladač knihovničtiny | `/imaginace/oslovovat/#prekladac` | `kits/mf03.json` → `translator` | kopie, zápis do deníku |
| Stavitel teorie změny | `/imaginace/overovat/#teorie-zmeny` | `kits/mf04.json` → `theoryOfChange` | zápis do deníku (p3) |
| Karty životních situací (4 workshopy × 6 karet) | workshop `#situace` | `kits/*.json` → `situations` (`fictional: true`) | losování, prohlížení |
| Diskusní karty (4 workshopy × 5 karet) | workshop `#diskuse` | `kits/*.json` → `discussion` | další / předchozí / náhodná |
| Studijní cesty 210 / 60 / 30 min | horní část stránky workshopu | `workshops/*.json` → `paths`, `pathOutputs` | odkazy na kroky |
| Porada „Koho naše knihovna nevidí?“ (30 min) a plátno „Z porady do praxe“ | `/proc/#porada` | `sections/proc.json` → `team` | plátno se souhlasem s uložením (`mf-proc-porada`), .md, tisk |
| 10 PROČ: výběr argumentů | `/proc/#argumenty` | `why/*.md` | výběr nejvýš tří, kopie, tisk |
| Situace z knihovnické praxe | `/proc/#dilemata` | `dilemmas/proc-situace-*.json` | rozbalení, kopírování, tisk, výběr na poradu |
| Kurátorské plátno a Kurátorské studio | `/inspirace/studio/` | `inspiration/inspirace.json` → `studio.fields` (8 polí) | `mf-studio-v1`; export/import JSON, kopie, tisk A3 |
| Atlas péče (6 oblastí, bez skóre) | `/inspirace/studio/` | `studio.care` | `mf-pece-v1` |
| Návrh nominace do čítárny | `/inspirace/studio/` | `studio.nomination` | jen stažení JSON označeného „NEODESLÁNO“; nic se neukládá ani neodesílá |
| Pracovní deska Hlasů mužů | `/hlasy-muzu/` | `public/data/hlasy-muzu.json` | `mf-pins`, `mf-notes`, `mf-tags`, `mf-team`; export |

**Kurátorské plátno** má osm polí, která jsou v `inspiration/inspirace.json`:

1. Životní situace
2. Perspektivy
3. Kulturní díla
4. Reflexe
5. Zkušenost
6. Zpřístupnění
7. Etika
8. Učení

Tiskne se přímo ze stránky ve formátu A3. Původní soubor `Kuratorske_platno_A3.pdf` z balíčku inspirace-v1 se nepoužil, protože měl chybné písmo bez české diakritiky. **Kurátorské plátno zatím není záznamem v katalogu nástrojů** (viz C1).

### A4. Osm modelových služeb (Možné budoucnosti, `content/prototypes/<id>.md`)

Všech osm je zveřejněných se stavem `validation: concept` a s interaktivním demonstrátorem (data v `kits/<workshop>.json` → `demos`).

**Skutečné pilotní služby (`pilots`) zatím nejsou žádné.** Kolekce je prázdná a stránka `/nastrojovna/#piloty` ukazuje zástupný text.

| ID | Název | Workshop | Demonstrátor | Náročnost | Nástroje | Shodné texty | Nevyplněno |
|---|---|---|---|---|---|---|---|
| `mf01-p1` | [Knihovna naslouchá](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/knihovna-nasloucha/) | mf01 | listening | střední | mf01-4, mf01-5 | thesis = principle | – |
| `mf01-p2` | [Knihovna v životních změnách](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/knihovna-v-zivotnich-zmenach/) | mf01 | life-situations | střední | mf01-4, mf01-5 | thesis = principle | – |
| `mf02-p1` | [Dílna dobrých věcí](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/dilna-dobrych-veci/) | mf02 | service-explorer | nízká | mf02-2, mf02-5 | thesis = summary; thesis = need; summary = need | – |
| `mf02-p2` | [Soboty s tátou](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/soboty-s-tatou/) | mf02 | service-explorer | nízká | mf02-2, mf02-5 | thesis = summary; thesis = need; summary = need | – |
| `mf03-p1` | [Knihovna. I když nečteš.](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/knihovna-i-kdyz-nectes/) | mf03 | campaign-explorer | nízká | mf03-1, mf03-2, mf03-3, mf03-4, mf03-5 | thesis = summary | – |
| `mf03-p2` | [Pozvi souseda](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/pozvi-souseda/) | mf03 | outreach-explorer | nízká | mf03-1, mf03-2, mf03-3, mf03-4, mf03-5 | thesis = summary | – |
| `mf04-p1` | [Puls knihovny](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/puls-knihovny/) | mf04 | pulse-explorer | nízká | mf04-1, mf04-2, mf04-3, mf04-4, mf04-5 | thesis = summary | – |
| `mf04-p2` | [Mapa komunitního dopadu](https://pskyrik.github.io/muzfriendly/nastrojovna/prototypy/mapa-komunitniho-dopadu/) | mf04 | impact-map | nízká | mf04-1, mf04-2, mf04-3, mf04-4, mf04-5 | thesis = summary | – |

### A5. Dokumenty ke stažení (inventář, soubory se nepřikládají)

Celkem je **72 záznamů** (`content/downloads/*.json`), všechny zveřejněné. Úplný seznam s ID, cestou, formátem, druhem a velikostí je v `inventar.json` → `downloads`.

| Skupina | presentation | methodology | worksheet | passport | publication | team-guide |
|---|---|---|---|---|---|---|
| 01 / Porozumět (`mf01`) | 2 | 2 | 6 | 2 | – | – |
| 02 / Navrhovat (`mf02`) | 2 | 2 | 8 | 2 | – | – |
| 03 / Oslovovat (`mf03`) | 2 | 2 | 10 | – | – | – |
| 04 / Ověřovat (`mf04`) | 2 | 2 | 10 | – | – | – |
| Proč MužFriendly? (`section: proc`) | 4 | – | 6 | – | 4 | 2 |
| Porozumět maskulinitám (`section: porozumet`) | – | – | – | – | 2 | – |

Poznámka: Designový deník je u Porozumět a Navrhovat označený `passport`, u Oslovovat a Ověřovat `worksheet`. Je potřeba ho sjednotit na `passport` (týká se `mf03-designovy-denik-*` a `mf04-designovy-denik-*`).

---

## B. Existující interaktivní funkce

Web běží staticky (Astro, GitHub Pages). **Nic se neposílá na server** a nic se nesbírá. Uživatelská data jsou jen v `localStorage` prohlížeče, vždy s prefixem `mf-`. Pomocné funkce jsou v `src/scripts/local.ts`: `load`, `save`, `remove`, `downloadText`, `downloadJson`, `copyText`.

### B1. Katalog nástrojů a filtrace (`src/pages/nastrojovna/index.astro`)

- **Seznam:** 20 nástrojů seřazených podle `code`. Řádek ukazuje workshop, název, `purpose`, minuty a stav.
- **Filtry** (rozbalovací seznamy) s živým počtem výsledků:
  - workshop
  - využití (`mode`)
  - fáze (`phase`)
  - formát (`formats`)

  Filtruje se v prohlížeči podle atributů `data-*`.
- **Omezení:**
  - filtr se nepropisuje do URL (na rozdíl od čítárny s `?police=&medium=…`)
  - text prázdného výsledku je zastaralý („Většina nástrojů zatím nemá vyplněné parametry“)
  - formát „interaktivní“ nic nevrací (A2.1)
- **Detail nástroje** (`src/pages/nastrojovna/[slug].astro`) zobrazuje:
  - fakta: K čemu slouží, Kdy jej použít, Časová náročnost, Využití, Očekávaný výstup
  - tělo v Markdownu a plátno `#platno`
  - u nástroje s výzvou generátor „Jak bychom mohli…?“
  - dokumenty ke stažení
  - související nástroje a další krok

### B2. Čtyři Zrcadla knihovny (`src/components/imaginace/Mirror.astro`)

- **Data:** `checklists/<id>.json` → `items[{id, question, hint, recommendation}]`, celkem 4 × 10 = 40 otázek.
- **Odpovědi:** ano / částečně / zatím ne / nevíme. U všech odpovědí kromě „ano“ se zobrazí `recommendation`. **Bez skóre.**
- **Ukládání:** `mf-mirror-<id>` = `{ [itemId]: 'yes' | 'partly' | 'notyet' | 'unknown' }`.
- **Výstup:** kopie textu, stažení `zrcadlo-knihovny.md`, tisk.
- **Omezení:**
  - Zrcadlo se zobrazuje jen na stránce workshopu (`#zrcadlo`); Nástrojovna na něj jen odkazuje
  - nejde vybrat priority ani naplánovat kroky

### B3. Designový deník (`src/components/imaginace/Journal.astro`, `src/scripts/journal.ts`)

- **Úložiště** `mf-journals`: `{ version: 1, active, journals: [{ id, name, created, updated, chapters: { mf01: { fields: {p1…}, taken: {…} }, … } }] }`.
- **Více deníků:** jeden na každou službu; deník lze přejmenovat i smazat (s potvrzením).
- **Kapitoly:** jedna kapitola = jeden workshop. Pole kapitoly definuje `kits/<id>.json` → `journal[{id, label, prompt, from}]`.
- **Přebírání mezi kapitolami:** pole `from` (`{workshop, field}`, `{workshop, fields}`, `{sources}`, `confirm`). Nic se nepřepíše bez souhlasu uživatele.
- **Kdo do deníku zapisuje** (událost `mf:journal`):
  - generátor „Jak bychom mohli…?“
  - generátor „Co kdyby…?“
  - Překladač knihovničtiny
  - Stavitel teorie změny
  - demonstrátory s polem `journalField`
- **Výstup:** export a import JSON, stažení .md, tisk. Přehled všech kapitol je na `/imaginace/denik/`.
- **Omezení:** plátna nástrojů do deníku zapisovat neumějí, mají vlastní úložiště.

### B4. Interaktivní plátna (`src/components/imaginace/Canvas.astro`)

- **Vlastnosti komponenty:** `storageKey`, `title`, `fields[{label, prompt}]`, `fileName`, `compact`, `consent`.
- **Úložiště:** `mf-canvas-<toolId>` = `{ f1: '…', f2: '…' }`. Varianta `consent` ukládá až po zaškrtnutí souhlasu (použito u porady v sekci Proč).
- **Výstup:** kopie, .md, tisk, vymazání.
- **Spolupráce:** jiná komponenta může pole doplnit přes `localStorage` a událost `mf:update`.
- **Data:** `kits/<workshop>.json` → `canvases[{tool, meta, instructions, fields[] | intro + questions[], example}]`.

### B5. Demonstrátory modelových služeb (`src/components/imaginace/*Demo.astro`)

Je sedm typů (`kits → demos[].kind`):

- `listening`: cyklus kroků, modelové záznamy, reflexe
- `life-situations`: rozcestník situací s nabídkami info / learning / community
- `service-explorer`: varianty služby se schématem rozsahu, programem, perspektivami a bloky
- `campaign-explorer`: komunikační rámce × formáty, náhled plakátu, editovatelný text
- `outreach-explorer`: služba × cesta oslovení, editovatelná pozvánka
- `pulse-explorer`: metody zpětné vazby a neaktivní náhled otázek; nic se nesbírá
- `impact-map`: hypotetické výsledky, doplnění hlasů a vysvětlení, bez skóre

Všechny označují obsah jako „Ukázkový koncept“. Většina umí kopii a zápis do deníku (`journalField`).

### B6. Kurátorské plátno a Kurátorské studio (`src/pages/inspirace/studio/index.astro`)

- **Kolekce:**
  - výběr ze zveřejněných položek čítárny, řazení, odebírání a vlastní název
  - 8 polí Kurátorského plátna
  - úložiště `mf-studio-v1` = `{ version: 1, title, items: [cultureId…], fields: {zivotni-situace: '…', …} }`
  - tisk A3 na šířku, kopie textu, export a import JSON (neznámá ID se přeskočí), vymazání s potvrzením
- **Atlas péče:** 6 oblastí, volné poznámky, bez skóre, úložiště `mf-pece-v1`.
- **Nominace:** formulář se souhlasem. Výsledkem je jen stažený soubor `muzfriendly-navrh-nominace-NEODESLANO.json`. Externí příjem nominací zatím neexistuje.

### B7. Ukládání, export, import a tisk: souhrn

| Funkce | Klíč `localStorage` | Export | Import | Tisk |
|---|---|---|---|---|
| Plátno nástroje | `mf-canvas-<toolId>` | .md, kopie | – | ano |
| Porada v sekci Proč | `mf-proc-porada` (po souhlasu) | .md, kopie | – | ano |
| Zrcadlo | `mf-mirror-<checklistId>` | .md, kopie | – | ano |
| Designový deník | `mf-journals` | JSON, .md | JSON | ano |
| Kurátorské studio | `mf-studio-v1` | JSON, kopie | JSON | A3 |
| Atlas péče | `mf-pece-v1` | – | – | v tisku studia |
| Hlasy mužů | `mf-pins`, `mf-notes`, `mf-tags`, `mf-team`, `mf-seen`, `mf-guess` | ano | – | – |
| Demonstrátor Knihovna naslouchá | `mf-demo-listening` | kopie | – | – |

**Tisk:**

- globální `@media print` skrývá ovládací prvky (`.no-print`)
- skript `src/scripts/print-details.ts` před tiskem rozbalí všechny `<details>`
- studio tiskne na A3 na šířku (`@page A3 landscape`)

### B8. Co lze znovu použít a co bude nové

| Plánovaná funkce | Znovu použít | Nově |
|---|---|---|
| 1 Sjednocený katalog | seznam a filtry z `/nastrojovna/`, `StatusBadge`, `toolPath`, přesměrování | filtr v URL; nové filtry (rodina nástroje, situace); položka pro Kurátorské plátno a další prvky z A3 |
| 2 Průvodce změnou | formulář s filtry (vzor čítárny), seznamy `row-link` | **nová komponenta** rozhodovacího průvodce: otázky → pravidla → doporučení s odůvodněním |
| 3 Sjednocené Zrcadlo | `Mirror.astro` a jeho úložiště `mf-mirror-<id>` (odpovědi se sdílejí se stránkami workshopů) | obal pro 40 otázek s volbou oblastí, **výběr priorit** (nejvýš 3) a **plán kroků** (pole plátna); export JSON |
| 4 Deník | `journal.ts` (kapitola je obecný klíč, ne jen mf01–mf04), vzor `journalField` | tlačítko „Uložit do deníku“ u plátna nástroje (nové pole `journalField` v `canvases`); případně kapitoly mimo workshopy |
| 5 Knihovna za 30 minut | vzor porady ze sekce Proč (`steps{time, text}`, plátno se souhlasem, `next`), `paths.team` workshopů | kolekce scénářů porad, stránka s přehledem |
| 6 Knihovna za 30 dní | `challenges` (4 týdny, Experiment do praxe), plátna, Zrcadlo, deník | kolekce programu po týdnech; volitelně lokálně ukládaný průběh (odškrtnuté kroky) |
| 7 Strategie, 8 Veřejná hodnota | kolekce `tools`, `Canvas`, tisk a .md | rozšíření schématu `tools` o nástroje bez workshopu (C1) |
| 9 Metodická příručka | kolekce `studies` (kapitoly s kotvami, PDF/DOCX přes `downloads`) | zařazení do Nástrojovny (pole `section`) |
| 10 Propojení | vazby `prototypes.tools`, `pilots.tools` / `prototype`, `programs.shelf`, `culture.shelves` | dopočítané zpětné vazby na detailu nástroje; volitelné `shelves` u porad a programu |

---

## C. Obsahové modely (návrh)

Zásady:

- **Žádná nová kolekce tam, kde stačí rozšířit existující.**
- **Nic se nekopíruje.** Otázky Zrcadla, nástroje ani texty porad se přebírají jen přes ID.
- **Nová pole jsou nepovinná**, takže stávající obsah zůstane platný.
- **Jazyk:** česky je jen veřejný text. ID a hodnoty výčtů zůstávají technické.

### C1. Rozšíření kolekce `tools` (funkce 1, 7, 8)

Strategické nástroje a nástroje veřejné hodnoty jsou nástroje jako ostatní, jen nepatří k žádnému workshopu. Kurátorské plátno se do katalogu zařadí jako odkaz na existující studio.

Změny schématu:

- `workshop` bude nepovinný
- přibude `family`
- přibude `situations`
- přibude `canvas` jako objekt pro plátno nástroje bez workshopu (nahradí nepoužívané textové pole)
- přibude `externalHref` pro nástroj, který žije na jiné stránce webu

```ts
family: z.enum(['imaginace', 'strategie', 'verejna-hodnota', 'kuratorstvi', 'sebereflexe']).default('imaginace'),
workshop: reference('workshops').optional(),            // dosud povinné
situations: z.array(z.string()).default([]),             // ID situací Průvodce změnou (C2)
canvas: z.object({
  meta: z.string().default(''), instructions: z.string().default(''),
  fields: z.array(field).default([]), example: z.string().default(''),
  journalField: z.string().optional(),
}).optional(),
externalHref: z.string().optional(),                     // např. '/inspirace/studio/'
```

Ukázka nového strategického nástroje `content/tools/strategie-01.md`:

```yaml
---
title: Mapa strategických priorit
urlSlug: mapa-strategickych-priorit
status: review
updated: '2026-12-12'
code: STR.1
family: strategie
purpose: Propojit téma lidí, které knihovna dnes nevidí, s cíli platné koncepce knihovny.
whenToUse: Při přípravě nebo revizi koncepce či ročního plánu.
minutes: 45
mode: [team]
phase: [define]
formats: [interactive, pdf, editable]
inputs: [Platná koncepce knihovny, Výstup ze Zrcadla knihovny]
output: Dva až tři strategické cíle s vazbou na existující dokumenty.
situations: [strategie]
canvas:
  meta: 45 min • vedení a tým
  fields:
    - { label: Které cíle koncepce se tématu týkají?, prompt: Citujte konkrétní cíl, ne obecné poslání. }
    - { label: Koho tyto cíle dnes nedosahují?, prompt: Pozorování, ne domněnky. }
  example: 'Příklad (modelový): …'
related: [hodnota-01]
---

## Postup
…
```

Ukázka položky pro Kurátorské plátno `content/tools/kuratorske-platno.md`. Nemá vlastní plátno, odkazuje do studia:

```yaml
---
title: Kurátorské plátno
urlSlug: kuratorske-platno
status: review
updated: '2026-12-12'
code: KUR.1
family: kuratorstvi
purpose: Sestavit tematickou kolekci kulturních děl s reflexí, přístupností a etikou.
minutes: 60
mode: [individual, team]
phase: [ideate]
formats: [interactive]
output: Kurátorská kolekce s vyplněným plátnem (tisk A3, JSON).
externalHref: /inspirace/studio/
---
```

ID nových nástrojů: `strategie-01` … a `hodnota-01` …. Kódy `STR.1` a `VH.1` jsou interní jako u ostatních nástrojů.

### C2. Průvodce změnou (funkce 2): nová jednosouborová kolekce `toolbox`

Jde o stejný vzor jako `inspiration`, kde jsou texty sekce Inspirace v jednom souboru. Soubor `content/toolbox/nastrojovna.json` ponese:

- texty rozcestníku
- rozhodovací logiku průvodce
- nastavení sjednoceného Zrcadla (C4)

Rozhodovací logika jsou **explicitní pravidla**, ne skóre ani AI. Každé doporučení má odůvodnění, které se uživateli zobrazí.

```ts
const recommendation = z.object({
  type: z.enum(['tool', 'meeting', 'sprint', 'mirror', 'workshop', 'prototype', 'shelf', 'handbook', 'journal']),
  id: z.string(),                 // ID v příslušné kolekci; build ověří, že existuje
  why: z.string(),                // veřejné odůvodnění
});
const toolbox = defineCollection({
  loader: json('toolbox'),
  schema: z.object({
    ...base,
    lead: z.array(z.string()).default([]),
    guide: z.object({
      title: z.string(),
      intro: z.string().default(''),
      questions: z.array(z.object({
        id: z.string().regex(/^[a-z0-9-]+$/), label: z.string(), multiple: z.boolean().default(false),
        options: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), label: z.string(), hint: z.string().default('') })).min(2),
      })).min(1),
      // when: { situace: [...], cas: [...], rezim: [...] }; chybějící klíč = jakákoli odpověď
      rules: z.array(z.object({ id: z.string(), when: z.record(z.string(), z.array(z.string())), recommend: z.array(recommendation).min(1).max(5) })).min(1),
      fallback: z.array(recommendation).min(1),
      note: z.string().default(''),
    }),
    mirror: mirrorConfig,          // C4
  }),
});
```

Ukázka (zkrácená):

```json
{
  "title": "Nástrojovna",
  "status": "review",
  "updated": "2026-12-12",
  "lead": ["Nástroje, se kterými můžete začít hned."],
  "guide": {
    "title": "Průvodce změnou",
    "intro": "Odpovězte na tři otázky. Průvodce doporučí, čím začít, a vysvětlí proč.",
    "questions": [
      { "id": "situace", "label": "Co teď řešíte?", "options": [
        { "id": "nezname-potreby", "label": "Nevíme, koho nevidíme a proč" },
        { "id": "mame-napad", "label": "Máme nápad na službu" },
        { "id": "nedari-se-oslovit", "label": "Službu máme, ale nedaří se oslovit" },
        { "id": "obhajoba", "label": "Potřebujeme obhájit hodnotu služby" },
        { "id": "strategie", "label": "Chceme téma dostat do koncepce knihovny" } ] },
      { "id": "cas", "label": "Kolik máte času?", "options": [
        { "id": "30-min", "label": "30 minut na poradě" },
        { "id": "pul-dne", "label": "Půl dne" },
        { "id": "30-dni", "label": "Měsíc" } ] },
      { "id": "rezim", "label": "Jak budete pracovat?", "options": [
        { "id": "sam", "label": "Sám nebo sama" },
        { "id": "tym", "label": "V týmu" } ] }
    ],
    "rules": [
      { "id": "potreby-porada", "when": { "situace": ["nezname-potreby"], "cas": ["30-min"] },
        "recommend": [
          { "type": "meeting", "id": "porada-koho-nevidime", "why": "Za 30 minut odliší pozorování od domněnek a skončí jedním krokem." },
          { "type": "mirror", "id": "mf01-checklist", "why": "Deset otázek ukáže, kde o lidech v komunitě víte málo." } ] }
    ],
    "fallback": [ { "type": "tool", "id": "mf01-1", "why": "Mapa předpokladů a evidence je dobrý začátek v jakékoli situaci." } ],
    "note": "Průvodce nic neukládá ani neodesílá."
  },
  "mirror": { "…": "viz C4" }
}
```

### C3. Knihovna za 30 minut (funkce 5): nová kolekce `meetings`

Scénáře porad mají stejný tvar jako existující porada v sekci Proč (`sections/proc.json` → `team`). Ta se stane prvním scénářem s ID `porada-koho-nevidime`. Na stránce Proč zůstane, jen bude brát obsah z nové kolekce, aby nebyl dvakrát. Plátno porady používá stejnou komponentu `Canvas` se souhlasem s uložením.

```ts
const meetings = defineCollection({
  loader: json('meetings'),
  schema: z.object({
    ...base,
    order: z.number().int(),
    question: z.string(),                                   // hlavní otázka porady
    minutes: z.literal(30).default(30),
    people: z.string().default(''),                         // např. „3–20 osob · facilitátor“
    materials: z.array(z.string()).default([]),
    steps: z.array(z.object({ time: z.string(), text: z.string(), ref: z.string().optional() })).min(3),
    output: z.string(),
    canvasTitle: z.string().default('Z porady do praxe'),
    canvas: z.array(z.string()).min(1),
    situations: z.array(z.string()).default([]),             // ID situací průvodce
    tools: z.array(reference('tools')).default([]),
    checklist: reference('checklists').optional(),
    shelves: z.array(reference('shelves')).default([]),
    next: z.array(z.object({ when: z.string(), ref: z.string() })).default([]),
    journalField: z.string().optional(),
  }),
});
```

```json
{
  "title": "Kdo u nás chybí?",
  "status": "review",
  "updated": "2026-12-12",
  "order": 2,
  "question": "Které skupiny mužů naše služby dnes nevyužívají a co o nich víme?",
  "people": "3–12 osob · facilitátor",
  "materials": ["Mapa předpokladů a evidence (A3)", "lepicí papírky"],
  "steps": [
    { "time": "00–05", "text": "Každý napíše tři skupiny, které podle něj chybí." },
    { "time": "05–15", "text": "Roztřiďte je na pozorování a domněnky.", "ref": "/nastrojovna/mf01-1/" },
    { "time": "15–25", "text": "Vyberte jednu skupinu a otázku, kterou potřebujete zjistit." },
    { "time": "25–30", "text": "Dohodněte první krok, odpovědnou osobu a termín." }
  ],
  "output": "Jedna otázka k ověření a jeden konkrétní krok.",
  "canvas": ["Koho jsme vybrali?", "Co víme?", "Co jen předpokládáme?", "První krok: kdo a do kdy?"],
  "situations": ["nezname-potreby"],
  "tools": ["mf01-1"],
  "checklist": "mf01-checklist",
  "next": [{ "when": "Chceme lidi poznat", "ref": "/nastrojovna/mf01-4/" }]
}
```

### C4. Sjednocené Zrcadlo knihovny (funkce 3): nastavení v `toolbox`, otázky beze změny

Čtyřicet otázek zůstává ve čtyřech souborech `checklists/*.json`. Stránka sjednoceného Zrcadla je načte, takže odpovědi se sdílejí se Zrcadly na stránkách workshopů (stejné klíče `mf-mirror-<id>`). Nové je jen nastavení pohledu: oblasti, výběr priorit a plán kroků.

```ts
const mirrorConfig = z.object({
  title: z.string(),
  intro: z.string().default(''),
  areas: z.array(z.object({ checklist: reference('checklists'), label: z.string(), question: z.string() })).length(4),
  maxPriorities: z.number().int().min(1).max(5).default(3),
  planFields: z.array(field).min(1),          // pole plánu pro každou prioritu
  note: z.string().default(''),
});
```

Ke každé otázce v `checklists/*.json` lze nepovinně doplnit `tools: string[]`, tedy ID nástrojů, které s doporučením pomohou. Stávající data zůstanou platná.

```json
"mirror": {
  "title": "Zrcadlo knihovny",
  "intro": "Čtyřicet otázek ve čtyřech oblastech. Odpovídejte podle skutečné praxe; výsledkem jsou priority a kroky, ne skóre.",
  "areas": [
    { "checklist": "mf01-checklist", "label": "Porozumět", "question": "Jak dobře rozumíme mužům v naší komunitě?" },
    { "checklist": "mf02-checklist", "label": "Navrhovat", "question": "Jak navrhujeme služby?" },
    { "checklist": "mf03-checklist", "label": "Oslovovat", "question": "Jak oslovujeme lidi?" },
    { "checklist": "mf04-checklist", "label": "Ověřovat", "question": "Jak se učíme?" }
  ],
  "maxPriorities": 3,
  "planFields": [
    { "label": "Co konkrétně změníme?", "prompt": "Jedna věta." },
    { "label": "První krok: kdo a do kdy", "prompt": "" },
    { "label": "Jak poznáme, že se to povedlo?", "prompt": "" }
  ],
  "note": "Zrcadlo není hodnocení ani certifikace."
}
```

Priority a plán se uloží pod nový klíč `mf-mirror-plan-v1` = `{ priorities: [{ checklist, item }], plan: { '<checklist>/<item>': { f1, f2, f3 } } }`, s exportem a importem JSON.

### C5. Knihovna za 30 dní (funkce 6): nová kolekce `sprints`

Čtyřtýdenní program skládá existující prvky: Zrcadlo, porady, nástroje, deník a Experiment do praxe. Experiment zůstává v `challenges` a program na něj jen odkazuje. Název `programs` je už obsazený programy čítárny, proto `sprints`.

```ts
const sprints = defineCollection({
  loader: json('sprints'),
  schema: z.object({
    ...base,
    goal: z.string(),
    weeks: z.array(z.object({
      week: z.number().int().min(1).max(4),
      title: z.string(),
      goal: z.string(),
      tasks: z.array(z.object({
        id: z.string().regex(/^[a-z0-9-]+$/), label: z.string(),
        minutes: z.number().int().positive().optional(), ref: z.string().optional(), who: z.string().default(''),
      })).min(1),
      output: z.string(),
    })).length(4),
    challenge: reference('challenges').optional(),
    meetings: z.array(reference('meetings')).default([]),
    shelves: z.array(reference('shelves')).default([]),
    journalField: z.string().optional(),
    caveat: z.string().default(''),
  }),
});
```

```json
{
  "title": "Knihovna za 30 dní",
  "status": "review",
  "updated": "2026-12-12",
  "goal": "Za čtyři týdny ověřit jeden malý experiment s lidmi, které knihovna dnes nevidí.",
  "weeks": [
    { "week": 1, "title": "Podívat se do zrcadla", "goal": "Vybrat jednu prioritu.",
      "tasks": [
        { "id": "t1", "label": "Vyplňte Zrcadlo knihovny", "minutes": 30, "ref": "/nastrojovna/zrcadlo/" },
        { "id": "t2", "label": "Porada: Kdo u nás chybí?", "minutes": 30, "ref": "/nastrojovna/porady/kdo-u-nas-chybi/" } ],
      "output": "Jedna priorita a otázka k ověření." },
    { "week": 2, "title": "Poznat", "goal": "…", "tasks": [ { "id": "t3", "label": "Tři rozhovory", "ref": "/nastrojovna/mf01-4/" } ], "output": "…" },
    { "week": 3, "title": "Navrhnout a vyzkoušet", "goal": "…", "tasks": [ { "id": "t4", "label": "Karta prototypu a experimentu", "ref": "/nastrojovna/mf02-5/" } ], "output": "…" },
    { "week": 4, "title": "Vyhodnotit", "goal": "…", "tasks": [ { "id": "t5", "label": "Reflexe pilotní služby", "ref": "/nastrojovna/mf04-5/" } ], "output": "Rozhodnutí o dalším kroku." }
  ],
  "challenge": "mf02-challenge",
  "caveat": "Pět rozhovorů je vzdělávací cíl, ne reprezentativní vzorek."
}
```

Průběh (odškrtnuté úkoly) se uloží lokálně: `mf-sprint-<id>` = `{ done: ['t1', …], notes: {…} }`.

### C6. Metodická příručka (funkce 9): kolekce `studies`, bez nové entity

Příručka je delší text s kapitolami, stejně jako studie a průvodce oborem. Navržené rozšíření:

- `kind` dostane novou hodnotu `handbook`
- přibude `section: 'porozumet' | 'nastrojovna'` (výchozí `porozumet`)
- dokumenty ke stažení dostanou `section: 'nastrojovna'` (dnes jen `proc` nebo `porozumet`)

```yaml
---
title: Metodická příručka MužFriendly
status: review
updated: '2026-12-12'
kind: handbook
section: nastrojovna
authors: [Tým projektu Muži 35+ v knihovnách]
pdf: nastrojovna-prirucka-pdf
docx: nastrojovna-prirucka-docx
chapters:
  - { id: kapitola-1, title: Proč a pro koho }
  - { id: kapitola-2, title: Jak začít v jedné knihovně }
references: [ifla-unesco-2022]
---

## Proč a pro koho {#kapitola-1}
…
```

Text příručky má na nástroje, porady a Zrcadlo odkazovat adresami webu (`/nastrojovna/mf01-1/`), ne je přepisovat.

### C7. Propojení (funkce 10)

- **Možné budoucnosti → nástroje:** vazba už existuje (`prototypes.tools`). Detail nástroje si blok „Kde se nástroj používá“ dopočítá.
- **Piloty:** schéma `pilots` (`library`, `place`, `period`, `costs`, `prototype`, `tools`) stačí, chybí jen obsah. Pilot smí vzniknout jen ze skutečně realizované služby.
- **Čítárna:** porady a program mají nepovinné `shelves` (tematická police jako kulturní podnět). Kurátorské plátno je v katalogu přes `externalHref`.
- **Situace průvodce:** pole `situations` u nástrojů a porad je jediný slovník, který propojuje průvodce, katalog a porady. Seznam situací a jejich ID definuje `toolbox.guide.questions[id=situace].options`.

### C8. Co do nového obsahu nepatří

- Kopie otázek Zrcadla, polí pláten ani textů porady ze sekce Proč. Vždy jen odkaz přes ID.
- Skóre, body, „úroveň MužFriendly“ ani certifikace.
- Tvrzení o účinnosti nástrojů nebo programů. Porady a program jsou **koncept**, dokud je knihovny neověří.

---

## D. Doporučená informační architektura

Existující adresy nástrojů (`/nastrojovna/<urlSlug>/`), možných budoucností a pilotů i jejich ID zůstávají.

Nástroje leží přímo pod `/nastrojovna/`, proto nové podstránky dostanou **rezervované názvy**, které nesmí použít žádný `urlSlug` (build to bude hlídat):

- `katalog`
- `pruvodce`
- `zrcadlo`
- `porady`
- `30-dni`
- `strategie`
- `verejna-hodnota`
- `prirucka`
- `prototypy`
- `piloty`

| URL | Obsah | Zdroj |
|---|---|---|
| `/nastrojovna/` | rozcestník: zkrácený Průvodce změnou, cesty 30 minut a 30 dní, Zrcadlo, výběr nástrojů, Možné budoucnosti, piloty | toolbox, tools, meetings, sprints |
| `/nastrojovna/katalog/` | sjednocený katalog s filtry v URL (`?rodina=&workshop=&cas=&rezim=&faze=&format=&situace=`) | tools |
| `/nastrojovna/<urlSlug>/` | detail nástroje (beze změny); nástroj s `externalHref` nabídne odkaz na stránku, kde žije | tools |
| `/nastrojovna/pruvodce/` | Průvodce změnou (odpovědi v URL, aby šlo výsledek sdílet) | toolbox.guide |
| `/nastrojovna/zrcadlo/` | sjednocené Zrcadlo (`?oblast=porozumet…`), priority a plán | checklists, toolbox.mirror |
| `/nastrojovna/porady/` a `/nastrojovna/porady/<id>/` | Knihovna za 30 minut: 10 scénářů | meetings |
| `/nastrojovna/30-dni/` (`#tyden-1` … `#tyden-4`) | Knihovna za 30 dní | sprints |
| `/nastrojovna/strategie/`, `/nastrojovna/verejna-hodnota/` | přehled rodiny nástrojů (filtrovaný katalog s úvodem) | tools (`family`) |
| `/nastrojovna/prirucka/` (`#kapitola-N`) | Metodická příručka | studies (`section: nastrojovna`) |
| `/nastrojovna/prototypy/<urlSlug>/` | beze změny | prototypes |
| `/nastrojovna/piloty/<id>/` | beze změny | pilots |
| `/imaginace/denik/` | Designový deník zůstává v Imaginaci, Nástrojovna na něj odkazuje | kits |
| `/inspirace/studio/` | Kurátorské studio zůstává v Inspiraci, katalog na něj odkazuje | inspiration |

**Kotvy dnešní stránky** `/nastrojovna/` (`#toolkit`, `#checklisty`, `#pruvodce`, `#prototypy`, `#piloty`) zůstanou na rozcestníku, aby fungovaly odkazy odjinud. Titulní stránka například odkazuje na `#pruvodce`.

Pozor na kolizi názvů: dnešní kotva `#pruvodce` patří bloku „Navrhněte vlastní službu“, nový Průvodce změnou bude na `/nastrojovna/pruvodce/`. Doporučujeme blok přesunout na kotvu `#navrh-sluzby` (a upravit odkaz z titulní stránky) a na `#pruvodce` dát zkrácený Průvodce změnou.

Navigace uvnitř sekce:

1. Průvodce změnou
2. Knihovna za 30 minut
3. Knihovna za 30 dní
4. Zrcadlo knihovny
5. Katalog nástrojů
6. Strategie a veřejná hodnota
7. Metodická příručka
8. Možné budoucnosti a piloty

Hlavní menu webu se nemění (05 Nástrojovna).

---

## E. Vizuální integrace

**Grafické assety „MužFriendly Sketchnotes“ do repozitáře zatím importované nebyly.** Složka `public/images/` je prázdná a ve zdrojích ani obsahu není žádný odkaz na ilustrace. Identifikátory ilustrací proto zatím neexistují.

Současný vizuální jazyk Nástrojovny (podrobně v `DESIGN_SYSTEM.md`):

- typografie, linky a geometrické motivy workshopů (`WorkshopMotif`: čočka, skládané čtverce, vlny signálu, trojúhelník s měřítkem)
- barvy jen MUNI modrá #0000DC, FF MU #4BC8FF, černá a bílá
- žádné zaoblené karty
- poznámky bez rámečků
- prostrkané popisky velkými písmeny jen pro krátká metadata

Návrh pro případný import Sketchnotes:

- soubory SVG nebo PNG ve `public/images/sketchnotes/<id>.svg`
- ID ve tvaru `sk-<tema>-<nn>` (např. `sk-porada-01`)
- nepovinné pole `illustration: { id, alt }` u `tools`, `meetings`, `sprints` a v `toolbox`
- každá ilustrace s povinným alternativním textem a s licencí uvedenou v předávacím soupisu

Ilustrace mají doprovázet rozcestník, porady a program, ne každý řádek katalogu.

---

## F. Předávací balíček

`MuzFriendly_Nastrojovna_Podklady_v1.zip` obsahuje:

| Cesta v ZIP | Obsah |
|---|---|
| `README.md` | co balíček obsahuje a z jakého commitu vychází |
| `NASTROJOVNA_HANDOFF.md` | tento dokument |
| `inventar.json` | strojově čitelný inventář: nástroje, Zrcadla, možné budoucnosti, kity, experimenty, Kurátorské plátno a 72 dokumentů s ID |
| `docs/` | `PRO_CHATGPT.md`, `CONTENT_SCHEMA.md`, `CONTENT_HANDOFF.md`, `ROUTES.md`, `DESIGN_SYSTEM.md` |
| `schema/content.config.excerpt.ts` | relevantní části `src/content.config.ts` |
| `content/tools/` | 20 nástrojů |
| `content/checklists/` | 4 Zrcadla knihovny (40 otázek) |
| `content/kits/` | `mf01.json`–`mf04.json`: plátna, deník, karty, facilitace, demonstrátory |
| `content/prototypes/` | 8 modelových služeb |
| `content/challenges/` | 4 Experimenty do praxe |
| `content/workshops/` | 4 workshopy (studijní cesty včetně 30minutové, vazby) |
| `content/sections/proc.json` | porada „Koho naše knihovna nevidí?“, vzor pro Knihovnu za 30 minut |
| `content/inspiration/inspirace.json` | Kurátorské plátno, Atlas péče, nominace |

Balíček **neobsahuje**:

- soubory PDF, DOCX ani PPTX (jen jejich inventář)
- data rozhovorů Hlasů mužů
- osobní ani přístupové údaje
