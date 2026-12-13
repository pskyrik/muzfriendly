/**
 * Obsahové modely webu MužFriendly knihovny.
 *
 * Každý obsahový objekt je jeden soubor ve složce content/<kolekce>/.
 * Název souboru (bez přípony) je stabilní ID objektu – neměnit po publikaci.
 * Vazby mezi objekty se ukládají jako ID (reference), nikdy kopií textu.
 * Neplatná vazba (ID, které neexistuje) zastaví build s chybou.
 *
 * Podrobný popis: docs/CONTENT_SCHEMA.md
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* ------------------------------------------------------------------ */
/* Společné části                                                       */
/* ------------------------------------------------------------------ */

/** Publikační stav obsahu. */
export const publicationStatus = z.enum(['draft', 'placeholder', 'review', 'published', 'archived']);

/** Stav ověření služby (jen prototypy a piloty). Nezaměňovat s publikačním stavem. */
export const validationStatus = z.enum(['concept', 'prototype', 'tested', 'pilot', 'operational']);

/** Typ obsahového tvrzení – decentně vizuálně odlišeno. */
export const claimType = z.enum(['finding', 'voices', 'concept', 'synthesis', 'hypothesis', 'recommendation', 'example', 'normative', 'method', 'interpretation']);

const workshopId = z.enum(['mf01', 'mf02', 'mf03', 'mf04']);
/** Rodiny nástrojů mimo workshopy Imaginace. */
export const toolFamily = z.enum(['strategie', 'verejna-hodnota', 'kuratorstvi']);


/** Pole, která má každá entita. */
const base = {
  title: z.string().min(1),
  summary: z.string().default(''),
  tags: z.array(z.string()).default([]),
  status: publicationStatus.default('placeholder'),
  updated: z.coerce.date(),
};

const md = (folder: string) => glob({ pattern: '**/[^_]*.md', base: `./content/${folder}` });
const json = (folder: string) => glob({ pattern: '**/[^_]*.json', base: `./content/${folder}` });

/* ------------------------------------------------------------------ */
/* Kolekce                                                              */
/* ------------------------------------------------------------------ */

/** Krok studijní cesty: název, minuty, odkaz (kotva na stránce workshopu nebo adresa webu) a krátká instrukce. */
const pathStep = z.object({ label: z.string(), minutes: z.number().optional(), ref: z.string().optional(), note: z.string().optional() });

/** Workshop Imaginace (interní ID mf01–mf04; veřejně 01 / Porozumět …). Strukturovaná data, JSON. */
const workshops = defineCollection({
  loader: json('workshops'),
  schema: z.object({
    ...base,
    code: z.string().regex(/^MF0[1-4]$/),
    number: z.string().regex(/^0[1-4]$/),
    verb: z.string(),
    mainQuestion: z.string(),
    /** Akcent workshopu z palety FF MU; workshopy se rozlišují motivem, ne barvou. */
    accent: z.enum(['#0000DC', '#000000']).default('#0000DC'),
    outcome: z.string(),
    topics: z.array(z.string()).default([]),
    goals: z.array(z.string()).default([]),
    keyQuestions: z.array(z.string()).default([]),
    dilemma: reference('dilemmas').optional(),
    theoryCards: z.array(reference('theoryCards')).default([]),
    insights: z.array(reference('insights')).default([]),
    glossary: z.array(reference('glossary')).default([]),
    tools: z.array(reference('tools')).default([]),
    prototypes: z.array(reference('prototypes')).default([]),
    checklist: reference('checklists').optional(),
    challenge: reference('challenges').optional(),
    downloads: z.array(reference('downloads')).default([]),
    references: z.array(reference('references')).default([]),
    /** Tři vzdělávací cesty: posloupnost kroků. */
    paths: z
      .object({
        full: z.array(pathStep).default([]),
        self: z.array(pathStep).default([]),
        team: z.array(pathStep).default([]),
      })
      .default({ full: [], self: [], team: [] }),
    /** Výstup každé studijní cesty (co má účastník na konci v ruce). */
    pathOutputs: z.object({ full: z.string().optional(), self: z.string().optional(), team: z.string().optional() }).default({}),
    next: workshopId.optional(),
  }),
});

/** Teoretická karta. Markdown. */
const theoryCards = defineCollection({
  loader: md('theory-cards'),
  schema: z.object({
    ...base,
    claim: claimType.default('concept'),
    workshops: z.array(reference('workshops')).default([]),
    glossary: z.array(reference('glossary')).default([]),
    references: z.array(reference('references')).default([]),
  }),
});

/** Heslo glosáře. Markdown. */
const glossary = defineCollection({
  loader: md('glossary'),
  schema: z.object({
    ...base,
    area: z.string().default('obecné'),
    /** Kód z předávacího balíčku (g01–g50); stará adresa /porozumet/glosar/<kód>/ přesměrovává na slug. */
    code: z.string().regex(/^g\d{2}$/).optional(),
    english: z.string().default(''),
    /** Hranice pojmu: co heslo neznamená. */
    limitation: z.string().default(''),
    /** Aplikační poznámka pro knihovny (návrh, ne doložený účinek). */
    library: z.string().default(''),
    /** Původ hesla (adaptace původního glosáře / rozšíření). Nezobrazuje se. */
    origin: z.string().default(''),
    /** Heslo vychází z autorské syntézy projektu (studie 2.0), ne z externího zdroje. */
    projectSource: z.boolean().default(false),
    /** Perspektivy workshopů Imaginace, které pojem rozvíjejí. */
    theoryCards: z.array(reference('theoryCards')).default([]),
    related: z.array(reference('glossary')).default([]),
    workshops: z.array(reference('workshops')).default([]),
    references: z.array(reference('references')).default([]),
  }),
});

/** Postřeh z rozhovorů s muži (Hlasy mužů) nebo jiné evidence. JSON. Pokud uvádí čísla, vždy s n a kontextem. */
const insights = defineCollection({
  loader: json('research/insights'),
  schema: z.object({
    ...base,
    claim: claimType.default('voices'),
    theme: z.string().default(''),
    sample: z.object({ n: z.number().int().positive(), denominator: z.string(), source: z.string(), method: z.string() }).optional(),
    quotes: z.array(z.object({ text: z.string(), respondent: z.string().default('') })).default([]),
    workshops: z.array(reference('workshops')).default([]),
    tools: z.array(reference('tools')).default([]),
    prototypes: z.array(reference('prototypes')).default([]),
  }),
});

