# MužFriendly knihovny: podklad pro ChatGPT

_Stav k 2026-12-12._

Připravuješ odborný obsah pro web „MužFriendly knihovny“. Web staví a spravuje Claude (Claude Code), obsah dodáváš ty, o obsahu a postupu rozhoduje tým projektu. Tento dokument popisuje, co už na webu je, jaké zásady platí a v jakém formátu obsah předávat. Co máš připravit, ti zadám zvlášť.

## Projekt

- **Projekt:** Muži 35+ v knihovnách: redesign služeb pro novou maskulinitu (VISK2/1522000028), podpořený v roce 2026 Ministerstvem kultury ČR v programu VISK 2.
- **Realizátor:** Katedra informačních studií a knihovnictví Filozofické fakulty Masarykovy univerzity, odpovědný řešitel Petr Škyřík.
- **Pro koho web je:** knihovnice a knihovníci veřejných knihoven, kteří chtějí lépe oslovit muže, a vedení knihoven.
- **Web:** https://pskyrik.github.io/muzfriendly/
- **Repozitář:** https://github.com/pskyrik/muzfriendly

## Co na webu je

Web má hotovou strukturu, vzhled podle vizuálu FF MU a systém, který obsahové balíčky automaticky kontroluje a zařazuje. Kde obsah zatím chybí, ukazuje web viditelný zástupný blok, ne vymyšlený text.

| | Oblast | Adresa | Stav |
|---|---|---|---|
| 01 | Proč MužFriendly? | /proc/ | struktura, bez obsahu |
| 02 | Porozumět maskulinitám | /porozumet/ | struktura pro studie, glosář a bibliografii, bez obsahu |
| 03 | Hlasy mužů | /hlasy-muzu/ | hotovo, s daty |
| 04 | Akademie (workshopy MF01–MF04) | /akademie/ | šablona hotová, bez obsahu |
| 05 | Nástrojovna | /nastrojovna/ | 20 nástrojů a 8 prototypů jen jako názvy |
| 06 | Inspirace a čítárna | /inspirace/ | struktura, bez obsahu |
| 07 | O projektu | /projekt/ | struktura |

**Akademie.** Čtyři workshopy se stejnou strukturou: MF01 Porozumět, MF02 Zmapovat, MF03 Navrhnout, MF04 Ověřit. Každý má tři délky cesty (210, 60 a 30 minut), oblasti Úvod, Poznatky, Vzdělávání, Nástroje, Prototypy a „Co můžete udělat hned teď“.

**Hlasy mužů.** 159 rozhovorů s muži ve věku 30–89 let, které vedli realizátoři projektu, zapojení knihovníci a studenti KISK s muži ve svém okolí. Šest otevřených otázek:

1. Kdy jsi byl naposledy v knihovně a proč? Pokud nechodíš, proč ne?
2. Co tě napadne, když se řekne veřejná knihovna? Pro koho podle tebe je?
3. Co ti v současném životě nejvíc chybí nebo co bys chtěl zlepšit?
4. Je něco, kvůli čemu bys do knihovny přišel, i kdyby sis nechtěl půjčit knihu?
5. Jsou témata, o kterých muži nemají moc příležitostí mluvit? Mohla by knihovna vytvořit prostor?
6. Kdyby knihovna říkala, že je „MužFriendly“, co by sis pod tím představil? Co by ti vadilo?

Na webu je interaktivní průzkumník: témata u každé otázky s počty a podíly podle věku, vyhledávání, vyčleněný šum a vtipy, tipování před zobrazením dat, připínání citací a pracovní deska pro tým. Odpovědi jsou anonymizované (jen přibližný věk, bez názvů konkrétních knihoven). Rozhovory jsou označené kódy R001–R159.

## Zásady obsahu (nepřekročitelné)

- **Rozhovory s muži nejsou výzkum.** Vznikly jako cvičení v kladení otázek, ne jako reprezentativní nebo metodologicky řízené šetření. Piš „muži v rozhovorech“, „postřehy z rozhovorů“. Nepoužívej „výzkum“, „výzkumný atlas“, „respondenti“, „zjištění“ a nezobecňuj na „muže“ obecně.
- Nevymýšlej citace, autory, roky, DOI, ISBN ani URL. Pokud si údajem nejsi jistý, pole vynech a do „relevance“ napiš „OVĚŘIT“.
- Nevymýšlej čísla ani výpovědi mužů. Postřehy z rozhovorů připravuj jen z dat, která ti dodám.
- Nevydávej fiktivní příklady za skutečnou praxi. Ukázkové příklady označ `claim: example`.
- Ukázkový prototyp není skutečný pilot (`validation: concept`).
- Piš srozumitelně pro knihovnice a knihovníky veřejných knihoven, ne akademickým žargonem.
- Projekt neprosazuje jednu „správnou“ podobu mužství a nevytváří knihovny jen pro muže.

