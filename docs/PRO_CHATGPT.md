# MužFriendly knihovny: podklad pro ChatGPT

_Stav k 2026-12-13: web má osm hlavních sekcí (Inspirace a Čítárna jsou od 2026-12-13 samostatné; změna je ve větvi `ia/osm-sekci`, dokud ji tým neschválí). Žádný obsah nečeká v revizi. Připravuje se rozšíření Nástrojovny; technické podklady, inventář a návrhy datových modelů jsou v `NASTROJOVNA_HANDOFF.md`._

Připravuješ odborný obsah pro web „MužFriendly knihovny“. Web staví a spravuje Claude (Claude Code), obsah dodáváš ty, o obsahu a postupu rozhoduje tým projektu. Tento dokument popisuje, co na webu je, jakou terminologii používat, jaké zásady platí a v jakém formátu obsah předávat. Co máš připravit, ti zadám zvlášť.

## Projekt

- **Projekt:** Muži 35+ v knihovnách: redesign služeb pro novou maskulinitu (VISK2/1522000028), podpořený v roce 2026 Ministerstvem kultury ČR v programu VISK 2.
- **Realizátor:** Katedra informačních studií a knihovnictví Filozofické fakulty Masarykovy univerzity, odpovědný řešitel Petr Škyřík.
- **Pro koho web je:** knihovnice a knihovníci veřejných knihoven a vedení knihoven.
- **Web:** https://pskyrik.github.io/muzfriendly/
- **Repozitář:** https://github.com/pskyrik/muzfriendly

## Terminologie (závazná pro veškerý veřejný text)

| Nepoužívat | Používat | Krátký podtitul (lze uvést) |
|---|---|---|
| Akademie MužFriendly | **Imaginace** | Od představivosti ke změně. |
| MužFriendly Toolkit | **Nástrojovna** | |
| Design Passport | **Designový deník** | |
| MužFriendly Challenge | **Experiment do praxe** | |
| Teoretické karty | **Perspektivy** | odborné koncepty a jejich význam pro knihovny |
| Ukázkové prototypy | **Možné budoucnosti** | ukázkové prototypy knihovnických služeb |
| Sebehodnoticí checklist | **Zrcadlo knihovny** | nástroj pro týmovou sebereflexi |
| Profesní dilemata | **Otázky bez snadných odpovědí** | |
| Výzkumný atlas | **Hlasy mužů** | |

Imaginace není klasická akademie, e-learning (LMS) ani certifikační program. Je to hravý, intelektuálně podnětný a experimentální prostor. Nenabízí hotové recepty ani jedinou správnou cestu.

Technické názvy složek a polí (`theory-cards`, `checklists`, `dilemmas`, `challenges`, `prototypes` …) zůstávají beze změny. Mění se jen veřejný text.

Hlavní sekce: 01 Proč MužFriendly?, 02 Porozumět maskulinitám, 03 Hlasy mužů, 04 Imaginace, 05 Nástrojovna, 06 Inspirace, 07 Čítárna, 08 O projektu. V navigaci a odkazech **Čítárna**, plný název **Biblioterapeutická čítárna MužFriendly**. Titulní stránka je rozdělená do celků I Porozumět světu mužů (01–03), II Měnit knihovny (04–05), III Objevovat nové možnosti (06–07).

Inspirace (hlavní myšlenka „Knihovny mohou být i jiné.“) je profesní prostředí pro knihovníky: **Laboratoř inspirace** (příklady praxe, projekty a organizace) a **Knihovna pro knihovníky** (literatura, podcasty, programy, metodika). Čítárna (hlavní myšlenka „Příběhy, které rozšiřují možnosti mužství.“) je kulturní a kurátorské prostředí pro knihovníky i veřejnost: čtrnáct tematických polic, kulturní itineráře a **Kurátorské studio** s **Kurátorským plátnem**, **Atlasem péče** a návrhem díla. Neodkazujte na Čítárnu jako na část Inspirace. Nástroje v Nástrojovně jsou **metodické nástroje**.

Pracovní názvy plánovaných částí Nástrojovny (zatím neexistují, viz `NASTROJOVNA_HANDOFF.md`): **Průvodce změnou**, **Knihovna za 30 minut** (scénáře porad), **Knihovna za 30 dní** (čtyřtýdenní program), **sjednocené Zrcadlo knihovny**, **Metodická příručka MužFriendly**.

## Struktura čtyř workshopů (definitivní)

| Interní ID | Veřejně | Název | Hlavní otázka | Výstup | Adresa |
|---|---|---|---|---|---|
| mf01 | 01 / Porozumět | Porozumění maskulinitám a mužům 35+ | Koho naše knihovna (možná) nevidí? | Podněty z uživatelského poznávání a designová výzva. | /imaginace/porozumet/ |
| mf02 | 02 / Navrhovat | Design služeb pro muže 35+ | Jakou hodnotu můžeme vytvořit? | Prototyp služby a plán jeho ověření. | /imaginace/navrhovat/ |
| mf03 | 03 / Oslovovat | Komunikace, která muže osloví | Jak dostaneme tuto hodnotu k lidem? | Komunikační koncept a strategie oslovování uživatelů. | /imaginace/oslovovat/ |
| mf04 | 04 / Ověřovat | Wellbeing, dopad a evaluace | Jak poznáme, že to má smysl? | Teorie změny a evaluační plán. | /imaginace/overovat/ |

Zmapování potřeb patří do prvního workshopu. Druhý se věnuje designu služeb, třetí samostatně komunikaci, čtvrtý dopadu a evaluaci.

Obsahové oblasti zbývajících workshopů, jak je web zatím uvádí:
- **Navrhovat:** knihovna jako sociální infrastruktura; genderově senzitivní design; 5C Framework; zahraniční inspirace; participativní design; prototypování a validace.
- **Oslovovat:** obraz knihovny a symbolické bariéry; narativy maskulinity; framing a stigma; hodnotová nabídka; outreach; testování komunikace.
- **Ověřovat:** wellbeing a zdravé maskulinity; sociální vazby a sounáležitost; profesní hranice knihovníka; teorie změny; evaluační metody; organizační učení.