/** Datová vizualizace výzkumu. JSON. Bez zdroje, n a jmenovatele se nezobrazí. */
const visualizations = defineCollection({
  loader: json('research/visualizations'),
  schema: z.object({
    ...base,
    kind: z.enum(['bar', 'distribution', 'frequency']),
    unit: z.enum(['count', 'percent']).default('count'),
    sample: z.object({ n: z.number().int().positive(), denominator: z.string(), source: z.string(), method: z.string() }),
    question: z.string().default(''),
    rows: z.array(z.object({ label: z.string(), value: z.number() })).min(1),
    insights: z.array(reference('insights')).default([]),
  }),
});

/** Pracovní nástroj Nástrojovny (MF01.1 …). Markdown – tělo jsou instrukce. */
const tools = defineCollection({
  loader: md('tools'),
  schema: z.object({
    ...base,
    /** Veřejná adresa (malá písmena bez diakritiky, pomlčky). Interní ID zůstává název souboru. */
    urlSlug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).optional(),
    code: z.string(),
    /** Workshop Imaginace; nástroje rodin strategie, veřejná hodnota a kurátorství workshop nemají. */
    workshop: reference('workshops').optional(),
    /** Rodina mimo workshopy (filtr katalogu); bez rodiny = nástroj workshopu Imaginace. */
    family: toolFamily.optional(),
    purpose: z.string().default(''),
    whenToUse: z.string().default(''),
    minutes: z.number().int().positive().optional(),
    mode: z.array(z.enum(['individual', 'team'])).default([]),
    phase: z.array(z.enum(['research', 'define', 'ideate', 'prototype', 'test', 'communicate', 'evaluate'])).default([]),
    formats: z.array(z.enum(['interactive', 'pdf', 'editable'])).default([]),
    inputs: z.array(z.string()).default([]),
    output: z.string().default(''),
    /**
     * Vlastní interaktivní plátno nástroje mimo kity workshopů (v1b). Nástroje workshopů
     * berou plátno z kitu (content/kits). Ukládá se do mf-canvas-<id nástroje>.
     */
    canvas: z.object({
      meta: z.string().default(''),
      intro: z.string().default(''),
      instructions: z.string().default(''),
      fields: z.array(z.object({ id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/), label: z.string(), prompt: z.string().default('') })).min(1),
      example: z.string().default(''),
    }).optional(),
    /** Nástroj pracuje v jiné části webu (např. Kurátorské studio); plátno se nekopíruje. */
    externalHref: z.string().startsWith('/').optional(),
    downloads: z.array(reference('downloads')).default([]),
    related: z.array(reference('tools')).default([]),
    nextStep: reference('tools').optional(),
    /** Situace knihovny (ID ze slovníku toolbox → situations; kontroluje lib/toolbox.ts při buildu). */
    situations: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)).default([]),
    /** Kam lze výstup plátna vložit v Designovém deníku (kapitola = workshop, pole z kitu). Přenos vždy potvrzuje uživatel. */
    journal: z.array(z.object({ workshop: workshopId, field: z.string() })).default([]),
  }),
});

/**
 * Společná data Nástrojovny (jediný soubor content/toolbox/nastrojovna.json).
 * Zatím jen slovník situací; Průvodce změnou a sjednocené Zrcadlo přibudou v dodávce v1b.
 */
const toolbox = defineCollection({
  loader: json('toolbox'),
  schema: z.object({
    ...base,
    situations: z.array(z.object({ id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/), label: z.string().min(1) })).min(1),
    /** Úvod rozcestníku Nástrojovny. */
    lead: z.object({ status: publicationStatus, text: z.array(z.string()).min(1) }).optional(),
    /**
     * Průvodce změnou: otázky a pravidla. Otázka „situace“ bere možnosti ze slovníku situations
     * (optionsSource), ostatní mají vlastní options. Pravidla se vyhodnocují shora, první shoda vyhrává;
     * when obsahuje jen ID odpovědí. Doporučení nejsou skóre. Viz src/lib/guide.js.
     */
    guide: z.object({
      status: publicationStatus,
      title: z.string(),
      intro: z.string().default(''),
      questions: z.array(z.object({
        id: z.enum(['situace', 'podklady', 'rezim', 'cas']),
        label: z.string(),
        optionsSource: z.literal('toolbox.situations').optional(),
        options: z.array(z.object({ id: z.string(), label: z.string() })).default([]),
      })).length(4),
      rules: z.array(z.object({
        id: z.string(),
        when: z.record(z.string(), z.array(z.string()).min(1)),
        recommend: z.array(z.object({ type: z.enum(['tool', 'meeting', 'mirror']), id: z.string(), why: z.string() })).min(1),
      })).min(1),
      fallback: z.array(z.object({ type: z.enum(['tool', 'meeting', 'mirror']), id: z.string(), why: z.string() })).min(1),
      note: z.string().default(''),
      /** Volba po reflexi; nejde o pravidla. close = konec doporučování. */
      iterationChoices: z.array(z.object({ id: z.enum(['continue', 'revise', 'close']), label: z.string(), text: z.string() })).length(3),
    }).optional(),
    /** Sjednocené Zrcadlo knihovny nad čtyřmi existujícími checklisty (odpovědi mf-mirror-<checklist>). */
    mirror: z.object({
      status: publicationStatus,
      title: z.string(),
      intro: z.string().default(''),
      areas: z.array(z.object({ checklist: reference('checklists'), label: z.string(), question: z.string() })).min(1),
      /** Doporučený počet priorit; nejde o tvrdý limit. */
      maxPriorities: z.number().int().positive().default(3),
      planFields: z.array(z.object({ id: z.string(), label: z.string(), prompt: z.string().default('') })).min(1),
      note: z.string().default(''),
    }).optional(),
  }),
});

