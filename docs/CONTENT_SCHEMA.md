# Obsahové modely

Závazná definice je v [`src/content.config.ts`](../src/content.config.ts) (Zod schémata Astro content collections). Build selže, pokud obsah schématu neodpovídá nebo pokud vazba odkazuje na neexistující ID.

## Společná pole

Všechny entity kromě bibliografie mají tato pole:

| pole | typ | poznámka |
|---|---|---|
| `title` | text | povinné |
| `summary` | text | stručný popis |
| `tags` | text[] | tematické štítky |
| `status` | `draft` · `placeholder` · `review` · `published` · `archived` | výchozí `placeholder` |
| `updated` | datum | povinné, `RRRR-MM-DD` |

**ID** = název souboru bez přípony. Po publikaci se nemění, protože se z něj tvoří URL a vazby.

## Entity

Sloupec „Veřejný název“ je označení v rozhraní webu. Technické názvy kolekcí, složek a polí se nemění.

| Entita (kolekce) | Veřejný název | Složka | Formát | Klíčová pole a vazby |
|---|---|---|---|---|
| Workshop (`workshops`) | workshop Imaginace, např. „01 / Porozumět“ | `content/workshops/` | JSON | code, number, verb, mainQuestion, accent (`#0000DC` nebo `#000000`, výchozí `#0000DC`), outcome, topics, goals, keyQuestions, paths{full,self,team}, pathOutputs{full,self,team} → dilemma, theoryCards, insights, glossary, tools, prototypes, checklist, challenge, downloads, references, next |
| TheoryCard (`theoryCards`) | Perspektiva | `theory-cards/` | MD | claim → workshops, glossary, references |
| GlossaryTerm (`glossary`) | heslo glosáře | `glossary/` | MD | area, code (g01–g50), english, limitation (hranice pojmu), library (poznámka pro knihovny), origin, projectSource → related, workshops, theoryCards, references |
| ResearchInsight (`insights`) | postřeh z rozhovorů (Hlasy mužů) | `research/insights/` | JSON | claim, theme, sample{n, denominator, source, method}, quotes → workshops, tools, prototypes |
| Visualization (`visualizations`) | graf | `research/visualizations/` | JSON | kind, unit, sample (povinné), rows → insights |
| ToolkitItem (`tools`) | pracovní nástroj (Nástrojovna) | `tools/` | MD | **urlSlug** (veřejná adresa), code, purpose, whenToUse, minutes, mode, phase, formats, inputs, output, situations[] (ID ze slovníku `toolbox`), journal[{workshop, field}] (kam lze text plátna vložit v Designovém deníku; pole kitu, ověřuje se při buildu) → workshop (jen nástroje Imaginace), downloads, related, nextStep. Nástroje mimo workshopy (v1b): **family** (strategie, verejna-hodnota, kuratorstvi), vlastní **canvas** {meta, intro, instructions, fields[{id, label, prompt}], example} (úložiště mf-canvas-<id>), nebo **externalHref** (např. Kurátorské studio, plátno se nekopíruje) |
| Toolbox (`toolbox`) | společná data Nástrojovny | `toolbox/nastrojovna.json` | JSON | situations[{id, label}]: jediný slovník situací (neznámé ID zastaví build, `src/lib/toolbox.ts`); lead {status, text[]}; guide {status, title, intro, questions[4] (situace bere možnosti ze situations přes optionsSource), rules[{id, when, recommend[{type tool/meeting/mirror, id, why}]}] (první shoda vyhrává, when jen situace a podklady), fallback, note, iterationChoices[continue, revise, close]}; mirror {status, title, intro, areas[{checklist, label, question}], maxPriorities (doporučení, ne limit), planFields[f1–f3], note}. Stav guide a mirror je stav dodávky, objekt toolbox zůstává published. Logika průvodce: `src/lib/guide.js`, test `npm run test:guide` (1260 kombinací) |
| Meeting (`meetings`) | porada Nástrojovny (30 min) | `meetings/` | JSON | order, question, meta, minutes, people, materials[], steps[{time, text}], output, canvasTitle, canvas[], storageKey (bez mf-; výchozí meeting-<id>), uses[arguments, dilemmas], situations[] → tools, checklist, next[{when, workshop nebo ref}]. `porada-koho-nevidime` je převzatá ze sekce Proč (dříve `sections/proc.json` → team) a čte ji i /proc/#porada; klíč plátna proc-porada |
| Sprint (`sprints`) | měsíční program | `sprints/` | JSON | goal, weeks[{week, title, goal, tasks[{id, label, ref, who}], output, condition (podmínka pokračování)}], caveat → challenge, meetings. Stav úkolů a poznámek jen v prohlížeči (mf-sprint-<id>) |
| Checklist (`checklists`) | Zrcadlo knihovny | `checklists/` | JSON | items[{id, question, hint, recommendation, tools[] (volitelné odkazy na nástroje)}] → workshop. Odpovědi mf-mirror-<checklist> sdílí Zrcadlo workshopu i sjednocené /nastrojovna/zrcadlo/; priority a plán mf-mirror-plan-v1 |
| Challenge (`challenges`) | Experiment do praxe | `challenges/` | MD | weeks → workshop |
| Dilemma (`dilemmas`) | Otázka bez snadné odpovědi (workshopy); situace z knihovnické praxe (Proč, `kind: situation`) | `dilemmas/` | JSON | perspectiveA, perspectiveB, question → workshops; u situací kind, topic, situation, views[], questions[], tools → tools, illustration, model |
| Prototype (`prototypes`) | Možná budoucnost | `prototypes/` | MD | **urlSlug**, code, thesis, **validation**, need, users, principle, effort, assumptions, experiment, risks → workshop, tools, insights |
| PilotService (`pilots`) | pilotní služba | `pilots/` | MD | library, place, **validation**, period, costs → prototype, tools |
| CaseStudy (`caseStudies`) | projekt Laboratoře inspirace | `case-studies/` | MD | **popis projektu:** summary (anotace), country, organisation, url, sources[], collection (international, cz, professional), type (library, community, network, organisation, learning, project), kindLabel, historical, insight, evidence, limits; **náš návrh:** transfer, question; **zařazení:** themes[], principles[] (slovníky v `inspiration/inspirace.json` → `lab`); linkStatus, activity, checked → dimensions, workshops, related (stejná organizace či síť), concepts (glosář), references. `professional` = zobrazuje se v Knihovně pro knihovníky, ne ve výpisu Laboratoře |
| Kulturní položka (`culture`) | kniha, film, seriál, hra, epizoda, pořad, text, experiment | `culture/` | JSON | kind, creator, summary (kurátorská interpretace), question, contentNote + contentNoteChecked, sourceUrl + sourceLabel, **metadataStatus** (original, pending, source-linked, catalogue), **languageStatus** (cs, cs-edition, unverified, not-cs), edition{publisher, year, isbn, catalogueUrl}, episode{show, published, minutes}, fullContentReviewed, audiences, claim (výchozí interpretation), **curationApproved**, libraryTip, verificationNote → shelves, dimensions, reference. Nahrazuje `books` a `resources`. |
| Police (`shelves`) | tematická police čítárny (summary = krátký popis na kartě; ilustrace podle code ze `src/lib/sketchnotes-citarna.json`) | `shelves/` | JSON | code (s01–s14), order, subtitle, question → dimensions, items (culture) |
| Itinerář (`itineraries`) | Cesta příběhy (veřejný název; summary = anotace na kartě, week se veřejně neukazuje) | `itineraries/` | JSON | steps[{week, item, prompt, optional}], closingQuestion, note → shelf |
| Program (`programs`) | program pro knihovnu | `programs/` | JSON | minutes, steps[{minutes, instruction}], evaluation, validation (výchozí concept) → shelf, items, experiment |
| Texty Inspirace (`inspiration`) | úvod, části, metodika, Studio | `inspiration/` | JSON | motto, citarna{motto, tagline, lead[], about[] (blok O Čítárně)}, lead[], parts[], methodology{steps, support[→ references], caveat}, studio{fields (8), care (6), nomination} |