## Formát předání

### Výstup
- Vrať obsahový balíček jako sadu souborů. Každý soubor uveď nadpisem s cestou (např. „### tools/mf01-1.md“) a pod ním celý obsah souboru v bloku kódu.
- Vždy začni souborem `manifest.json`: `{"package": "<název>", "version": "1", "description": "<co balíček obsahuje>"}`.
- Pokud je to možné, nabídni na konci celý balíček jako ZIP ke stažení se stejnou strukturou složek.

### Pravidla formátu
- Jeden objekt = jeden soubor. Název souboru = ID: malá písmena bez diakritiky, číslice, pomlčky.
- `.md` soubory: YAML frontmatter mezi řádky `---` a pod ním text v Markdownu (česky, s diakritikou).
- `.json` soubory: jeden JSON objekt.
- Datum: `"updated": "RRRR-MM-DD"`.
- Stav nového obsahu: `"status": "review"`. Nikdy `"published"`.
- Vazby na jiný obsah piš jen jako ID (např. `workshops: [mf01]`, `references: [connell-2005]`).
- Používej jen ID, která existují, nebo která vytváříš v tomtéž balíčku.

### Existující ID
- Workshopy: mf01, mf02, mf03, mf04
- Nástroje: mf01-1 … mf01-5, mf02-1 … mf02-5, mf03-1 … mf03-5, mf04-1 … mf04-5
- Prototypy: mf01-p1, mf01-p2, mf02-p1, mf02-p2, mf03-p1, mf03-p2, mf04-p1, mf04-p2

### Složky a povinná pole
- `workshops/<id>.json`: title, updated, code, number, verb, mainQuestion, accent, outcome; volitelně summary, goals[], keyQuestions[] (5), dilemma, theoryCards[], insights[], glossary[], tools[], prototypes[], checklist, challenge, references[], paths{full[], self[], team[]} (krok: {label, minutes}). Při úpravě workshopu pošli CELÝ soubor včetně stávajících polí.
- `theory-cards/<id>.md`: title, updated, claim, workshops[], glossary[], references[]
- `glossary/<id>.md`: title, updated, area, summary (definice), related[], workshops[], references[]
- `tools/<id>.md`: title, code, workshop, updated, purpose, whenToUse, minutes, mode[individual|team], phase[research|define|ideate|prototype|test|communicate|evaluate], formats[interactive|pdf|editable], inputs[], output, related[], nextStep; tělo = postup a příklad použití
- `checklists/<id>.json`: title, updated, workshop, items[{id, question, hint, recommendation}] (odpovědi na webu: ano / částečně / zatím ne / nevíme; žádné skóre)
- `dilemmas/<id>.json`: title, updated, perspectiveA, perspectiveB, question, workshops[]
- `challenges/<id>.md`: title, updated, workshop, weeks, summary
- `prototypes/<id>.md`: title, code, workshop, updated, validation: concept, thesis, need, users, principle, effort (nízká|střední|vysoká), assumptions[], experiment, risks[], tools[], insights[]; tělo = uživatelský scénář
- `insights/<id>.json` (postřeh z rozhovorů): title, updated, claim: voices, summary, theme, sample{n, denominator, source, method}, quotes[{text, respondent}] (respondent = kód rozhovoru, např. „R045“), workshops[], tools[], prototypes[]
- `case-studies/<id>.md`: title, updated, country, organisation, url, concepts[], references[]
- `books/<id>.json`: title, updated, authors[], year, isbn, publisher, category (identita|otcovstvi|pratelstvi|emoce|vztahy|zmeny|prace|uceni|beletrie), note
- `resources/<id>.json`: title, updated, kind (study|book|podcast|interview|video|methodology|organisation|web), language, url
- `references/<id>.json`: authors[], year, title, type (article|book|chapter|report|thesis|web|other), container, publisher, doi, isbn, url, language, relevance, verified: false, status: "review"
- `studies/<id>.md`: title, updated, authors[], references[]; tělo = odborný text s nadpisy ##
- `why/<id>.md`: title, updated, order (1–10), claim, references[]

### Typ tvrzení (pole claim)
- voices = postřeh z rozhovorů s muži (Hlasy mužů)
- finding = výzkumné zjištění z publikovaného výzkumu (jen s ověřeným zdrojem)
- concept = teoretický koncept
- synthesis = autorská syntéza projektu
- hypothesis = pracovní hypotéza
- recommendation = praktické doporučení
- example = ukázkový koncept

---

**Zadání:** _[sem doplňte, co má ChatGPT připravit]_