/** Krátké týmové porady Nástrojovny (30 minut). První je převzatá ze sekce Proč a čte ji i /proc/#porada. */
const meetings = defineCollection({
  loader: json('meetings'),
  schema: z.object({
    ...base,
    order: z.number().int(),
    question: z.string().default(''),
    meta: z.string().default(''),
    minutes: z.number().int().positive().optional(),
    people: z.string().default(''),
    materials: z.array(z.string()).default([]),
    steps: z.array(z.object({ time: z.string(), text: z.string() })).min(1),
    output: z.string().default(''),
    canvasTitle: z.string().default('Plátno'),
    canvas: z.array(z.string()).min(1),
    /** Klíč úložiště plátna bez prefixu mf- (výchozí meeting-<id>); porada z Proč používá proc-porada. */
    storageKey: z.string().optional(),
    /** Porada pracuje s argumenty a dilematy sekce Proč. */
    uses: z.array(z.enum(['arguments', 'dilemmas'])).default([]),
    situations: z.array(z.string()).default([]),
    tools: z.array(reference('tools')).default([]),
    checklist: reference('checklists').optional(),
    next: z.array(z.object({ when: z.string(), workshop: reference('workshops').optional(), ref: z.string().startsWith('/').optional() })).default([]),
  }),
});

/** Měsíční program (Knihovna za 30 dní). Stav úkolů jen v prohlížeči (mf-sprint-<id>). */
const sprints = defineCollection({
  loader: json('sprints'),
  schema: z.object({
    ...base,
    goal: z.string(),
    weeks: z.array(z.object({
      week: z.number().int().min(1),
      title: z.string(),
      goal: z.string(),
      tasks: z.array(z.object({ id: z.string(), label: z.string(), ref: z.string().startsWith('/').optional(), who: z.string().default('') })).min(1),
      output: z.string().default(''),
      /** Výslovná podmínka pokračování do dalšího týdne. */
      condition: z.string().default(''),
    })).min(1),
    challenge: reference('challenges').optional(),
    meetings: z.array(reference('meetings')).default([]),
    caveat: z.string().default(''),
  }),
});

/** Sebehodnoticí checklist. JSON. Odpovědi: ano / částečně / zatím ne / nevíme. */
const checklists = defineCollection({
  loader: json('checklists'),
  schema: z.object({
    ...base,
    workshop: reference('workshops').optional(),
    items: z
      .array(z.object({ id: z.string(), question: z.string(), hint: z.string().default(''), recommendation: z.string().default(''), tools: z.array(reference('tools')).default([]) }))
      .default([]),
  }),
});

/** Praktická výzva (MužFriendly Challenge). Markdown. */
const challenges = defineCollection({
  loader: md('challenges'),
  schema: z.object({ ...base, workshop: reference('workshops').optional(), weeks: z.number().optional() }),
});

/** Profesní dilema: dvě perspektivy a otevřená otázka. JSON. */
const dilemmas = defineCollection({
  loader: json('dilemmas'),
  schema: z.object({
    ...base,
    perspectiveA: z.string().default(''),
    perspectiveB: z.string().default(''),
    question: z.string().default(''),
    /** Otázka k další diskusi (karty dilemat v sekci Proč MužFriendly?). */
    followup: z.string().default(''),
    /** Pořadí v balíčku dilemat sekce; dilemata workshopů ho nemají. */
    order: z.number().int().optional(),
    workshops: z.array(reference('workshops')).default([]),
    /**
     * Situační karta sekce Proč (kind: situation, od revize v2 místo dilemat sekce):
     * téma, modelová situace, 2–3 rovnocenné pohledy, otázky k diskusi a navazující nástroje Nástrojovny.
     */
    kind: z.enum(['dilemma', 'situation']).default('dilemma'),
    topic: z.string().default(''),
    situation: z.string().default(''),
    views: z.array(z.object({ title: z.string(), text: z.string() })).max(3).default([]),
    questions: z.array(z.string()).default([]),
    tools: z.array(reference('tools')).default([]),
    /** ID ilustrace z manifestu MužFriendly Sketchnotes (volitelné). */
    illustration: z.string().optional(),
    /** Fiktivní modelový příklad, ne zdokumentovaná událost. */
    model: z.boolean().default(false),
  }).refine((d) => d.kind !== 'situation' || (d.situation && d.views.length >= 2 && d.questions.length > 0), { message: 'Situační karta potřebuje situaci, 2–3 pohledy a otázky.' }),
});

/** Ukázkový prototyp služby. Markdown. NENÍ skutečný pilot. */
const prototypes = defineCollection({
  loader: md('prototypes'),
  schema: z.object({
    ...base,
    /** Veřejná adresa (malá písmena bez diakritiky, pomlčky). Interní ID zůstává název souboru. */
    urlSlug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).optional(),
    code: z.string(),
    thesis: z.string().default(''),
    validation: validationStatus.default('concept'),
    workshop: reference('workshops'),
    need: z.string().default(''),
    users: z.string().default(''),
    principle: z.string().default(''),
    effort: z.enum(['nízká', 'střední', 'vysoká']).optional(),
    assumptions: z.array(z.string()).default([]),
    experiment: z.string().default(''),
    risks: z.array(z.string()).default([]),
    tools: z.array(reference('tools')).default([]),
    insights: z.array(reference('insights')).default([]),
  }),
});

/** Skutečná pilotní služba konkrétní knihovny. Markdown. */
const pilots = defineCollection({
  loader: md('pilots'),
  schema: z.object({
    ...base,
    library: z.string(),
    place: z.string().default(''),
    validation: validationStatus.default('pilot'),
    period: z.string().default(''),
    costs: z.string().default(''),
    prototype: reference('prototypes').optional(),
    tools: z.array(reference('tools')).default([]),
  }),
});

/** Témata Laboratoře inspirace (popisky v inspiration/inspirace.json → lab.themes). */
export const labTheme = z.enum(['knihovny', 'pece', 'vztahy', 'zdravi', 'podoby', 'instituce']);
/** Inspirační principy Laboratoře (popisky v lab.principles). */
export const labPrinciple = z.enum(['cteni', 'rodicovstvi', 'reprezentace', 'oslovovani', 'spolecna-cinnost', 'partnerstvi', 'dialog', 'vzdelavani', 'institucionalni-podpora', 'reflexe']);
/** Typ iniciativy pro filtr (podrobnější popis je v `kindLabel`). */
export const labType = z.enum(['library', 'community', 'network', 'organisation', 'learning', 'project']);

/**
 * Projekt Laboratoře inspirace (dříve případová studie). Markdown, tělo volitelné.
 * Odděluje popis skutečného projektu (summary, insight, evidence, limits) od kurátorského
 * návrhu využití v knihovnách (transfer, question).
 */