Police, itinerář a program se zveřejní jen se zveřejněnými položkami; jinak produkční build skončí chybou (`gatedVisible` v `src/lib/inspirace.ts`).
| Reference (`references`) | bibliografický záznam | `bibliography/` | JSON | authors, year, title, type, container, publisher, doi, isbn, url, language, relevance, **verified** + checked + metadataSource (kontrola metadat), **relevanceApproved** + relevanceChecked (odborná kontrola relevance), status (výchozí `review`) |
| DownloadAsset (`downloads`) | dokument ke stažení | `downloads/` | JSON | file (cesta v `public/downloads/`), format, kind → workshop |
| Study (`studies`) | odborná studie, průvodce oborem | `studies/` | MD | authors, kind (study, guide, handbook), section, note, chapters[{id, title, summary, links[]}] (kotvy kapitol; handbook = digitální osnova příručky Nástrojovny, mimo výpis studií) → pdf, docx (download), references |
| Dimenze (`dimensions`) | osm dimenzí zdravých maskulinit | `dimensions/` | JSON | code (d01–d08), order, definition, example, question, frame, limitation → references (police Čítárny se k dimenzi vážou přes `shelves.dimensions`). Návrhový rámec, ne škála. |
| Spor (`debates`) | spory a kritika | `debates/` | JSON | code, order, perspective, critique, synthesis (autorská syntéza), note → references |
| Atlas (`atlas`) | konceptuální atlas | `atlas/<sekce>.json` | JSON | layers[], nodes[{id, title, layer} → glossary], edges[{id, source, target, type (theory, mechanism, association, hypothesis), description, projectSource} → references]. Žádný vztah není kauzální. |
| Anotace (`annotations`) | Akademická knihovna | `annotations/<id zdroje>.json` | JSON | order, studyType, annotation, limitation, libraryUse → reference |
| Úvod sekce (`overviews`) | čtenářské cesty, poznatky, definice, mosty do praxe | `overviews/<sekce>.json` | JSON | motto, lead, paths[{steps[{label, block}]}], insights[{text, claim, projectSource} → references], definition, bridges, methodology |
| Argument 10 PROČ (`arguments`) | argument „Proč“ | `why/` | MD | order, claim, claims[], example, limit, question → references |
| Datová karta (`evidence`) | Životy mužů v číslech | `evidence/` | JSON | order, population, period, table, bars, interpretation, limit, sourceCheck → references |
| Námitka (`objections`) | Pojďme o tom mluvit | `objections/` | JSON | order, answer → references |
| Perspektiva (`perspectives`) | společenský kontext sekce Proč | `perspectives/` | MD | order, claim, question → references |
| Texty sekce (`sections`) | manifest, vymezení, charta, teorie změny, metodologie, porada | `sections/<sekce>.json` | JSON | viz PRO_CHATGPT.md |
| Kit (`kits`) | podklady pro interaktivní prvky workshopu | `kits/` | JSON | situations, discussion, facilitation, journal, canvases, demos → workshop, tools, prototypes (viz níže) |

