# MužFriendly knihovny: podklad pro ChatGPT

_Stav k 2026-12-12, po integraci prvního workshopu (Porozumět)._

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

## Co je na webu hotové

| | Oblast | Adresa | Stav |
|---|---|---|---|
| 01 | Proč MužFriendly? | /proc/ | struktura, bez obsahu |
| 02 | Porozumět maskulinitám | /porozumet/ | struktura pro studie, glosář a bibliografii |
| 03 | Hlasy mužů | /hlasy-muzu/ | hotovo: průzkumník 159 rozhovorů |
| 04 | Imaginace | /imaginace/ | workshop Porozumět hotový (čeká na schválení týmu), ostatní tři jako struktura |
| 05 | Nástrojovna | /nastrojovna/ | 20 nástrojů, z toho 5 s obsahem; 8 možných budoucností, z toho 2 s obsahem |
| 06 | Inspirace a čítárna | /inspirace/ | struktura |
| 07 | O projektu | /projekt/ | struktura |

### Stránka workshopu (vzor: Porozumět)

Každý workshop má stejnou stránku. Nahoře volba studijní cesty, pak sedm částí:

1. **Studijní cesty:** 210 min (kompletní workshop podle scénáře facilitace), 60 min (samostudium), 30 min (na poradě). Každý krok má odkaz na konkrétní místo webu a každá cesta má jasný výstup.
2. **Úvod:** anotace, vzdělávací cíle, pět klíčových otázek, otázka bez snadné odpovědi (dva pohledy + otevřená otázka).
3. **Perspektivy:** odborné koncepty, každý s typem tvrzení, krátkým textem, otázkou pro knihovnu a zdrojem.
4. **Hlasy mužů:** tematické postřehy z projektových rozhovorů + odkaz do průzkumníku.
5. **Vzdělávání:** prezentace ke stažení, metodika facilitace po blocích (čas, slidy, instrukce, výstup, nástroj), samostudium, týmová varianta.
6. **Nástroje:** pět pracovních nástrojů (každý má interaktivní plátno na webu), karty životních situací, diskusní karty, pracovní listy k tisku.
7. **Možné budoucnosti:** dvě ukázkové služby s interaktivním demonstrátorem.
8. **Do praxe:** Zrcadlo knihovny (interaktivní, doporučení podle odpovědí, bez skóre), Experiment do praxe, generátor „Jak bychom mohli…?“, kapitola Designového deníku, všechny dokumenty ke stažení, odborné zdroje, odkaz na další workshop.

Vše se ukládá jen v prohlížeči uživatele, bez registrace.

### Co obsahoval balíček prvního workshopu (vzor pro další tři)

Anotace; 6 vzdělávacích cílů; 5 klíčových otázek; 6 perspektiv; 6 tematických postřehů z rozhovorů; prezentace (38 slidů, PPTX + PDF); metodika facilitace 210 min (9 bloků); samostudijní cesta 60 min (7 kroků); týmová varianta 30 min (4 kroky); 5 pracovních nástrojů s poli plátna; 6 karet životních situací; 5 diskusních otázek; 2 možné budoucnosti s daty pro demonstrátor; Zrcadlo knihovny (10 položek); Experiment do praxe; kapitola Designového deníku (6 polí); 8 bibliografických záznamů; 12 dokumentů ke stažení.

## Zásady obsahu (nepřekročitelné)

- **Rozhovory s muži nejsou výzkum.** Realizátoři projektu, knihovníci a studující KISK oslovovali muže ve svém okolí, aby se učili ptát a naslouchat (159 záznamů, šest otevřených otázek). Piš „muži v rozhovorech“, „postřehy z rozhovorů“, „projektové rozhovory“.
- Nepoužívej „výsledky našeho výzkumu“, „výzkumný vzorek“, „respondenti“, „zjištění“ (u rozhovorů) ani tvrzení o českých mužích obecně.
- Postřehy z rozhovorů (`insights`) jsou **tematické interpretace**, ne výsledky systematického kódování. Číslo 159 je velikost celého souboru, ne četnost tématu. Nedělej z něj procenta ani grafy četností.
- Doslovné výpovědi mužů do obsahu nepřidávej. Pokud je budeš chtít použít, navrhni je a tým je schválí; web je pak doplní z existujících anonymizovaných dat.
- Nevymýšlej citace, autory, roky, DOI, ISBN ani URL. Pokud si údajem nejsi jistý, pole vynech a do `relevance` napiš „OVĚŘIT“.
- Nevydávej fiktivní příklady za skutečnou praxi. Ukázkové příklady označ `claim: example` nebo slovem „modelový“. Postavy na kartách životních situací označ `fictional: true`.
- Možné budoucnosti jsou koncepty k ověření (`validation: concept`), nikdy existující nebo pilotní služby.
- Piš srozumitelně pro knihovnice a knihovníky veřejných knihoven, ne akademickým žargonem.
- Projekt neprosazuje jednu „správnou“ podobu mužství a nevytváří knihovny jen pro muže.