const caseStudies = defineCollection({
  loader: md('case-studies'),
  schema: z.object({
    ...base,
    country: z.string().default(''),
    organisation: z.string().default(''),
    url: z.url().optional(),
    /** Kolekce: zahraniční, česká, nebo profesní zdroj zobrazovaný v Knihovně pro knihovníky (mimo výpis Laboratoře). */
    collection: z.enum(['international', 'cz', 'professional']).default('international'),
    type: labType.optional(),
    /** Podrobný typ, jak ho zobrazuje karta (např. „městská iniciativa“). */
    kindLabel: z.string().default(''),
    /** Ukončený nebo historický projekt. */
    historical: z.boolean().default(false),
    themes: z.array(labTheme).default([]),
    principles: z.array(labPrinciple).default([]),
    /** Co projekt ukazuje (popis skutečnosti, ne náš návrh). */
    insight: z.string().default(''),
    /** Otázka pro tým knihovny. */
    question: z.string().default(''),
    /** Hranice přenositelnosti a doloženosti. */
    limits: z.string().default(''),
    dimensions: z.array(reference('dimensions')).default([]),
    workshops: z.array(reference('workshops')).default([]),
    /** Související položky téže organizace či sítě (nejsou nezávislé příklady). */
    related: z.array(reference('caseStudies')).default([]),
    /** Další zdroje k projektu (podstránky, zprávy); hlavní odkaz je `url`. */
    sources: z.array(z.url()).default([]),
    /** Co lze přenést do české knihovny (princip, ne doložený účinek). */
    transfer: z.string().default(''),
    /** Co je a není doloženo. */
    evidence: z.string().default(''),
    /** Kontrola odkazu: pending-link-check = nezkontrolováno, link-checked = stránka dostupná a odpovídá, unreachable = nedostupná. */
    linkStatus: z.enum(['pending-link-check', 'link-checked', 'unreachable']).default('pending-link-check'),
    /** Co víme o aktuální činnosti a kdy bylo ověřeno; prázdné = neověřeno. */
    activity: z.string().default(''),
    checked: z.coerce.date().optional(),
    concepts: z.array(reference('glossary')).default([]),
    references: z.array(reference('references')).default([]),
  }),
});

/* ------------------------------------------------------------------ */
/* Inspirace (sekce 06) a Čítárna (sekce 07)                           */
/* ------------------------------------------------------------------ */

/** Médium kulturní položky. */
export const cultureKind = z.enum(['book', 'film', 'series', 'game', 'podcast-episode', 'podcast-series', 'article', 'experiment']);

/**
 * Stav metadat: original = vlastní podnět projektu; pending = bez ověřeného zdroje;
 * source-linked = připojen zdroj (nakladatel, distributor, vysílatel), ne úplná kontrola;
 * catalogue = vydání ověřeno v knihovním katalogu.
 */
export const metadataStatus = z.enum(['original', 'pending', 'source-linked', 'catalogue']);

/**
 * Jazyk a dostupnost: cs = původně česky; cs-edition = české vydání ověřené v katalogu nebo na stránce českého nakladatele;
 * unverified = lokalizace neověřena (nikdy neprezentovat jako česky dostupné); not-cs = ověřeno, že české vydání není.
 */
export const languageStatus = z.enum(['cs', 'cs-edition', 'unverified', 'not-cs']);

/** Vydání díla (české v edition, zahraniční ve foreignEdition). */
const editionSchema = z.object({ publisher: z.string().default(''), year: z.string().default(''), isbn: z.string().default(''), catalogueUrl: z.url().optional(), note: z.string().default('') });
/** Přístup k pořadu či epizodě: neznámý přístup se nikdy nevydává za bezplatný. */
export const accessType = z.enum(['free', 'paid', 'preview-paid', 'unknown']);

/**
 * Kulturní položka Inspirace: kniha, film, seriál, hra, epizoda podcastu, pořad, článek nebo dobrovolný experiment.
 * Nahrazuje dřívější kolekce books (reading-room) a resources (obě byly prázdné). JSON.
 * summary = kurátorská interpretace, ne empirický důkaz.
 */
const culture = defineCollection({
  loader: json('culture'),
  schema: z.object({
    ...base,
    kind: cultureKind,
    creator: z.string().default(''),
    year: z.number().int().optional(),
    shelves: z.array(reference('shelves')).default([]),
    dimensions: z.array(reference('dimensions')).default([]),
    question: z.string().default(''),
    /** Upozornění na citlivý obsah; contentNoteChecked = ověřeno redakcí na celém díle. */
    contentNote: z.string().default(''),
    contentNoteChecked: z.boolean().default(false),
    sourceUrl: z.url().optional(),
    sourceLabel: z.string().default(''),
    metadataStatus,
    languageStatus,
    /** Faktografická anotace díla (co dílo je). summary zůstává kurátorskou interpretací. */
    description: z.string().default(''),
    /** Původní název, pokud se liší od zobrazovaného (jen ověřený). */
    originalTitle: z.string().optional(),
    /** Role tvůrce (autor, režie, studio…), pokud je ověřená. */
    creatorRole: z.string().optional(),
    /** Ověřené vydání (jen z katalogu nebo od vydavatele). */
    edition: editionSchema.optional(),
    /** Zahraniční vydání vedené odděleně od českého (nikdy se nevydává za české vydání). */
    foreignEdition: editionSchema.optional(),
    /** Epizoda patří k pořadu, který je v Čítárně samostatnou položkou. */
    parentPodcastId: reference('culture').optional(),
    /** Vstupní epizody pořadu: jen ověřené přímé odkazy; datum a délka jen ověřené. */
    recommendedEpisodes: z.array(z.object({
      item: reference('culture').optional(),
      title: z.string(),
      url: z.url(),
      reason: z.string().default(''),
      access: accessType.default('unknown'),
      published: z.coerce.date().optional(),
      minutes: z.number().int().optional(),
      verification: z.enum(['verified', 'unverified']).default('unverified'),
    })).default([]),
    /** Dostupnost: jazyk, přístup (zdarma / placené / ukázka), stav pořadu a datum kontroly. */
    availability: z.object({
      language: z.string().optional(),
      access: accessType.optional(),
      status: z.enum(['active', 'archive', 'complete', 'unknown']).optional(),
      url: z.url().optional(),
      note: z.string().default(''),
      checkedAt: z.coerce.date().optional(),
    }).optional(),
    /** Obrázek díla: jen lokální soubor s doloženým oprávněním. Bez něj se zobrazí vlastní náhled Čítárny. */
    image: z.object({
      src: z.string().startsWith('/images/'),
      width: z.number().int(),
      height: z.number().int(),
      alt: z.string(),
      credit: z.string(),
      sourceUrl: z.url().optional(),
      /** supplied: obrázek dodal kurátor projektu s pokynem ke zveřejnění; oprávnění od držitele práv zatím nedoloženo. */
      rightsStatus: z.enum(['own', 'licensed', 'permission', 'public-domain', 'supplied']),
      rightsEvidence: z.string().min(1),
      checkedAt: z.coerce.date(),
    }).optional(),
    /** Epizoda podcastu: pořad, datum vydání a délka podle stránky vysílatele. */
    episode: z.object({ show: z.string(), published: z.coerce.date().optional(), minutes: z.number().int().optional() }).optional(),
    /** Celé dílo zhlédnuto, přečteno nebo poslechnuto redakcí. */
    fullContentReviewed: z.boolean().default(false),
    audiences: z.array(z.enum(['public', 'librarians'])).default(['public']),
    claim: claimType.default('interpretation'),
    /** Redakce schválila kurátorskou interpretaci (samostatně od metadat). */
    curationApproved: z.boolean().default(false),
    libraryTip: z.string().default(''),
    /** Odborný záznam v bibliografii, pokud dílo slouží i jako zdroj (deduplikace). */
    reference: reference('references').optional(),
    /** Poznámka k ověření (co se ověřilo, co chybí). */
    verificationNote: z.string().default(''),
  }),
});

