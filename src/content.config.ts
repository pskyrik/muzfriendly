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
export const claimType = z.enum(['finding', 'voices', 'concept', 'synthesis', 'hypothesis', 'recommendation', 'example']);

const workshopId = z.enum(['mf01', 'mf02', 'mf03', 'mf04']);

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

/** Workshop / modul Akademie (MF01–MF04). Strukturovaná data, JSON. */
const workshops = defineCollection({
  loader: json('workshops'),
  schema: z.object({
    ...base,
    code: z.string().regex(/^MF0[1-4]$/),
    number: z.string().regex(/^0[1-4]$/),
    verb: z.string(),
    mainQuestion: z.string(),
    accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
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
        full: z.array(z.object({ label: z.string(), minutes: z.number().optional(), ref: z.string().optional() })).default([]),
        self: z.array(z.object({ label: z.string(), minutes: z.number().optional(), ref: z.string().optional() })).default([]),
        team: z.array(z.object({ label: z.string(), minutes: z.number().optional(), ref: z.string().optional() })).default([]),
      })
      .default({ full: [], self: [], team: [] }),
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
    code: z.string(),
    workshop: reference('workshops'),
    purpose: z.string().default(''),
    whenToUse: z.string().default(''),
    minutes: z.number().int().positive().optional(),
    mode: z.array(z.enum(['individual', 'team'])).default([]),
    phase: z.array(z.enum(['research', 'define', 'ideate', 'prototype', 'test', 'communicate', 'evaluate'])).default([]),
    formats: z.array(z.enum(['interactive', 'pdf', 'editable'])).default([]),
    inputs: z.array(z.string()).default([]),
    output: z.string().default(''),
    canvas: z.string().optional(),
    downloads: z.array(reference('downloads')).default([]),
    related: z.array(reference('tools')).default([]),
    nextStep: reference('tools').optional(),
  }),
});

/** Sebehodnoticí checklist. JSON. Odpovědi: ano / částečně / zatím ne / nevíme. */
const checklists = defineCollection({
  loader: json('checklists'),
  schema: z.object({
    ...base,
    workshop: reference('workshops').optional(),
    items: z
      .array(z.object({ id: z.string(), question: z.string(), hint: z.string().default(''), recommendation: z.string().default('') }))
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
    workshops: z.array(reference('workshops')).default([]),
  }),
});

/** Ukázkový prototyp služby. Markdown. NENÍ skutečný pilot. */
const prototypes = defineCollection({
  loader: md('prototypes'),
  schema: z.object({
    ...base,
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

/** Případová studie / příklad praxe. Markdown. */
const caseStudies = defineCollection({
  loader: md('case-studies'),
  schema: z.object({
    ...base,
    country: z.string().default(''),
    organisation: z.string().default(''),
    url: z.url().optional(),
    concepts: z.array(reference('glossary')).default([]),
    references: z.array(reference('references')).default([]),
  }),
});

/** Kniha v Biblioterapeutické čítárně. JSON. */
const books = defineCollection({
  loader: json('reading-room'),
  schema: z.object({
    ...base,
    authors: z.array(z.string()).default([]),
    year: z.number().int().optional(),
    isbn: z.string().optional(),
    publisher: z.string().optional(),
    category: z.enum([
      'identita',
      'otcovstvi',
      'pratelstvi',
      'emoce',
      'vztahy',
      'zmeny',
      'prace',
      'uceni',
      'beletrie',
    ]),
    note: z.string().default(''),
  }),
});

/** Další zdroj (podcast, video, metodika, organizace…). JSON. */
const resources = defineCollection({
  loader: json('resources'),
  schema: z.object({
    ...base,
    kind: z.enum(['study', 'book', 'podcast', 'interview', 'video', 'methodology', 'organisation', 'web']),
    language: z.string().default('cs'),
    url: z.url().optional(),
    reference: reference('references').optional(),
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
    checked: z.coerce.date().optional(),
    verified: z.boolean().default(false),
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
  }),
});

/** Delší odborné texty (studie, úvodní texty oblastí). Markdown. */
const studies = defineCollection({
  loader: md('studies'),
  schema: z.object({
    ...base,
    authors: z.array(z.string()).default([]),
    pdf: reference('downloads').optional(),
    references: z.array(reference('references')).default([]),
  }),
});

/** Argumenty „10 PROČ“. Markdown. */
const arguments_ = defineCollection({
  loader: md('why'),
  schema: z.object({ ...base, order: z.number().int(), claim: claimType.default('synthesis'), references: z.array(reference('references')).default([]) }),
});

export const collections = {
  workshops,
  theoryCards,
  glossary,
  insights,
  visualizations,
  tools,
  checklists,
  challenges,
  dilemmas,
  prototypes,
  pilots,
  caseStudies,
  books,
  resources,
  references,
  downloads,
  studies,
  arguments: arguments_,
};