### Studijní cesty (`workshops.paths`, `workshops.pathOutputs`)

Tři cesty: `full` (210 min, facilitovaný workshop), `self` (60 min, samostudium), `team` (30 min, porada). Každý krok:

```json
{ "label": "Zrcadlo knihovny", "minutes": 5, "ref": "#zrcadlo", "note": "Odpovězte na deset otázek o vaší knihovně." }
```

- `ref` (nepovinné): kotva na stránce workshopu (`#perspektivy`, `#hlasy`, `#zrcadlo`, `#denik`, `#experiment` … viz ROUTES.md) nebo adresa webu (`/nastrojovna/mf01-1/`).
- `note` (nepovinné): jedna věta, co v kroku udělat.
- `pathOutputs`: jedna věta na cestu, co má účastník na konci v ruce.
- Pokud kit obsahuje `facilitation`, zobrazí se cesta 210 min podle scénáře facilitace; `paths.full` slouží jako záloha.

### Kit: podklady pro interaktivní prvky (`content/kits/<id-workshopu>.json`)

Jeden soubor na workshop, název = ID workshopu (`mf02.json`). Všechny části jsou nepovinné; co chybí, web nahradí zástupným blokem.

```json
{
  "title": "Interaktivní podklady – Navrhovat",
  "status": "review",
  "updated": "RRRR-MM-DD",
  "workshop": "mf02",
  "situations": [{ "id": "mf02-s01", "title": "Pavel, 39 let", "body": "…", "fictional": true }],
  "discussion": [{ "id": "mf02-d01", "question": "…?" }],
  "facilitation": [
    { "time": "00–15", "slides": "1–5", "title": "…", "instructions": "…", "output": "…", "tool": "mf02-1" }
  ],
  "journal": [{ "id": "p1", "label": "Otázka kapitoly Designového deníku?", "prompt": "" }],
  "canvases": [
    {
      "tool": "mf02-1",
      "meta": "20 min • skupina • slidy 4–5",
      "instructions": "…",
      "fields": [{ "label": "Pole plátna", "prompt": "Nápověda k poli" }],
      "intro": "",
      "questions": [],
      "example": "Příklad (modelový): …"
    }
  ],
  "demos": [
    {
      "prototype": "mf02-p1",
      "kind": "listening",
      "intro": "…",
      "steps": [{ "title": "…", "text": "…" }],
      "record": [{ "label": "…", "prompt": "…" }],
      "reflection": ["…?"],
      "note": "…"
    },
    {
      "prototype": "mf02-p2",
      "kind": "life-situations",
      "intro": "…",
      "situations": [
        { "id": "tata", "label": "Stávám se tátou", "offers": [{ "type": "info", "title": "…", "text": "…" }] }
      ],
      "note": "Modelová nabídka …"
    }
  ]
}
```