/** Texty sekcí Inspirace (06) a Čítárna (07): úvody, části, metodika kurátorství a podklady pro Studio. JSON (content/inspiration/inspirace.json). */
const inspiration = defineCollection({
  loader: json('inspiration'),
  schema: z.object({
    ...base,
    /** Úvod sekce 06 Inspirace. */
    motto: z.string().default(''),
    lead: z.array(z.string()).default([]),
    /** Úvod sekce 07 Biblioterapeutická čítárna. */
    citarna: z.object({
      motto: z.string().default(''), tagline: z.string().default(''), lead: z.array(z.string()).default([]), about: z.array(z.string()).default([]),
      /** Čítárna v3: úvodní věta pod mottem. */
      intro: z.string().default(''),
      /** Redakční blok „Jedno dílo, mnoho otázek“: obměňuje se jen daty (item a vazby musí být zveřejněné, jinak se blok nezobrazí). */
      featured: z.object({
        item: reference('culture'),
        heading: z.string(),
        question: z.string(),
        intro: z.string().default(''),
        relatedPodcast: reference('culture').optional(),
        shelves: z.array(reference('shelves')).default([]),
        cta: z.string(),
      }).optional(),
      /** Blok „Co si poslechnout?“: 3–4 zveřejněné pořady z různých perspektiv. */
      listen: z.array(reference('culture')).default([]),
      /** Blok „Čítárna v knihovně“. */
      library: z.object({ heading: z.string(), text: z.string() }).optional(),
    }).optional(),
    parts: z.array(z.object({ id: z.enum(['citarna', 'zdroje', 'praxe', 'studio']), title: z.string(), lead: z.string() })).default([]),
    /** Úvod a slovníky Laboratoře inspirace. */
    lab: z.object({
      motto: z.string().default(''),
      lead: z.array(z.string()).default([]),
      notice: z.string().default(''),
      featured: z.array(reference('caseStudies')).default([]),
      themes: z.array(z.object({ id: labTheme, label: z.string() })).default([]),
      principles: z.array(z.object({ id: labPrinciple, label: z.string() })).default([]),
      types: z.array(z.object({ id: labType, label: z.string() })).default([]),
      collections: z.object({ international: z.string(), cz: z.string() }).optional(),
    }).optional(),
    methodology: z.object({
      title: z.string(),
      intro: z.string().default(''),
      steps: z.array(z.string()).default([]),
      support: z.array(z.object({ reference: reference('references'), note: z.string() })).default([]),
      caveat: z.string().default(''),
    }),
    studio: z.object({
      fields: z.array(z.object({ id: z.string(), label: z.string(), prompt: z.string() })).length(8),
      care: z.array(z.string()).length(6),
      nomination: z.object({ notice: z.string() }),
    }),
  }),
});

/** Tematická police čítárny. JSON, ID = čitelný slug. */
const shelves = defineCollection({
  loader: json('shelves'),
  schema: z.object({
    ...base,
    code: z.string().regex(/^s\d{2}$/),
    order: z.number().int(),
    subtitle: z.string().default(''),
    question: z.string().default(''),
    dimensions: z.array(reference('dimensions')).default([]),
    items: z.array(reference('culture')).default([]),
  }),
});

/** Kulturní itinerář: volitelné kroky po týdnech. JSON. */
const itineraries = defineCollection({
  loader: json('itineraries'),
  schema: z.object({
    ...base,
    shelf: reference('shelves'),
    /** Hlavní otázka cesty a perex (dramaturgická revize, volitelné). */
    question: z.string().optional(),
    lead: z.string().optional(),
    /** role = dramaturgická funkce zastavení, rationale = kurátorské zdůvodnění (volitelné). */
    steps: z.array(z.object({ week: z.number().int(), item: reference('culture'), prompt: z.string(), optional: z.boolean().default(true), role: z.string().optional(), rationale: z.string().optional() })).min(1),
    closingQuestion: z.string().default(''),
    note: z.string().default(''),
    /** Bezpečnostní poznámka cesty (např. konflikt není řešením násilí). */
    safety: z.string().optional(),
    /** Volitelné pokračování mimo zastavení; zobrazí se jen u zveřejněného a kurátorsky schváleného díla. */
    optionalCandidate: reference('culture').optional(),
  }),
});

/** Příběhy, které nás spojují: autorské modelové scénáře setkání nad kulturními díly (nejsou ověřené piloty). JSON. */
const storyMeetings = defineCollection({
  loader: json('setkani'),
  schema: z.object({
    ...base,
    order: z.number().int(),
    aim: z.string(),
    preparation: z.string(),
    /** null = závisí na délce díla (film: délka filmu + 45 min). */
    minutes: z.number().int().nullable(),
    durationLabel: z.string(),
    group: z.string(),
    agenda: z.array(z.object({ minutes: z.number().int().nullable(), activity: z.string() })).min(1),
    questions: z.array(z.string()).min(1),
    works: z.array(reference('culture')).default([]),
    worksNote: z.string().default(''),
    invitation: z.string(),
    boundary: z.string(),
    evaluation: z.string(),
    validation: validationStatus.default('concept'),
  }),
});

