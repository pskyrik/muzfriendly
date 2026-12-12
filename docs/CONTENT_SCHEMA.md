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

| Entita (kolekce) | Složka | Formát | Klíčová pole a vazby |
|---|---|---|---|
| Workshop (`workshops`) | `content/workshops/` | JSON | code, number, verb, mainQuestion, accent, outcome, topics, goals, keyQuestions, paths{full,self,team} → dilemma, theoryCards, insights, glossary, tools, prototypes, checklist, challenge, downloads, references, next |
| TheoryCard (`theoryCards`) | `theory-cards/` | MD | claim → workshops, glossary, references |
| GlossaryTerm (`glossary`) | `glossary/` | MD | area → related, workshops, references |
| ResearchInsight (`insights`) | `research/insights/` | JSON | claim, theme, sample{n, denominator, source, method}, quotes → workshops, tools, prototypes |
| Visualization (`visualizations`) | `research/visualizations/` | JSON | kind, unit, sample (povinné), rows → insights |
| ToolkitItem (`tools`) | `tools/` | MD | code, purpose, whenToUse, minutes, mode, phase, formats, inputs, output, canvas → workshop, downloads, related, nextStep |
| Checklist (`checklists`) | `checklists/` | JSON | items[{id, question, hint, recommendation}] → workshop |
| Challenge (`challenges`) | `challenges/` | MD | weeks → workshop |
| Dilemma (`dilemmas`) | `dilemmas/` | JSON | perspectiveA, perspectiveB, question → workshops |
| Prototype (`prototypes`) | `prototypes/` | MD | code, thesis, **validation**, need, users, principle, effort, assumptions, experiment, risks → workshop, tools, insights |
| PilotService (`pilots`) | `pilots/` | MD | library, place, **validation**, period, costs → prototype, tools |
| CaseStudy (`caseStudies`) | `case-studies/` | MD | country, organisation, url → concepts (glosář), references |
| Book (`books`) | `reading-room/` | JSON | authors, year, isbn, publisher, category (9 okruhů), note |
| Resource (`resources`) | `resources/` | JSON | kind, language, url → reference |
| Reference (`references`) | `bibliography/` | JSON | authors, year, title, type, container, publisher, doi, isbn, url, language, relevance, checked, **verified**, status (výchozí `review`) |
| DownloadAsset (`downloads`) | `downloads/` | JSON | file (cesta v `public/downloads/`), format, kind → workshop |
| Study (`studies`) | `studies/` | MD | authors → pdf (download), references |
| Argument 10 PROČ (`arguments`) | `why/` | MD | order, claim → references |

**StudyPath** je součástí workshopu (`paths`). **DesignPassport** je uživatelský dokument v prohlížeči (localStorage) a jeho struktura přijde ve 2. fázi; kapitoly odpovídají workshopům MF01–MF04.

## Publikační filtr

`src/lib/content.ts`: ve vývoji se zobrazuje vše. V produkčním buildu jen `published` a `placeholder`.