### Interní a veřejné identifikátory

- `mf01`–`mf04`, `MF01`, `MF01.1`, `MF01-P1` jsou **jen interní** identifikátory. Používej je v názvech souborů, v polích `code` a ve vazbách.
- **Nepiš je do veřejného textu** (nadpisy, popisy, instrukce, názvy dokumentů). Ve veřejném textu piš „01 / Porozumět“, „workshop Navrhovat“, „nástroj Mapa předpokladů a evidence“.
- Nástroje a možné budoucnosti mají srozumitelné české adresy bez diakritiky (pole `urlSlug`), např. `/nastrojovna/platno-navrhu-sluzby/`. Staré adresy s ID web přesměruje.

## Co je na webu hotové

| | Oblast | Adresa | Stav |
|---|---|---|---|
| 01 | Proč MužFriendly? | /proc/ | zveřejněno včetně zdrojů a všech tiskovin |
| 02 | Porozumět maskulinitám | /porozumet/ | zveřejněno: studie, průvodce oborem, glosář (50 hesel), dimenze, atlas, spory, Akademická knihovna. Mapování ID v MIGRACE_POROZUMET.md |
| 03 | Hlasy mužů | /hlasy-muzu/ | hotovo: průzkumník 159 rozhovorů |
| 04 | Imaginace | /imaginace/ | všechny čtyři workshopy zveřejněné |
| 05 | Nástrojovna | /nastrojovna/ | zveřejněno: 20 metodických nástrojů s interaktivním plátnem, 4 Zrcadla knihovny (40 otázek), 8 možných budoucností s demonstrátorem, Designový deník. Skutečné piloty zatím žádné. Rozšíření se připravuje (`NASTROJOVNA_HANDOFF.md`) |
| 06 | Inspirace | /inspirace/ | zveřejněno: Laboratoř inspirace (13 projektů), Knihovna pro knihovníky (14 programů). Mapování v MIGRACE_INSPIRACE.md |
| 07 | Čítárna (Biblioterapeutická čítárna MužFriendly) | /citarna/ | zveřejněno: 101 položek, 14 polic, 8 itinerářů, Kurátorské studio s Atlasem péče. Staré adresy /inspirace/citarna/… přesměrovány |
| 08 | O projektu | /projekt/ | základní text a kontakty |

### Stránka workshopu (vzor: Porozumět)

Každý workshop má stejnou stránku. Nahoře volba studijní cesty, pak sedm částí:

1. **Studijní cesty:** 210 min (kompletní workshop podle scénáře facilitace), 60 min (samostudium), 30 min (na poradě). Každý krok má odkaz na konkrétní místo webu a každá cesta má jasný výstup.
2. **Úvod:** anotace, vzdělávací cíle, pět klíčových otázek, otázka bez snadné odpovědi (dva pohledy + otevřená otázka).
3. **Perspektivy:** odborné koncepty, každý s typem tvrzení, krátkým textem, otázkou pro knihovnu a zdrojem.
4. **Hlasy mužů:** tematické postřehy z projektových rozhovorů + odkaz do průzkumníku. Oddíl je ve všech čtyřech workshopech; každý čte stejný soubor 159 záznamů z jiného úhlu (viz Zásady obsahu).
5. **Vzdělávání:** prezentace ke stažení, metodika facilitace po blocích (čas, slidy, instrukce, výstup, nástroj), samostudium, týmová varianta.
6. **Nástroje:** pět pracovních nástrojů (každý má interaktivní plátno na webu), karty životních situací, diskusní karty, pracovní listy k tisku.
7. **Možné budoucnosti:** dvě ukázkové služby s interaktivním demonstrátorem.
8. **Do praxe:** Zrcadlo knihovny (interaktivní, doporučení podle odpovědí, bez skóre), Experiment do praxe, generátor „Jak bychom mohli…?“, kapitola Designového deníku, všechny dokumenty ke stažení, odborné zdroje, odkaz na další workshop.

Vše se ukládá jen v prohlížeči uživatele, bez registrace.

**Designový deník** je jedno průběžně rozvíjené portfolio služby. Uživatel může mít více samostatných deníků (jeden na každou navrhovanou službu), exportovat je a importovat (JSON). Kapitoly na sebe navazují: pole kapitoly může převzít text z dřívější kapitoly (`from`, viz kits). Převzatý text je editovatelný; když se zdroj později změní, deník uživatele upozorní a nic nepřepíše bez jeho rozhodnutí.

### Co obsahoval balíček prvního workshopu (vzor pro další tři)

Anotace; 6 vzdělávacích cílů; 5 klíčových otázek; 6 perspektiv; 6 tematických postřehů z rozhovorů; prezentace (38 slidů, PPTX + PDF); metodika facilitace 210 min (9 bloků); samostudijní cesta 60 min (7 kroků); týmová varianta 30 min (4 kroky); 5 pracovních nástrojů s poli plátna; 6 karet životních situací; 5 diskusních otázek; 2 možné budoucnosti s daty pro demonstrátor; Zrcadlo knihovny (10 položek); Experiment do praxe; kapitola Designového deníku (6 polí); 8 bibliografických záznamů; 12 dokumentů ke stažení.

## Zásady obsahu (nepřekročitelné)

- **Rozhovory s muži nejsou výzkum.** Realizátoři projektu, knihovníci a studující KISK oslovovali muže ve svém okolí, aby se učili ptát a naslouchat (159 záznamů, šest otevřených otázek). Piš „muži v rozhovorech“, „postřehy z rozhovorů“, „projektové rozhovory“.
- Nepoužívej „výsledky našeho výzkumu“, „výzkumný vzorek“, „respondenti“, „zjištění“ (u rozhovorů) ani tvrzení o českých mužích obecně.
- Postřehy z rozhovorů (`insights`) jsou **tematické interpretace**, ne výsledky systematického kódování. Číslo 159 je velikost celého souboru, ne četnost tématu. Nedělej z něj procenta ani grafy četností.
- Každý workshop má vlastní tematické interpretace **téhož** souboru 159 záznamů. Nevytvářej duplicitní databázi ani nové tematické statistiky:
  - Porozumět: potřeby, situace a bariéry;
  - Navrhovat: designové příležitosti;
  - Oslovovat: postoje, jazyk a mentální modely;
  - Ověřovat: předpoklady a otázky k ověření.