/** Program pro knihovnu (návrh setkání). Vždy koncept, dokud se neověří v praxi. JSON. */
const programs = defineCollection({
  loader: json('programs'),
  schema: z.object({
    ...base,
    shelf: reference('shelves'),
    items: z.array(reference('culture')).default([]),
    minutes: z.number().int(),
    steps: z.array(z.object({ minutes: z.number().int(), instruction: z.string() })).min(1),
    experiment: reference('culture').optional(),
    evaluation: z.string().default(''),
    validation: validationStatus.default('concept'),
  }),
});

/** Bibliografický záznam. JSON. DOI/ISBN se nikdy nevymýšlí. */
const references = defineCollection({
  loader: json('bibliography'),
  schema: z.object({
    authors: z.array(z.string()).min(1),
    year: z.union([z.number().int(), z.literal('n.d.')]),
    title: z.string(),
    type: z.enum(['article', 'book', 'chapter', 'report', 'thesis', 'web', 'other']),
    container: z.string().optional(),
    publisher: z.string().optional(),
    doi: z.string().optional(),
    isbn: z.string().optional(),
    url: z.url().optional(),
    language: z.string().default('en'),
    relevance: z.string().default(''),
    /** Kontrola správnosti metadat (autoři, rok, název, DOI/ISBN): datum, výsledek a kde se ověřovalo. */
    checked: z.coerce.date().optional(),
    verified: z.boolean().default(false),
    metadataSource: z.enum(['crossref', 'katalog', 'vydavatel', 'jiny']).optional(),
    /** Odborná kontrola relevance zdroje (tým projektu) – samostatně od kontroly metadat. */
    relevanceApproved: z.boolean().default(false),
    relevanceChecked: z.coerce.date().optional(),
    status: publicationStatus.default('review'),
  }),
});

/** Dokument ke stažení. JSON. Soubor leží v public/downloads/. */
const downloads = defineCollection({
  loader: json('downloads'),
  schema: z.object({
    ...base,
    file: z.string(),
    format: z.enum(['pdf', 'docx', 'pptx', 'xlsx', 'odt', 'zip', 'png']),
    kind: z.enum(['presentation', 'methodology', 'self-study', 'team-guide', 'worksheet', 'passport', 'publication', 'report']),
    workshop: reference('workshops').optional(),
    /** Dokument sekce webu mimo workshopy (např. Proč MužFriendly?). */
    section: z.enum(['proc', 'porozumet', 'citarna']).optional(),
  }),
});

/** Delší odborné texty (studie, úvodní texty oblastí). Markdown. */
const studies = defineCollection({
  loader: md('studies'),
  schema: z.object({
    ...base,
    authors: z.array(z.string()).default([]),
    pdf: reference('downloads').optional(),
    docx: reference('downloads').optional(),
    /** study = odborná studie, guide = průvodce oborem. */
    kind: z.enum(['study', 'guide', 'handbook']).default('study'),
    /** Sekce, ve které se text zobrazuje (handbook = Nástrojovna, mimo výpis studií). */
    section: z.string().optional(),
    /** Redakční upozornění nad textem (např. stav ověření). */
    note: z.string().default(''),
    /** Kapitoly s pevnými kotvami (id nadpisu v textu); bez nich se obsah tvoří z nadpisů h2. */
    chapters: z.array(z.object({ id: z.string(), title: z.string(), summary: z.string().default(''), links: z.array(z.string().startsWith('/')).default([]) })).default([]),
    references: z.array(reference('references')).default([]),
  }),
});

/** Dimenze zdravých maskulinit: návrhový rámec, ne škála. JSON. */
const dimensions = defineCollection({
  loader: json('dimensions'),
  schema: z.object({
    ...base,
    code: z.string().regex(/^d\d{2}$/),
    order: z.number().int(),
    definition: z.string(),
    example: z.string().default(''),
    question: z.string().default(''),
    frame: z.string().default(''),
    limitation: z.string().default(''),
    references: z.array(reference('references')).default([]),
  }),
});

/** Odborný spor: perspektiva, kritika a autorská syntéza projektu. JSON. */
const debates = defineCollection({
  loader: json('debates'),
  schema: z.object({
    ...base,
    code: z.string(),
    order: z.number().int(),
    perspective: z.string(),
    critique: z.string(),
    synthesis: z.string(),
    note: z.string().default(''),
    references: z.array(reference('references')).default([]),
  }),
});

export const relationType = z.enum(['theory', 'mechanism', 'association', 'hypothesis']);

/** Konceptuální atlas: uzly a vztahy. Šipka vyjadřuje směr úvahy, ne kauzalitu. JSON. */
const atlas = defineCollection({
  loader: json('atlas'),
  schema: z
    .object({
      ...base,
      layers: z.array(z.object({ id: z.string(), title: z.string() })).min(1),
      nodes: z.array(z.object({ id: z.string(), title: z.string(), layer: z.string(), glossary: reference('glossary').optional() })).min(1),
      edges: z.array(
        z.object({
          id: z.string(),
          source: z.string(),
          target: z.string(),
          type: relationType,
          description: z.string(),
          references: z.array(reference('references')).default([]),
          projectSource: z.boolean().default(false),
        }),
      ),
    })
    .superRefine((a, ctx) => {
      const layers = new Set(a.layers.map((l) => l.id));
      const nodes = new Set(a.nodes.map((n) => n.id));
      for (const n of a.nodes) if (!layers.has(n.layer)) ctx.addIssue({ code: 'custom', message: `Uzel ${n.id}: neznámá vrstva ${n.layer}` });
      for (const e of a.edges) for (const end of [e.source, e.target]) if (!nodes.has(end)) ctx.addIssue({ code: 'custom', message: `Vztah ${e.id}: neznámý uzel ${end}` });
    }),
});

/** Anotace zdroje v Akademické knihovně (id = id záznamu v bibliografii). JSON. */
const annotations = defineCollection({
  loader: json('annotations'),
  schema: z.object({
    ...base,
    reference: reference('references'),
    order: z.number().int(),
    studyType: z.string(),
    annotation: z.string(),
    limitation: z.string().default(''),
    libraryUse: z.string().default(''),
  }),
});