- `situations`: karty životních situací; `fictional: true` = modelová (smyšlená) postava, web ji tak označí.
- `discussion`: diskusní karty.
- `facilitation`: scénář 210min workshopu po blocích; `tool` = ID nástroje, na který blok odkazuje.
- `journal`: pole kapitoly Designového deníku. Pole, jehož `label` obsahuje slovo „výzv“, přijímá výstup generátoru „Jak bychom mohli…?“.
- `canvases`: interaktivní plátno nástroje (zobrazí se na `/nastrojovna/<tool>/#platno`). Buď `fields` (pole plátna), nebo `intro` + `questions` (scénář rozhovoru; ke každé otázce pole na poznámky).
- `demos`: data demonstrátoru možné budoucnosti. `kind` vybírá komponentu:
  - `listening`: cyklus služby + modelová databáze podnětů (`steps`, `record`, `reflection`);
  - `life-situations`: rozcestník podle životních situací (`situations[].offers[]`, `type` = `info` | `learning` | `community`);
  - `service-explorer`: volba varianty modelové služby a její důsledky (`choiceLabel`, `flowLabel`, `programLabel`, `scaleLabel`, `options[]` s `id`, `label`, `summary`, `scale` 1–3 (schéma prostoru a organizační náročnosti), `program[{minutes,title}]` (interaktivní časová osa), `flow[{title,text}]`, `perspectives[{label,text}]` (přepínací záložky), `sections[{title,text,items[]}]`; `journalField` = pole kapitoly deníku téhož workshopu, kam lze inspiraci vložit). Úplný příklad v PRO_CHATGPT.md.