- Doslovné výpovědi mužů do obsahu nepřidávej. Pokud je budeš chtít použít, navrhni je a tým je schválí; web je pak doplní z existujících anonymizovaných dat.
- Nevymýšlej citace, autory, roky, DOI, ISBN ani URL. Pokud si údajem nejsi jistý, pole vynech a nejistotu popiš v poznámce pro Claude (mimo balíček).
- Do veřejných textů nepiš pracovní a ověřovací poznámky („ověřit“, „OVĚŘIT“, „neověřeno“, „čeká na kontrolu“). Tým 2026-12-12 rozhodl, že web žádné ověřovací příznaky nezobrazuje; stav ověření patří do interních polí (`verified`, `contentNoteChecked`, `languageStatus` …) a do poznámky pro Claude. Odborná omezení („přenos na muže 35+ zatím nedoložen“) a označení konceptů („ukázkový koncept“, „modelový příklad“) zůstávají: nejsou to pracovní poznámky.
- Nevydávej fiktivní příklady za skutečnou praxi. Ukázkové příklady označ `claim: example` nebo slovem „modelový“. Postavy na kartách životních situací označ `fictional: true`.
- Možné budoucnosti jsou koncepty k ověření (`validation: concept`), nikdy existující nebo pilotní služby.
- Piš srozumitelně pro knihovnice a knihovníky veřejných knihoven, ne akademickým žargonem.
- Projekt neprosazuje jednu „správnou“ podobu mužství a nevytváří knihovny jen pro muže.

## Dokumenty ke stažení (PDF, DOCX, PPTX)

- Vizuál podle manuálu FF MU: jen MUNI modrá #0000DC, FF MU #4BC8FF, černá #000000 a bílá #FFFFFF. Žádné individuální barvy workshopů (zelená, okrová, fialová se nepoužívají); workshopy se rozlišují geometrickými motivy, typografií, kompozicí, názvy a čísly. Na světle modrém pozadí jen tmavý text.
- Web používá pro workshopy tyto motivy: 01 Porozumět – čočka (kruhy), 02 Navrhovat – skládané čtverce, 03 Oslovovat – vlny signálu, 04 Ověřovat – trojúhelník s měřítkem. Dokumenty je mohou převzít, nemusí.
- Dokumenty musí být univerzálně použitelné v knihovnách. **Nepřidávej** opakující se hlavičky a patičky, technické identifikátory (MF01 …), označení pracovní verze ani institucionální loga. Logo MUNI ARTS je jen v prezentaci.
- Názvy souborů mohou interní kód obsahovat (`MF02_Metodika.pdf`), ale `title` v záznamu ke stažení ne („Metodika facilitace (PDF)“).

### Poučení z balíčku Proč MužFriendly? (v1)

- Tiskové materiály musí odpovídat ověřeným datům. Když se údaj ve webu opraví nebo vypustí, je potřeba dodat i opravené PDF/DOCX/PPTX; Claude je neumí přegenerovat.
- Do tiskovin nepatří interní ID zdrojů (`IFLA2022;DCMS2025`), pracovní poznámky („Ověřit…“) ani zbytky Markdownu (`## Plátno`).
- Údaj, který citovaný zdroj neobsahuje (např. velikost vzorku `N=2010`, pokud ji článek neuvádí), se nezveřejní, ani když je pravděpodobně správný; uveďte zdroj, kde je.

## Publikační proces

1. ChatGPT dodá jeden ZIP s obsahem i dokumenty (PDF, DOCX, PPTX). Vše ve stavu `review`.
2. Claude balíček zkontroluje a zařadí. Obsah i dokumenty ve stavu `review` jsou vidět jen v lokálním vývojovém náhledu; do produkčního buildu se nedostanou (ani soubory ke stažení).
3. Tým obsah odborně posoudí. Po schválení Claude publikuje obsah a odpovídající dokumenty společně.
4. Repozitář je veřejný, takže zdrojové soubory v něm jsou dohledatelné i před publikací. Tým to ví a přijímá.

## Formát předání

### Výstup