/** Úvodní obsah sekce Porozumět maskulinitám: cesty, poznatky, definice, mosty do praxe. JSON. */
const overviews = defineCollection({
  loader: json('overviews'),
  schema: z.object({
    ...base,
    motto: z.string().default(''),
    lead: z.string().default(''),
    paths: z.array(z.object({ id: z.string(), title: z.string(), minutes: z.string(), steps: z.array(z.object({ label: z.string(), block: z.enum(['intro', 'definition', 'insights', 'guide', 'study', 'dimensions', 'atlas', 'debates', 'glossary', 'library', 'methodology']) })).min(1) })).default([]),
    insights: z.array(z.object({ text: z.string(), claim: claimType, references: z.array(reference('references')).default([]), projectSource: z.boolean().default(false) })).default([]),
    definition: z.object({ text: z.string(), note: z.string().default(''), references: z.array(reference('references')).default([]) }),
    bridges: z.object({ title: z.string(), lead: z.string().default(''), items: z.array(z.object({ title: z.string(), mechanism: z.string(), pilot: z.string() })).min(1) }),
    methodology: z.object({ title: z.string(), paragraphs: z.array(z.string()).min(1) }),
  }),
});

/**
 * Podklady pro interaktivní prvky workshopu (jeden soubor na workshop, content/kits/<id>.json).
 * Karty životních situací, diskusní karty, scénář facilitace, Designový deník, pracovní plátna nástrojů
 * a data demonstrátorů Možných budoucností. Popis formátu: docs/CONTENT_SCHEMA.md.
 */
const field = z.object({ label: z.string(), prompt: z.string().default('') });
const kits = defineCollection({
  loader: json('kits'),
  schema: z.object({
    ...base,
    workshop: reference('workshops'),
    /** Modelové (smyšlené) životní situace pro práci ve skupině. */
    situations: z.array(z.object({ id: z.string(), title: z.string(), body: z.string(), fictional: z.boolean().default(true) })).default([]),
    /** Diskusní karty. */
    discussion: z.array(z.object({ id: z.string(), question: z.string() })).default([]),
    /** Scénář kompletního (210min) workshopu po blocích. */
    facilitation: z
      .array(z.object({ time: z.string(), slides: z.string().default(''), title: z.string(), instructions: z.string(), output: z.string().default(''), tool: reference('tools').optional() }))
      .default([]),
    /** Kapitola Designového deníku tohoto workshopu. */
    /**
     * `from` = pole přebírá (editovatelnou) hodnotu z dřívější kapitoly: { workshop: 'mf01', field: 'p5' }
     * nebo z více polí téže kapitoly { workshop: 'mf02', fields: ['p2', 'p3'] }.
     * `confirm: true` = prázdné pole se nepředvyplní samo; uživatel převzetí potvrdí tlačítkem.
     */
    journal: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
          prompt: z.string().default(''),
          from: z
            .object({
              workshop: workshopId.optional(),
              field: z.string().optional(),
              fields: z.array(z.string()).min(1).optional(),
              /** Pole z více kapitol: [{ workshop: 'mf02', field: 'p2' }, { workshop: 'mf03', field: 'p4' }]. */
              sources: z.array(z.object({ workshop: workshopId, field: z.string() })).min(1).optional(),
              confirm: z.boolean().default(false),
            })
            .refine((f) => (f.sources ? !f.workshop && !f.field && !f.fields : Boolean(f.workshop) && Boolean(f.field) !== Boolean(f.fields)), {
              message: 'from: uveďte { workshop, field }, { workshop, fields } nebo { sources }',
            })
            .optional(),
        }),
      )
      .default([]),
    /**
     * Generátor designové imaginace „Co kdyby…?“: kategorie karet (obvykle 4 × 6 možností),
     * ruční výběr, losování celé kombinace i jedné karty, vlastní nápad, zápis do deníku.
     */
    ideaGenerator: z
      .object({
        title: z.string().default('Co kdyby…?'),
        intro: z.string().default(''),
        categories: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), label: z.string(), options: z.array(z.string()).min(2) })).min(2),
        journalField: z.string().optional(),
        note: z.string().default(''),
      })
      .optional(),
    /** Interaktivní pracovní plátna nástrojů. */
    canvases: z
      .array(
        z.object({
          tool: reference('tools'),
          meta: z.string().default(''),
          instructions: z.string().default(''),
          fields: z.array(field).default([]),
          intro: z.string().default(''),
          questions: z.array(z.string()).default([]),
          example: z.string().default(''),
        }),
      )
      .default([]),
    /** Data interaktivních demonstrátorů Možných budoucností. */
    /** Stavitel teorie změny: hypotetické výsledky s mechanismy, možnými důkazy a riziky; perspektivy aktérů. */
    theoryOfChange: z
      .object({
        title: z.string().default('Stavitel teorie změny'),
        intro: z.string().default(''),
        outcomes: z
          .array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), label: z.string(), mechanisms: z.array(z.string()).default([]), evidence: z.array(z.string()).default([]), risk: z.string().default('') }))
          .min(1),
        perspectives: z.array(z.string()).default([]),
        journalField: z.string().optional(),
        note: z.string().default(''),
      })
      .optional(),
    /** Překladač knihovničtiny: modelové dvojice institucionální formulace a formulace z pohledu uživatele. */
    translator: z
      .object({
        title: z.string().default('Překladač knihovničtiny'),
        intro: z.string().default(''),
        pairs: z.array(z.object({ institution: z.string(), user: z.string() })).min(1),
        journalField: z.string().optional(),
        note: z.string().default(''),
      })
      .optional(),
    demos: z
      .array(
        z.object({
          prototype: reference('prototypes'),
          kind: z.enum(['listening', 'life-situations', 'service-explorer', 'campaign-explorer', 'outreach-explorer', 'pulse-explorer', 'impact-map']),
          /* pulse-explorer: metody zpětné vazby a náhled dobrovolných otázek; web nic nesbírá */
          methods: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), label: z.string(), questions: z.array(z.string()).min(1) })).default([]),
          /* impact-map: hypotetické výsledky s možnými důkazy a rizikem; uživatel doplní chybějící hlasy, alternativní vysvětlení a rozhodnutí */
          examples: z
            .array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), outcome: z.string(), evidence: z.array(z.string()).default([]), risk: z.string().default('') }))
            .default([]),
          /* campaign-explorer: komunikační rámce × formáty sdělení, náhled plakátu, doplnění skutečných údajů */
          frames: z
            .array(
              z.object({
                id: z.string().regex(/^[a-z0-9-]+$/),
                label: z.string(),
                headline: z.string(),
                body: z.string().default(''),
                audience: z.string().default(''),
                formats: z.array(z.object({ type: z.string().regex(/^[a-z0-9-]+$/), label: z.string(), text: z.string() })).min(1),
                experiment: z.string().default(''),
              }),
            )
            .default([]),
          /* outreach-explorer: služba × cesta oslovení (prostředník, kanál, editovatelná pozvánka, podmínky, experiment) */
          services: z.array(z.string()).default([]),
          routes: z
            .array(
              z.object({
                id: z.string().regex(/^[a-z0-9-]+$/),
                label: z.string(),
                intermediary: z.string(),
                channel: z.string(),
                message: z.string(),
                conditions: z.string().default(''),
                experiment: z.string().default(''),
              }),
            )
            .default([]),
          intro: z.string().default(''),
          steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
          record: z.array(field).default([]),
          reflection: z.array(z.string()).default([]),
          situations: z
            .array(z.object({ id: z.string(), label: z.string(), offers: z.array(z.object({ type: z.enum(['info', 'learning', 'community']), title: z.string(), text: z.string() })) }))
            .default([]),
          /* service-explorer: uživatel volí variantu modelové služby a prozkoumává důsledky designových rozhodnutí */
          choiceLabel: z.string().default(''),
          flowLabel: z.string().default(''),
          programLabel: z.string().default(''),
          scaleLabel: z.string().default(''),
          options: z
            .array(
              z.object({
                id: z.string().regex(/^[a-z0-9-]+$/),
                label: z.string(),
                summary: z.string().default(''),
                flow: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
                /** Časová osa programu (minuty a název bloku), např. 90minutové setkání. */
                program: z.array(z.object({ minutes: z.number().int().positive(), title: z.string() })).default([]),
                /** Relativní rozsah varianty 1–3 pro schéma prostoru a organizační náročnosti. */
                scale: z.number().int().min(1).max(3).optional(),
                perspectives: z.array(z.object({ label: z.string(), text: z.string() })).default([]),
                sections: z.array(z.object({ title: z.string(), text: z.string().default(''), items: z.array(z.string()).default([]) })).default([]),
              }),
            )
            .default([]),
          /** Pole kapitoly Designového deníku téhož workshopu, kam lze vložit inspiraci z demonstrátoru. */
          journalField: z.string().optional(),
          note: z.string().default(''),
        }),
      )
      .default([]),
  }),
});