## Dokumenty ke stažení (PDF, DOCX, PPTX)

- Vizuál podle manuálu FF MU: MUNI modrá #0000DC, FF MU #4BC8FF, černá, bílá.
- Dokumenty musí být univerzálně použitelné v knihovnách. **Nepřidávej** opakující se hlavičky a patičky, technické identifikátory (MF01 …), označení pracovní verze ani institucionální loga. Logo MUNI ARTS je jen v prezentaci.
- Názvy souborů mohou interní kód obsahovat (`MF02_Metodika.pdf`), ale `title` v záznamu ke stažení ne („Metodika facilitace (PDF)“).

## Formát předání

### Výstup

- Vrať balíček jako ZIP se složkou `imaginace-<slug>-v<verze>/` (např. `imaginace-navrhovat-v1/`), kde `<slug>` je `navrhovat`, `oslovovat` nebo `overovat`.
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
  tools/mf02-1.md … mf02-5.md   pracovní nástroje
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
- Existující zástupné soubory nástrojů a možných budoucností balíček záměrně přepíše.

### Existující ID a pracovní názvy

- Workshopy: `mf01`, `mf02`, `mf03`, `mf04`.
- Bibliografie (lze na ni odkazovat): `travnicek-2024`, `connell-1995`, `connell-messerschmidt-2005`, `wong-2017`, `lachman-2015`, `savolainen-1995`, `dcms-ipsos-2025`, `ideo-libraries`.
- Nástroje a možné budoucnosti zbývajících workshopů mají zatím jen pracovní názvy. Můžeš je přejmenovat (pole `title`); ID se nemění:

| ID | Pracovní název | ID | Pracovní název |
|---|---|---|---|
| mf02-1 | Karty designových příležitostí | mf03-1 | Audit viditelnosti a reprezentace |
| mf02-2 | MužFriendly Service Canvas | mf03-2 | Framing Canvas |
| mf02-3 | 5C Design Canvas | mf03-3 | Value Proposition Canvas |
| mf02-4 | User Journey & Storyboard | mf03-4 | Outreach & Network Map |
| mf02-5 | Prototype & Validation Card | mf03-5 | Message Testing Card |
| mf02-p1 | Dílna dobrých věcí | mf03-p1 | Knihovna. I když nečteš. |
| mf02-p2 | Soboty s tátou | mf03-p2 | Pozvi souseda |
| mf04-1 | Theory of Change Canvas | mf04-4 | Evaluation Plan Canvas |
| mf04-2 | Outcome & Indicator Map | mf04-5 | Pilot Learning Report |
| mf04-3 | User Feedback Toolkit | mf04-p1 | Puls knihovny |
| | | mf04-p2 | Mapa komunitního dopadu |

Doporučujeme české názvy, pokud anglický termín není v oboru ustálený.

### Pole jednotlivých souborů