- Vrať balíček jako ZIP se složkou `<oblast>-v<verze>/`, např. `nastrojovna-v1/`, `inspirace-v2/` nebo `imaginace-navrhovat-v3/`. Verze se zvyšuje s každou novou dodávkou téže oblasti.
- Vždy začni souborem `manifest.json`: `{"package": "<název složky>", "version": "1", "description": "<co balíček obsahuje>"}`.
- Pokud ZIP nejde, uveď každý soubor nadpisem s cestou (např. „### tools/mf02-1.md“) a pod ním celý obsah v bloku kódu.
- Do balíčku patří jen soubory ve složkách níže. Poznámky pro Claude dej do samostatného souboru mimo balíček.

### Struktura balíčku

```
imaginace-navrhovat-v1/
  manifest.json
  workshops/mf02.json           celý soubor workshopu (viz níže)
  theory-cards/<id>.md          Perspektivy
  insights/<id>.json            postřehy z rozhovorů (jen pokud je tým dodá)
  tools/mf02-1.md … mf02-5.md   pracovní nástroje (pole situations = ID z content/toolbox/nastrojovna.json;
                                journal = [{workshop, field}] podle polí deníku v kitech)
  Nástrojovna v1b: content/toolbox/nastrojovna.json (lead, guide, mirror), meetings/*.json,
  sprints/*.json, tools/<id>.md s family a vlastním canvas, studies/prirucka-nastrojovna.md
  (kind handbook). Pravidla průvodce podmiňují jen situaci a podklady; režim a čas první krok
  nemění. Nové položky posílejte jako review; publikované nástroje do review nevracejte.
  prototypes/mf02-p1.md, mf02-p2.md   Možné budoucnosti
  checklists/mf02-checklist.json      Zrcadlo knihovny
  dilemmas/mf02-dilema.json           Otázka bez snadné odpovědi
  challenges/mf02-challenge.md        Experiment do praxe
  references/<id>.json          bibliografie
  downloads/<id>.json           záznam ke každému souboru ke stažení
  kits/mf02.json                podklady pro interaktivní prvky (karty, facilitace, deník, plátna, demonstrátory)
  assets/imaginace/navrhovat/   samotné soubory PDF, DOCX, PPTX
```

### Pravidla formátu

- Jeden objekt = jeden soubor. Název souboru = ID: malá písmena bez diakritiky, číslice, pomlčky.
- `.md`: YAML frontmatter mezi řádky `---` a pod ním text v Markdownu (česky, s diakritikou). `.json`: jeden objekt.
- `"updated": "RRRR-MM-DD"`. Nový obsah vždy `"status": "review"`, nikdy `"published"`.
- Vazby jen přes ID (`workshops: [mf02]`, `references: [connell-1995]`). Používej jen ID, která existují nebo která vytváříš v témže balíčku.
- Existující zástupné soubory nástrojů a možných budoucností balíček záměrně přepíše. Zachovej v nich `title` a `urlSlug` z tabulky níže.
- Všechna data patří do importní složky, včetně demonstrátorů a generátorů v `kits/<id>.json`. Nové typy, které schéma ještě nezná, popiš v poznámce pro Claude; data k nim dej do kitu pod navrženým klíčem a Claude rozšíří schéma.
- Navrhovat i Oslovovat opakovaly tytéž chyby, kterým se vyhni: v nástrojích a možných budoucnostech chyběl povinný `urlSlug` a data interakcí ležela mimo kit (`service-explorer.json`, `extensions/`, `journalPrefill`). Složka `extensions/` není povolená a balíček s ní neprojde kontrolou. Data patří přímo do `kits/<id>.json` pod klíče popsané níže, převzetí do deníku do `journal[].from`.
- U možných budoucností musí `thesis` (teze konceptu), `need` (výchozí potřeba: co dnes chybí nebo nefunguje), `principle` (jak služba potřebu řeší) a odstavec „Fungování“ v těle říkat různé věci. Oslovovat měl ve všech stejnou větu; web opakování skryje a kontrola na něj upozorní.
- `insights[].sample.method` je veřejný popis, z čeho podnět vychází (např. na které otázky průzkumníku Hlasy mužů navazuje), ne pracovní pokyn typu „před zveřejněním ověřit“.
- Typ zdroje pro webovou stránku je `web` (ne `website`), u zdroje bez data `"year": "n.d."`. Fáze nástroje `phase` má hodnoty research | define | ideate | prototype | test | communicate | evaluate.
- Studijní cesty: krátká a týmová cesta mají v `ref` odkazovat na konkrétní kotvu nebo nástroj, ne všude na `#facilitace`.
- Sdílené zdroje, které už v repozitáři jsou (např. `galdas-2023`, `dcms-ipsos-2025`), do balíčku znovu nedávej: přepsal bys ověřený a zveřejněný záznam. Stačí na ně odkázat ID ve workshopu. Pokud v nich vidíš chybu, popiš ji v poznámce pro Claude.

### Existující ID a pracovní názvy

- Workshopy: `mf01`, `mf02`, `mf03`, `mf04`.
- Bibliografie: 73 zveřejněných záznamů v `content/bibliography/` (ID = název souboru, např. `travnicek-2024`, `connell-1995`, `ifla-unesco-2022`, `galdas-2023`). Odkazuj jen na existující ID; seznam si vyžádej od Claude, pokud ho nemáš.
- Nástrojovna: ID nástrojů, Zrcadel, možných budoucností a dokumentů ke stažení jsou v `inventar.json` balíčku podkladů k Nástrojovně.
- Nástroje a možné budoucnosti zbývajících workshopů mají **schválené veřejné názvy** (`title`) a adresy (`urlSlug`). Používej je beze změny; ID se nemění:

| ID | Veřejný název | urlSlug |
|---|---|---|
| mf02-1 | Karty designových příležitostí | karty-designovych-prilezitosti |
| mf02-2 | Plátno návrhu služby | platno-navrhu-sluzby |
| mf02-3 | Pět perspektiv návrhu | pet-perspektiv-navrhu |
| mf02-4 | Mapa uživatelské cesty a storyboard | mapa-uzivatelske-cesty-a-storyboard |
| mf02-5 | Karta prototypu a experimentu | karta-prototypu-a-experimentu |
| mf02-p1 | Dílna dobrých věcí | dilna-dobrych-veci |
| mf02-p2 | Soboty s tátou | soboty-s-tatou |
| mf03-1 | Audit viditelnosti a reprezentace | audit-viditelnosti-a-reprezentace |
| mf03-2 | Plátno komunikačního rámování | platno-komunikacniho-ramovani |
| mf03-3 | Plátno hodnotové nabídky | platno-hodnotove-nabidky |
| mf03-4 | Mapa kontaktů a oslovování | mapa-kontaktu-a-oslovovani |
| mf03-5 | Karta testování sdělení | karta-testovani-sdeleni |
| mf03-p1 | Knihovna. I když nečteš. | knihovna-i-kdyz-nectes |
| mf03-p2 | Pozvi souseda | pozvi-souseda |
| mf04-1 | Plátno teorie změny | platno-teorie-zmeny |
| mf04-2 | Mapa výsledků a ukazatelů | mapa-vysledku-a-ukazatelu |
| mf04-3 | Nástroje uživatelské zpětné vazby | nastroje-uzivatelske-zpetne-vazby |
| mf04-4 | Plán evaluace | plan-evaluace |
| mf04-5 | Reflexe pilotní služby | reflexe-pilotni-sluzby |
| mf04-p1 | Puls knihovny | puls-knihovny |
| mf04-p2 | Mapa komunitního dopadu | mapa-komunitniho-dopadu |

Nástroje prvního workshopu: mf01-1 Mapa předpokladů a evidence, mf01-2 Mapa životních situací, mf01-3 Mapa potřeb, motivací a bariér, mf01-4 Scénář uživatelského rozhovoru, mf01-5 Persona a designová výzva.

### Pole jednotlivých souborů

- **`workshops/<id>.json`**: `title`, `summary` (anotace), `status`, `updated`, `code` („MF02“), `number` („02“), `verb` („Navrhovat“), `mainQuestion`, `accent` (vždy „#0000DC“), `outcome`, `topics[]`, `goals[]`, `keyQuestions[]` (5), `dilemma`, `theoryCards[]`, `insights[]`, `glossary[]`, `tools[]`, `prototypes[]`, `checklist`, `challenge`, `downloads[]`, `references[]`, `paths`, `pathOutputs`, `next` (ID dalšího workshopu; u mf04 vynech).
  - `paths`: `{ "full": [krok…], "self": [krok…], "team": [krok…] }`, kde krok = `{ "label": "Zrcadlo knihovny", "minutes": 5, "ref": "#zrcadlo", "note": "Jedna věta, co v kroku udělat." }`. `ref` je kotva na stránce workshopu (`#uvod`, `#otazky`, `#dilema`, `#perspektivy`, `#hlasy`, `#prezentace`, `#facilitace`, `#nastroje`, `#situace`, `#diskuse`, `#budoucnosti`, `#zrcadlo`, `#experiment`, `#hmw`, `#denik`, `#ke-stazeni`, `#zdroje`) nebo adresa (`/nastrojovna/mf02-1/`, `/hlasy-muzu/`). Na nástroj a možnou budoucnost můžeš odkázat adresou s ID; web ji převede na českou adresu.
  - `pathOutputs`: `{ "full": "…", "self": "…", "team": "…" }`: jedna věta na cestu, co má účastník na konci v ruce.
- **`theory-cards/<id>.md`** (Perspektiva): `title`, `status`, `updated`, `claim`, `workshops[]`, `glossary[]`, `references[]`; tělo = krátký text, otázka pro knihovnu a zdroj autor–rok.
- **`tools/<id>.md`**: `title`, `urlSlug` (povinné, viz tabulka), `code` („MF02.1“), `workshop`, `status`, `updated`, `purpose`, `whenToUse`, `minutes`, `mode[individual|team]`, `phase[research|define|ideate|prototype|test|communicate|evaluate]`, `formats[interactive|pdf|editable]`, `inputs[]`, `output`, `downloads[]`, `related[]`, `nextStep`; tělo = `## Postup`, `## Pracovní pole`, `## Modelový příklad`.
- **`checklists/<id>.json`** (Zrcadlo knihovny): `title`, `status`, `updated`, `workshop`, `items[{id, question, hint, recommendation}]`. Odpovědi na webu: ano / částečně / zatím ne / nevíme. Doporučení se zobrazí u odpovědí jiných než „ano“. Žádné skóre.
- **`dilemmas/<id>.json`**: `title`, `status`, `updated`, `perspectiveA`, `perspectiveB`, `question`, `workshops[]`.
- **`challenges/<id>.md`** (Experiment do praxe): `title`, `summary`, `status`, `updated`, `workshop`, `weeks`; tělo = zadání.
- **`prototypes/<id>.md`** (Možná budoucnost): `title`, `urlSlug` (povinné), `code` („MF02-P1“), `workshop`, `status`, `updated`, `validation: concept`, `thesis`, `need`, `users`, `principle`, `effort` (nízká|střední|vysoká), `assumptions[]`, `experiment`, `risks[]`, `tools[]`, `insights[]`; tělo = uživatelský scénář.
- **`insights/<id>.json`** (postřeh z rozhovorů): `title`, `summary`, `status`, `updated`, `claim: "voices"`, `theme`, `sample: {"n": 159, "denominator": "Celý soubor 159 záznamů, nikoli počet zmínek tohoto tématu", "source": "Hlasy mužů – projektové rozhovory", "method": "Neformální rozhovory jako cvičení v kladení otázek; tematická parafráze, nikoli systematické šetření."}`, `quotes: []`, `workshops[]`, `tools[]`, `prototypes[]`.
- **`references/<id>.json`**: `authors[]`, `year` (číslo, nebo „n.d.“), `title`, `type` (article|book|chapter|report|thesis|web|other), `container` (časopis, sborník), `publisher`, `doi`, `isbn`, `url`, `language`, `relevance`, `verified: false`, `relevanceApproved: false`, `status: "review"`.
  - Dvě oddělené kontroly: **správnost metadat** (`verified`, `checked`, `metadataSource`: `crossref` | `katalog` | `vydavatel` | `jiny`) a **odborná kontrola relevance** týmem (`relevanceApproved`, `relevanceChecked`). Obě nastavuje až tým nebo Claude po ověření; ChatGPT posílá `false`. Zdroj se zveřejní, až jsou splněny obě.
  - Publikace bez DOI se ověřují v knihovních katalozích (např. Národní knihovna ČR, WorldCat) nebo u původního vydavatele. Vždy uveď `container` (časopis, sborník) a u knih `publisher` a `isbn`, pokud je znáš jistě.
- **`downloads/<id>.json`**: `title` (bez interních kódů), `status`, `updated`, `file` („imaginace/navrhovat/MF02_Metodika.pdf“, cesta uvnitř `assets/`), `format` (pdf|docx|pptx|xlsx|odt|zip|png), `kind` (presentation|methodology|self-study|team-guide|worksheet|passport|publication|report; `passport` = Designový deník), `workshop`.
- **Sekce Proč MužFriendly?** (balíček `proc-v1`, vzor pro budoucí úpravy):
  - `why/<id>.md` (10 PROČ): `title`, `order`, `claim`, `claims[]`, `example` (modelový příklad), `limit` (hranice argumentu), `question` (otázka pro tým), `references[]`; tělo = argument.
  - `evidence/<id>.json` (Životy mužů v číslech): `title`, `order`, `population`, `period`, `table { caption, columns[], rows[{label, cells[]}] }`, `bars` (jen podíly v % se stejným jmenovatelem v kartě), `interpretation`, `limit`, `sourceCheck` (kde a kdy ověřeno), `references[]`. **Každé číslo musí být doslova v citovaném primárním zdroji**; co v něm není, se nezveřejní. Karty se nesčítají ani neporovnávají mezi sebou.
  - `objections/<id>.json` (námitky): `title` (otázka), `order`, `answer`, `references[]`.
  - `perspectives/<id>.md` (společenský kontext): `title`, `order`, `claim`, `question`, `references[]`; tělo = text.
  - `dilemmas/proc-situace-NN.json` (Co byste udělali vy?, od revize v2): `title`, `status`, `updated`, `kind: "situation"`, `order`, `topic`, `situation`, `views[{title, text}]` (2–3), `questions[]`, `tools[]` (ID nástrojů), `illustration` (ID ze Sketchnotes), `model: true`.
  - `sections/proc.json`: `manifest`, `definition` (s `pairs[{is, isNot}]`), `intersectionality`, `charter`, `theoryOfChange` (`stages`, `groups`, `caveat`), `methodology`, `team` (`steps`, `canvas`, `next[{when, workshop}]`).
  - Dokumenty sekce: `downloads/*.json` s `section: "proc"` (bez `workshop`).
- **Inspirace a Čítárna** (formát podle balíčku `inspirace-v1`; obě sekce sdílejí kolekce, balíček může být společný nebo zvlášť `inspirace-vN` / `citarna-vN`). Úvodní texty: `inspiration/inspirace.json` → `motto` a `lead` pro Inspiraci, `citarna.motto` a `citarna.lead` pro Čítárnu, `parts[]` pro části obou sekcí:
  - `culture/<id>.json`: kulturní položka. `kind` (book, film, series, game, podcast-episode, podcast-series, article, experiment), `creator`, `summary` (kurátorská interpretace), `question`, `contentNote`, `shelves[]`, `dimensions[]` (ID dimenzí), `audiences[]` (public, librarians), `sourceUrl`, `metadataStatus` (original, pending, source-linked, catalogue), `languageStatus` (cs, cs-edition, unverified, not-cs), volitelně `edition`, `episode`, `reference`. **Nevymýšlejte vydání, ISBN, lokalizaci ani délku epizody**: neověřené nechte `pending` / `unverified`. `source-linked` znamená jen připojený zdroj.
  - `shelves/<slug>.json` (`code` s01…, `order`, `question`, `dimensions[]`, `items[]`), `itineraries/<id>.json` (`shelf`, `steps[{week, item, prompt, optional}]`), `programs/<id>.json` (`shelf`, `items[]`, `minutes`, `steps[{minutes, instruction}]`, `experiment`, `evaluation`; vždy koncept).
  - `case-studies/<id>.md`: projekt Laboratoře inspirace. Popis skutečného projektu (`summary` = anotace, `organisation`, `country`, `url`, `sources`, `kindLabel`, `type`, `historical`, `insight`, `evidence`, `limits`) je oddělený od našeho návrhu (`transfer`, `question`). Zařazení: `collection` (international, cz, professional), `themes`, `principles` (ID ze slovníků v `inspiration/inspirace.json` → `lab`), `dimensions` (ID dimenzí, ne názvy), `workshops` (mf01–mf04), `related` (stejná organizace či síť). Existující ID a `url` neměňte; jiný zdroj patří do `sources`. Neoznačujte projekty souhrnně jako ověřenou dobrou praxi.
  - Police, itinerář ani program nelze zveřejnit, dokud nejsou zveřejněné všechny jeho položky (build skončí chybou).
- **`glossary/<id>.md`**, **`studies/<id>.md`**: podle potřeby; formát na požádání upřesní Claude.

### Typ tvrzení (pole `claim`)

- `voices`: postřeh z rozhovorů s muži (Hlasy mužů)
- `finding`: zjištění z publikovaného výzkumu (jen s ověřeným zdrojem)
- `concept`: teoretický koncept
- `synthesis`: autorská syntéza projektu
- `hypothesis`: pracovní hypotéza
- `recommendation`: doporučení pro praxi
- `example`: ukázkový koncept
- `normative`: normativní argument (hodnotové stanovisko, např. z manifestu IFLA–UNESCO)
- `method`: metodologický princip

Argument může mít více typů (`claims`, např. `[finding, normative]`); `claim` je pak ten hlavní.

### Podklady pro interaktivní prvky: `kits/<id-workshopu>.json`

Jeden soubor na workshop. Všechny části jsou nepovinné; co chybí, web nahradí zástupným blokem.

```json
{
  "title": "Interaktivní podklady – Navrhovat",
  "status": "review",
  "updated": "RRRR-MM-DD",
  "workshop": "mf02",
  "situations": [
    { "id": "mf02-s01", "title": "Jméno, věk", "body": "Modelová situace.", "fictional": true }
  ],
  "discussion": [
    { "id": "mf02-d01", "question": "Diskusní otázka?" }
  ],
  "facilitation": [
    { "time": "00–15", "slides": "1–5", "title": "Název bloku", "instructions": "Co facilitátor dělá, včetně časového rozpisu.", "output": "Co má skupina na konci bloku.", "tool": "mf02-1" }
  ],
  "journal": [
    { "id": "n1", "label": "Designová výzva, kterou rozvíjíme", "prompt": "Převzato z kapitoly Porozumět, můžete upravit.", "from": { "workshop": "mf01", "field": "p5" } },
    { "id": "n2", "label": "Další otázka kapitoly?", "prompt": "" }
  ],
  "canvases": [
    {
      "tool": "mf02-1",
      "meta": "20 min • skupina • slidy 4–5",
      "instructions": "Jak s plátnem pracovat.",
      "fields": [ { "label": "Název pole", "prompt": "Nápověda k poli" } ],
      "intro": "",
      "questions": [],
      "example": "Příklad (modelový): …"
    }
  ],
  "demos": [
    {
      "prototype": "mf02-p1",
      "kind": "listening",
      "intro": "Úvod demonstrátoru.",
      "steps": [ { "title": "Krok služby", "text": "Popis kroku." } ],
      "record": [ { "label": "Pole záznamu", "prompt": "Nápověda" } ],
      "reflection": [ "Otázka k týmové reflexi?" ],
      "note": "Ověřovací experiment: …"
    },
    {
      "prototype": "mf02-p2",
      "kind": "life-situations",
      "intro": "Úvod demonstrátoru.",
      "situations": [
        { "id": "tata", "label": "Stávám se tátou", "offers": [ { "type": "info", "title": "Název nabídky", "text": "Popis." } ] }
      ],
      "note": "Modelová nabídka pro ilustraci. …"
    },
    {
      "prototype": "mf02-p1",
      "kind": "service-explorer",
      "intro": "Úvod demonstrátoru: co si uživatel může vyzkoušet.",
      "choiceLabel": "Rozsah služby",
      "flowLabel": "Modelové fungování služby",
      "programLabel": "Modelový program (90 minut)",
      "scaleLabel": "Schéma rozsahu a organizační náročnosti (ilustrace)",
      "journalField": "p5",
      "options": [
        {
          "id": "dilna-bez-dilny",
          "label": "Dílna bez dílny",
          "summary": "Jedna věta, co tato varianta znamená.",
          "scale": 1,
          "flow": [ { "title": "Krok", "text": "Co se v kroku děje." } ],
          "program": [ { "minutes": 10, "title": "Příchod a volné objevování" } ],
          "perspectives": [
            { "label": "Uživatel", "text": "Co varianta znamená pro uživatele." },
            { "label": "Knihovna", "text": "Co znamená pro knihovnu." },
            { "label": "Validační experiment", "text": "Jak variantu nejlevněji ověřit." }
          ],
          "sections": [
            { "title": "Potřebné zdroje", "items": [ "…" ] },
            { "title": "Rizika", "items": [ "…" ] },
            { "title": "Další kroky", "items": [ "…" ] }
          ]
        }
      ],
      "note": "Modelová ukázka k ověření, ne existující služba."
    }
  ],
  "ideaGenerator": {
    "title": "Co kdyby…?",
    "intro": "Krátký úvod ke hře.",
    "categories": [
      { "id": "situace", "label": "Životní situace", "options": [ "Rodičovství", "…" ] },
      { "id": "hodnota", "label": "Hodnota", "options": [ "…" ] },
      { "id": "format", "label": "Formát", "options": [ "…" ] },
      { "id": "zdroje", "label": "Zdroje", "options": [ "…" ] }
    ],
    "journalField": "p2",
    "note": "Generátor neurčuje skutečné potřeby mužů; je to kreativní rozcvička a zdroj designových hypotéz."
  }
}
```

- `facilitation`: scénář 210min workshopu po blocích. Z něj se na webu skládá kompletní studijní cesta i metodika facilitace. `tool` = ID nástroje, na který blok odkazuje (nepovinné).
- `journal`: kapitola Designového deníku tohoto workshopu (obvykle 5–6 otázek). Pole s otázkou na designovou výzvu (obsahuje slovo „výzv“ a nemá `from`) přijímá výstup generátoru „Jak bychom mohli…?“.
  - `from: { "workshop": "mf01", "field": "p5" }` = pole převezme text z pole jiné kapitoly. Z více polí téže kapitoly: `{ "workshop": "mf02", "fields": ["p1", "p2", "p3"] }`; z více kapitol: `{ "sources": [{ "workshop": "mf02", "field": "p2" }, { "workshop": "mf03", "field": "p4" }] }` (text se složí s otázkami zdroje jako nadpisy). `"confirm": true` = pole se nepředvyplní samo, uživatel převzetí potvrdí tlačítkem (použito u Oslovovat). Navazování kapitol (schváleno týmem):
    - **Navrhovat** začíná převzetím designové výzvy z kapitoly Porozumět (`mf01` / `p5` „Jakou designovou výzvu budeme dále řešit?“).
    - **Oslovovat** přebírá z kapitoly Navrhovat návrh služby a její hodnotovou nabídku.
    - **Ověřovat** přebírá návrh služby (Navrhovat), kritické předpoklady (Navrhovat) a komunikační koncept (Oslovovat).
  - ID polí stačí, aby byla jedinečná v rámci kapitoly (vazba je vždy dvojice workshop + pole). Musí být krátká a po zveřejnění stabilní, protože podle nich se ukládají zápisy uživatelů.
  - Kapitola Navrhovat (`mf02`, integrovaná) má pole `p1`–`p7`: p1 Jakou designovou výzvu přebíráme z kapitoly Porozumět? (`from` mf01/p5) · p2 Jakou službu navrhujeme? · p3 Jakou hodnotu má vytvářet? · p4 Jak jsme zapojili potenciální uživatele? · p5 Jak služba funguje a co potřebujeme? · p6 Jaké máme kritické předpoklady? · p7 Jak návrh ověříme a co jsme se už dozvěděli?
  - Kapitola **Oslovovat** (`mf03`, integrovaná) má pole `p1`–`p6`: p1 Výchozí návrh (`from` mf02 p1+p2+p3, `confirm`) · p2 Publikum · p3 Mentální model · p4 Sdělení · p5 Outreach · p6 Ověření.
  - Kapitola **Ověřovat** (`mf04`, integrovaná) má pole `p1`–`p6`: p1 Výchozí služba (`sources` mf02 p2, p3, p6 a mf03 p4, `confirm`) · p2 Společná vize · p3 Teorie změny · p4 Ukazatele a metody · p5 Poznatky a limity · p6 Rozhodnutí. Stavitel teorie změny ukládá do p3, Puls knihovny do p4, Mapa komunitního dopadu do p5.
  - Původně pro **Ověřovat**: návrh služby `mf02`/`p2`, kritické předpoklady `mf02`/`p6` a komunikační koncept `mf03`/`p4` (Sdělení), případně `mf03`/`p5` (Outreach). Protože jde o různé kapitoly, použij pro každý zdroj samostatné pole (`fields` spojuje jen pole jedné kapitoly).
  - Převzetí funguje takto: prázdné pole se předvyplní textem zdroje (s `confirm` až po potvrzení) a zobrazí poznámku, odkud text pochází. Text lze libovolně upravit. Když se zdroj později změní, deník to ohlásí a nabídne „Převzít novou verzi“ (s potvrzením) nebo „Ponechat můj text“; nic nepřepíše sám.
  - Kapitola Porozumět má pole `p1`–`p6`: p1 Koho chceme lépe poznat? · p2 Co jsme skutečně zjistili a z jakých zdrojů? · p3 Jaké potřeby a bariéry jsme identifikovali? · p4 Co nás překvapilo nebo změnilo naše předpoklady? · p5 Jakou designovou výzvu budeme dále řešit? · p6 Co potřebujeme ještě ověřit?
- `canvases`: interaktivní plátno ke každému nástroji. Buď `fields` (pole plátna), nebo `intro` + `questions` (scénář rozhovoru; ke každé otázce se zobrazí pole na poznámky).
- `demos`: **úplná** data demonstrátoru každé možné budoucnosti (včetně všech textů nabídek a variant). Web umí tři typy:
  - `listening`: cyklus služby po krocích + modelová databáze záznamů + otázky k reflexi;
  - `life-situations`: rozcestník podle situací, každá s nabídkami typu `info` (informace), `learning` (vzdělávání), `community` (setkávání), a srovnání s klasickým menu knihovny;
  - `service-explorer` (znovupoužitelný, od workshopu Navrhovat): uživatel mění parametry modelové služby (`options`, 2–4 varianty, volba v `choiceLabel`) a prozkoumává důsledky designových rozhodnutí. Každá varianta může mít (všechno nepovinné):
    - `summary`: jedna věta o variantě;
    - `scale` (1–3): relativní rozsah; web nakreslí schematický půdorys se společnými stoly a ukazatel organizační náročnosti (popisek `scaleLabel`);
    - `program`: časová osa programu `[{ minutes, title }]`, interaktivní (popisek `programLabel`, součet minut se zobrazí);
    - `flow`: kroky fungování `[{ title, text }]` (popisek `flowLabel`);
    - `perspectives`: pohledy aktérů `[{ label, text }]`, zobrazí se jako přepínací záložky;
    - `sections`: libovolné bloky `[{ title, text, items }]` (způsob fungování, zdroje, rizika, ověřovací experiment …).
    `journalField` = pole kapitoly deníku téhož workshopu, kam lze inspiraci vložit; inspiraci lze i zkopírovat. Web vždy označí obsah „Modelový koncept k ověření“.
    - Integrované příklady: Dílna dobrých věcí (`scale` 1–3, perspektivy uživatele a knihovny, bloky způsob fungování / zdroje / rizika a organizační nároky / první ověřovací experiment) a Soboty s tátou (`program` 90 min, perspektivy pečujícího muže, dítěte a knihovny, bloky zdroje / rizika / návrh ověření).
- `ideaGenerator` (nepovinné): hravý generátor designové imaginace „Co kdyby…?“. 2–6 kategorií po 2+ kartách (Navrhovat: 4 × 6). Uživatel vybírá karty ručně, losuje celou kombinaci nebo vymění jednu kartu, zapíše vlastní nápad, zkopíruje ho nebo uloží do pole `journalField` své kapitoly. Generátor je kreativní rozcvička a zdroj hypotéz, ne nástroj pro určování potřeb; to musí říkat `note`. Na stránce workshopu se zobrazí v oddílu Nástroje (kotva `#co-kdyby`).
  - `campaign-explorer` (od Oslovovat): `frames[]` komunikačních rámců `{ id, label, headline, body, audience, formats[{ type, label, text }], experiment }`. Typy formátů: `poster` (náhled plakátu), `social`, `partner`. V textech použij zástupné údaje `[čas, místo, podmínky, kontakt]`, `[kontakt]`, `[odkaz]`; uživatel je nahradí skutečnými údaji své knihovny. Text lze upravit, zkopírovat a vložit do `journalField`. `note` musí říct, že nejde o predikci účinnosti a že se nesmí slibovat neexistující služby.
  - `outreach-explorer` (od Oslovovat): `services[]` (názvy služeb) a `routes[]` cest oslovení `{ id, label, intermediary, channel, message, conditions, experiment }`. Pozvánka je editovatelná a po změně služby se sama nemění; web uživatele upozorní, že ji má přizpůsobit. `note`: žádné odměny za nábor, žádný sběr kontaktů třetích osob.
  Pokud možná budoucnost potřebuje další typ, popiš ho slovy v poznámce pro Claude a Claude doplní novou komponentu.
- `theoryOfChange` (nepovinné): Stavitel teorie změny: `{ title, intro, outcomes[{ id, label, mechanisms[], evidence[], risk }], perspectives[], journalField, note }`. Uživatel vybere výsledek; mechanismy, důkazy a riziko se předvyplní jako hypotetický příklad a lze je upravit (upravená pole se při změně výsledku přepíší jen po potvrzení). Doplní službu, předpoklad, hypotézu, perspektivy aktérů a neshody. Kotva `#teorie-zmeny`.
  - `pulse-explorer` (demo, od Ověřovat): `methods[{ id, label, questions[] }]`. Náhled dotazníku je neaktivní, web žádné odpovědi nesbírá; uživatel si otázky upraví a odnese.
  - `impact-map` (demo, od Ověřovat): `examples[{ id, outcome, evidence[], risk }]`; uživatel doplní chybějící hlasy, alternativní vysvětlení a rozhodnutí. Bez skóre a grafů dopadu.
- `translator` (nepovinné): „Překladač knihovničtiny“: `{ title, intro, pairs[{ institution, user }], journalField, note }`. Uživatel vybere modelovou dvojici, převezme ji k úpravě nebo napíše vlastní variantu, zkopíruje ji nebo zapíše do deníku. Nejde o automatický ani AI překladač. Kotva `#prekladac` v oddílu Nástroje.
- Interní ID v kitu (`mf02-s01`) se na webu nezobrazují.

---

**Zadání:** _[sem doplňte, co má ChatGPT připravit]_