/** Argumenty „10 PROČ“. Markdown. */
const arguments_ = defineCollection({
  loader: md('why'),
  schema: z.object({
    ...base,
    order: z.number().int(),
    /** Hlavní typ tvrzení; `claims` uvádí všechny typy, pokud je argument smíšený (např. empirický a normativní). */
    claim: claimType.default('synthesis'),
    claims: z.array(claimType).default([]),
    example: z.string().default(''),
    limit: z.string().default(''),
    question: z.string().default(''),
    references: z.array(reference('references')).default([]),
  }),
});

/** Datové karty „Mužství v číslech“. JSON. Hodnoty jen z ověřeného primárního zdroje; každá karta má vlastní jmenovatel. */
const evidence = defineCollection({
  loader: json('evidence'),
  schema: z.object({
    ...base,
    order: z.number().int(),
    claim: claimType.default('finding'),
    population: z.string(),
    period: z.string(),
    /** Tabulková podoba hodnot (zároveň tabulková alternativa ke grafu). */
    table: z.object({ caption: z.string(), columns: z.array(z.string()).min(1), rows: z.array(z.object({ label: z.string(), cells: z.array(z.string()) })).min(1) }),
    /** Vodorovné pruhy jen u podílů se stejným jmenovatelem v rámci karty. */
    bars: z.boolean().default(false),
    interpretation: z.string(),
    limit: z.string(),
    /** Kde a kdy byl údaj ověřen proti primárnímu zdroji (zobrazuje se v metodologické poznámce). */
    sourceCheck: z.string().default(''),
    references: z.array(reference('references')).min(1),
  }),
});

/** Námitky „Pojďme o tom mluvit“. JSON. */
const objections = defineCollection({
  loader: json('objections'),
  schema: z.object({ ...base, order: z.number().int(), answer: z.string(), references: z.array(reference('references')).default([]) }),
});

/** Odborné perspektivy společenského kontextu. Markdown. */
const perspectives = defineCollection({
  loader: md('perspectives'),
  schema: z.object({ ...base, order: z.number().int(), claim: claimType.default('concept'), question: z.string().default(''), references: z.array(reference('references')).default([]) }),
});

/** Strukturované texty sekce (manifest, vymezení, charta, teorie změny, metodologie, týmová aktivita). JSON, jeden soubor na sekci. */
const textBlock = z.object({ title: z.string(), claim: claimType.optional(), paragraphs: z.array(z.string()).default([]), references: z.array(reference('references')).default([]) });
const sections = defineCollection({
  loader: json('sections'),
  schema: z.object({
    ...base,
    manifest: textBlock.extend({ pledge: z.string().default('') }),
    definition: textBlock.extend({ pairs: z.array(z.object({ is: z.string(), isNot: z.string() })).default([]), friendly: z.string().default('') }),
    intersectionality: textBlock,
    charter: z.object({ title: z.string(), lead: z.string().default(''), principles: z.array(z.object({ name: z.string(), text: z.string() })).min(1) }),
    theoryOfChange: z.object({
      title: z.string(),
      claim: claimType.default('hypothesis'),
      stages: z.array(z.object({ label: z.string(), text: z.string() })).min(1),
      groups: z.array(z.object({ label: z.string(), items: z.array(z.string()) })).default([]),
      caveat: z.string().default(''),
    }),
    methodology: textBlock,
  }),
});

export const collections = {
  workshops,
  toolbox,
  meetings,
  sprints,
  theoryCards,
  glossary,
  dimensions,
  debates,
  atlas,
  annotations,
  overviews,
  insights,
  visualizations,
  tools,
  checklists,
  challenges,
  dilemmas,
  prototypes,
  pilots,
  caseStudies,
  culture,
  shelves,
  itineraries,
  storyMeetings,
  programs,
  inspiration,
  references,
  downloads,
  studies,
  arguments: arguments_,
  evidence,
  objections,
  perspectives,
  sections,
  kits,
};