- **`workshops/<id>.json`**: `title`, `summary` (anotace), `status`, `updated`, `code` („MF02“), `number` („02“), `verb` („Navrhovat“), `mainQuestion`, `accent` (barva, např. „#0000DC“), `outcome`, `topics[]`, `goals[]`, `keyQuestions[]` (5), `dilemma`, `theoryCards[]`, `insights[]`, `glossary[]`, `tools[]`, `prototypes[]`, `checklist`, `challenge`, `downloads[]`, `references[]`, `paths`, `pathOutputs`, `next` (ID dalšího workshopu; u mf04 vynech).
  - `paths`: `{ "full": [krok…], "self": [krok…], "team": [krok…] }`, kde krok = `{ "label": "Zrcadlo knihovny", "minutes": 5, "ref": "#zrcadlo", "note": "Jedna věta, co v kroku udělat." }`. `ref` je kotva na stránce workshopu (`#uvod`, `#otazky`, `#dilema`, `#perspektivy`, `#hlasy`, `#prezentace`, `#facilitace`, `#nastroje`, `#situace`, `#diskuse`, `#budoucnosti`, `#zrcadlo`, `#experiment`, `#hmw`, `#denik`, `#ke-stazeni`, `#zdroje`) nebo adresa (`/nastrojovna/mf02-1/`, `/hlasy-muzu/`).
  - `pathOutputs`: `{ "full": "…", "self": "…", "team": "…" }`: jedna věta na cestu, co má účastník na konci v ruce.
- **`theory-cards/<id>.md`** (Perspektiva): `title`, `status`, `updated`, `claim`, `workshops[]`, `glossary[]`, `references[]`; tělo = krátký text, otázka pro knihovnu a zdroj autor–rok.
- **`tools/<id>.md`**: `title`, `code` („MF02.1“), `workshop`, `status`, `updated`, `purpose`, `whenToUse`, `minutes`, `mode[individual|team]`, `phase[research|define|ideate|prototype|test|communicate|evaluate]`, `formats[interactive|pdf|editable]`, `inputs[]`, `output`, `downloads[]`, `related[]`, `nextStep`; tělo = `## Postup`, `## Pracovní pole`, `## Modelový příklad`.
- **`checklists/<id>.json`** (Zrcadlo knihovny): `title`, `status`, `updated`, `workshop`, `items[{id, question, hint, recommendation}]`. Odpovědi na webu: ano / částečně / zatím ne / nevíme. Doporučení se zobrazí u odpovědí jiných než „ano“. Žádné skóre.
- **`dilemmas/<id>.json`**: `title`, `status`, `updated`, `perspectiveA`, `perspectiveB`, `question`, `workshops[]`.
- **`challenges/<id>.md`** (Experiment do praxe): `title`, `summary`, `status`, `updated`, `workshop`, `weeks`; tělo = zadání.
- **`prototypes/<id>.md`** (Možná budoucnost): `title`, `code` („MF02-P1“), `workshop`, `status`, `updated`, `validation: concept`, `thesis`, `need`, `users`, `principle`, `effort` (nízká|střední|vysoká), `assumptions[]`, `experiment`, `risks[]`, `tools[]`, `insights[]`; tělo = uživatelský scénář.
- **`insights/<id>.json`** (postřeh z rozhovorů): `title`, `summary`, `status`, `updated`, `claim: "voices"`, `theme`, `sample: {"n": 159, "denominator": "Celý soubor 159 záznamů, nikoli počet zmínek tohoto tématu", "source": "Hlasy mužů – projektové rozhovory", "method": "Neformální rozhovory jako cvičení v kladení otázek; tematická parafráze, nikoli systematické šetření."}`, `quotes: []`, `workshops[]`, `tools[]`, `prototypes[]`.
- **`references/<id>.json`**: `authors[]`, `year` (číslo, nebo „n.d.“), `title`, `type` (article|book|chapter|report|thesis|web|other), `container` (časopis, sborník), `publisher`, `doi`, `isbn`, `url`, `language`, `relevance`, `verified: false`, `status: "review"`.
- **`downloads/<id>.json`**: `title` (bez interních kódů), `status`, `updated`, `file` („imaginace/navrhovat/MF02_Metodika.pdf“, cesta uvnitř `assets/`), `format` (pdf|docx|pptx|xlsx|odt|zip|png), `kind` (presentation|methodology|self-study|team-guide|worksheet|passport|publication|report; `passport` = Designový deník), `workshop`.
- **`glossary/<id>.md`**, **`case-studies/<id>.md`**, **`books/<id>.json`**, **`resources/<id>.json`**, **`studies/<id>.md`**, **`why/<id>.md`**: podle potřeby; formát na požádání upřesní Claude.

### Typ tvrzení (pole `claim`)

- `voices`: postřeh z rozhovorů s muži (Hlasy mužů)
- `finding`: zjištění z publikovaného výzkumu (jen s ověřeným zdrojem)
- `concept`: teoretický koncept
- `synthesis`: autorská syntéza projektu
- `hypothesis`: pracovní hypotéza
- `recommendation`: doporučení pro praxi
- `example`: ukázkový koncept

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
    { "id": "p1", "label": "Otázka kapitoly Designového deníku?", "prompt": "" }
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
    }
  ]
}
```

- `facilitation`: scénář 210min workshopu po blocích. Z něj se na webu skládá kompletní studijní cesta i metodika facilitace. `tool` = ID nástroje, na který blok odkazuje (nepovinné).
- `journal`: kapitola Designového deníku tohoto workshopu (obvykle 5–6 otázek). Pole s otázkou na designovou výzvu (obsahuje slovo „výzv“) přijímá výstup generátoru „Jak bychom mohli…?“.
- `canvases`: interaktivní plátno ke každému nástroji. Buď `fields` (pole plátna), nebo `intro` + `questions` (scénář rozhovoru; ke každé otázce se zobrazí pole na poznámky).
- `demos`: data demonstrátoru každé možné budoucnosti. Web dnes umí dva typy:
  - `listening`: cyklus služby po krocích + modelová databáze záznamů + otázky k reflexi;
  - `life-situations`: rozcestník podle situací, každá s nabídkami typu `info` (informace), `learning` (vzdělávání), `community` (setkávání), a srovnání s klasickým menu knihovny.
  Pokud možná budoucnost potřebuje jiný typ demonstrátoru (např. průchod komunikační kampaní, evaluační dashboard), popiš ho slovy v poznámce pro Claude a Claude doplní novou komponentu.
- Interní ID v kitu (`mf02-s01`) se na webu nezobrazují.

---

**Zadání:** _[sem doplňte, co má ChatGPT připravit]_