- `campaign-explorer` (demo): `frames[{id,label,headline,body,audience,formats[{type,label,text}],experiment}]`; `outreach-explorer` (demo): `services[]`, `routes[{id,label,intermediary,channel,message,conditions,experiment}]`. Obě s `journalField` a `note`.
- `pulse-explorer` (demo): `methods[{id,label,questions[]}]`; `impact-map` (demo): `examples[{id,outcome,evidence[],risk}]`.
- `theoryOfChange` (nepovinné): `title`, `intro`, `outcomes[{id,label,mechanisms[],evidence[],risk}]`, `perspectives[]`, `journalField`, `note`. Komponenta `TheoryOfChangeBuilder`, kotva `#teorie-zmeny`.
- `translator` (nepovinné): `title`, `intro`, `pairs[{institution,user}]`, `journalField`, `note`. Komponenta `Translator`, kotva `#prekladac`.
- `journal[].from`: `{ workshop, field }`, `{ workshop, fields[] }` (více polí téže kapitoly) nebo `{ sources[{workshop, field}] }` (více kapitol), `confirm` (převzetí až po potvrzení uživatelem).
- `ideaGenerator` (nepovinné): generátor designové imaginace „Co kdyby…?“: `title`, `intro`, `categories[{id,label,options[]}]` (2+ kategorií po 2+ kartách), `journalField`, `note`. Komponenta `IdeaGenerator`, kotva `#co-kdyby` v oddílu Nástroje.
  Nový typ demonstrátoru vyžaduje novou komponentu: popište ho slovy a Claude ho doplní.
- `journal[].from`: `{ "workshop": "mf01", "field": "p5" }` – pole převezme (editovatelný) text z pole jiné kapitoly; viz Designový deník níže.
- Interní ID v kitu (`mf02-s01`) se na webu nezobrazují.

### Designový deník (dříve Design Passport)

Jedno průběžně rozvíjené portfolio služby. Uživatel může mít více samostatných deníků (jeden na službu). Ukládá se jen v prohlížeči (localStorage, klíč `mf-journals`: `{ version, active, journals: [{ id, name, created, updated, chapters: { mf01: { fields: {p1: …}, taken: {…} } } }] }`); starší kapitoly z klíčů `mf-journal-<workshop>` se při prvním otevření převezmou. Kapitoly = `journal` v kitu každého workshopu; stránka `/imaginace/denik/` zobrazí všechny, stránka workshopu svou kapitolu.

- **Přebírání (`from`):** prázdné pole se předvyplní textem zdroje. Převzatý text je editovatelný a změna nemá vliv na zdroj. Když se zdroj později změní, pole ukáže upozornění s volbou „Převzít novou verzi“ (s potvrzením, pokud pole obsahuje text) nebo „Ponechat můj text“. Bez rozhodnutí uživatele se nic nepřepíše (`taken` uchovává verzi zdroje při posledním převzetí).
- **Export a import:** JSON (`format: "muzfriendly-designovy-denik"`); import vždy přidá nový deník a nikdy nepřepíše existující. Dále export .md a tisk.
- Logika: `src/scripts/journal.ts`, komponenta `src/components/imaginace/Journal.astro`.

### Typ tvrzení (`claim`)

`voices` (postřeh z rozhovorů s muži) · `finding` (zjištění z publikovaného výzkumu, jen s ověřeným zdrojem) · `concept` · `synthesis` · `hypothesis` · `recommendation` · `example` · `normative` (normativní argument) · `method` (metodologický princip).

Situační karty sekce Proč (`dilemmas/proc-situace-NN.json`, od revize v2 místo dilemat `proc-dilema-NN`) mají `kind: "situation"`, `order`, `topic` (téma), `situation` (modelová situace), `views` (2–3 rovnocenné pohledy `{title, text}`), `questions` (otázky k diskusi), `tools` (ID nástrojů Nástrojovny; odkaz se zobrazí jen u zveřejněného nástroje), `illustration` (ID z manifestu Sketchnotes, mapa v `src/lib/sketchnotes-proc.json`) a `model: true` (fiktivní modelový příklad). Schéma vyžaduje situaci, aspoň dva pohledy a otázky. Dokumenty ke stažení mohou mít místo `workshop` pole `section: proc`.

## Publikační filtr

`src/lib/content.ts`: ve vývoji se zobrazuje vše. V produkčním buildu jen `published` a `placeholder`.

Workshop je výjimka: jeho stránka existuje vždy (navigace, adresy). Dokud workshop není `published`, produkční web ukáže jen číslo, sloveso, název, hlavní otázku, výstup a oznámení „Připravujeme“. Detail nástroje nebo možné budoucnosti ve stavu `review` se v produkci nevygeneruje vůbec, proto na ně veřejné stránky odkazují jen podmíněně.
