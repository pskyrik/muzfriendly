# Předávání obsahu z ChatGPT

Odborný obsah vzniká v ChatGPT a do webu přichází jako **obsahový balíček**: složka se soubory v přesně daném formátu. Web obsah nikdy nepíše sám. Jen ho přijme, zkontroluje a zařadí.

## Postup

1. **Příprava v ChatGPT.** Pošli ChatGPT dokument [PRO_CHATGPT.md](PRO_CHATGPT.md) (stav webu, terminologie, zásady, formát) a zadání. ChatGPT vrátí balíček jako ZIP.
2. **Uložení.** Vytvoř složku `content-inbox/<název-balíčku>/` (např. `content-inbox/imaginace-navrhovat-v1/`) a ulož do ní soubory podle struktury níže. Doplňkové podklady, které nejsou určené k importu, do této složky nepatří.
3. **Kontrola** (nic nemění):
   ```
   npm run content:check -- mf01-v1
   npm run content:check -- mf01-v1 --verify-doi   # navíc ověří DOI v Crossrefu
   ```
   Kontroluje strukturu, povinná pole, unikátnost a formát ID, vazby na jiný obsah, formát DOI a existenci souborů ke stažení. Neplatný balíček je odmítnut s konkrétním seznamem chyb.
4. **Zařazení:**
   ```
   npm run content:import -- mf01-v1
   ```
   Zkopíruje soubory do `content/` a `public/downloads/` a ověří je proti schématům (`astro sync`). Pokud cokoli neprojde, **import se celý vrátí zpět**.
   Existující soubory **nepřepíše**. Pokud balíček obsahuje už zařazený obsah, vypíše seznam kolizí a skončí. Po kontrole rozdílů lze spustit `--overwrite`.
5. **Náhled:** `npm run dev` (v aplikaci Claude konfigurace `muzfriendly-nahled`, port 4322). Vývojový režim ukazuje i obsah ve stavu `draft` a `review`. Produkční web (`npm run build`) ho skryje.
6. **Odborná kontrola a publikace:**
   ```
   npm run content:publish -- mf01-v1
   ```
   Přepne objekty z balíčku ze stavu `draft`/`review` na `published`. Bibliografické záznamy bez `verified: true` se nepublikují.
7. **Nahrání:** commit a push do `main`. GitHub Actions web sestaví a nasadí.

## Struktura balíčku

```
content-inbox/mf01-v1/
  manifest.json            povinné: package, version, description
  workshops/mf01.json      úprava workshopu (cíle, otázky, cesty, vazby)
  theory-cards/*.md
  glossary/*.md
  insights/*.json
  visualizations/*.json
  tools/*.md
  toolbox/nastrojovna.json  slovník situací, úvod, Průvodce změnou, Zrcadlo (Nástrojovna)
  meetings/*.json         porady Nástrojovny (první převzatá ze sekce Proč)
  sprints/*.json          měsíční program Knihovna za 30 dní
  checklists/*.json
  challenges/*.md
  dilemmas/*.json
  prototypes/*.md
  pilots/*.md
  case-studies/*.md       projekty Laboratoře inspirace (popis projektu odděleně od návrhu pro knihovny)
  culture/*.json          kulturní položky Inspirace (kniha, film, seriál, hra, podcast, text, experiment)
  shelves/*.json          police čítárny
  itineraries/*.json      kulturní itineráře
  programs/*.json         programy pro knihovny (koncepty)
  inspiration/*.json      úvody Inspirace a Čítárny, Laboratoř (lab: úvod, výběr, témata, principy, typy), podklady pro Studio
  references/*.json
  downloads/*.json
  studies/*.md
  why/*.md                 argumenty „10 PROČ“
  kits/<id-workshopu>.json podklady pro interaktivní prvky (karty, facilitace, deník, plátna, demonstrátory)
  assets/<podsložky>/…     soubory ke stažení → public/downloads/<podsložky>/…
```

Skutečný balíček prvního workshopu (`imaginace-porozumet-v4`, importován 2026-12-12):

```
imaginace-porozumet-v4/
  manifest.json
  workshops/mf01.json
  theory-cards/  6 × .md        (Perspektivy)
  insights/      6 × .json      (postřehy z rozhovorů, claim: voices)
  tools/         mf01-1 … mf01-5.md
  prototypes/    mf01-p1.md, mf01-p2.md   (Možné budoucnosti)
  checklists/    mf01-checklist.json       (Zrcadlo knihovny)
  dilemmas/      mf01-dilema.json          (Otázka bez snadné odpovědi)
  challenges/    mf01-challenge.md         (Experiment do praxe)
  references/    8 × .json
  downloads/     12 × .json  (file: "imaginace/porozumet/<soubor>")
  assets/imaginace/porozumet/  12 souborů (PDF, DOCX, PPTX)
```

K němu přišly doplňkové podklady (karty, facilitace, deník, plátna, demonstrátory), které Claude převedl do `content/kits/mf01.json`. Pro další workshopy je dodávejte rovnou jako `kits/<id>.json` uvnitř balíčku (formát v [CONTENT_SCHEMA.md](CONTENT_SCHEMA.md)).

Soubory ke stažení: cesta v `downloads/*.json` (`file`) je relativní k `public/downloads/` a musí odpovídat souboru v `assets/`. Doporučená složka: `imaginace/<slug-workshopu>/` (`porozumet`, `navrhovat`, `oslovovat`, `overovat`).

Složka `content-inbox/imaginace-porozumet-v4/` je archivní kopie původní dodávky. Znovu se neimportuje: platná podoba je v `content/` (doplněné `urlSlug`, `pathOutputs` a další úpravy).

Přepsání: soubory zástupných objektů (`status: placeholder`, např. `tools/mf02-1.md`) balíček nahrazuje záměrně; import je vypíše jako kolize a proběhne s `--overwrite`. U obsahu, který už není zástupný, nejprve zkontroluj rozdíly.

Pravidla:
- **Jeden objekt = jeden soubor.** Název souboru je stabilní ID: malá písmena bez diakritiky, číslice a pomlčky (`mf01-1`, `zdrave-maskulinity`).
- Formát `.md` = YAML frontmatter mezi řádky `---` a pod ním text v Markdownu. Formát `.json` = jeden objekt.
- **Vazby jen přes ID** (`workshops: [mf01]`, `references: [connell-2005]`), nikdy kopií textu.
- Nový obsah přichází ve stavu `review` (případně `draft`). `published` nastavuje až člověk po kontrole.
- Vzor všech typů je v [`content-inbox/_example/`](../content-inbox/_example/).

Poučení z balíčku Navrhovat v2: data mimo importní složku (např. `service-explorer.json`) se ručně převádějí do kitu a zapisují do DECISIONS.md; chybějící povinná pole (`urlSlug`) Claude doplní podle schválené tabulky a zaznamená v přehledu změn.

Balíčky Oslovovat a Ověřovat obsahovaly složku `extensions/` s návrhem dat interakcí: Claude ji převádí do kitu a ze zařazeného balíčku odstraní. Sdílené zdroje, které už v repozitáři jsou ověřené, se z balíčku nepřebírají.

## Stavy

| Publikační stav | Význam | Veřejný web |
|---|---|---|
| `draft` | rozpracované | ne |
| `placeholder` | ohlášená pozice, jasně označená „Připravujeme“ | ano (jen nadpis) |
| `review` | čeká na odbornou kontrolu | ne |
| `published` | schváleno | ano |
| `archived` | archiv | ne |

Stav ověření služby (`validation`, jen prototypy a piloty) je jiná věc: `concept` → `prototype` → `tested` → `pilot` → `operational`.

## Bibliografie a evidence

- Každý citovaný zdroj má jeden záznam v `references/`. Texty ho citují ve tvaru autor–rok a odkazují na jeho ID.
- DOI, ISBN ani URL se **nesmí doplňovat odhadem**. Když je ChatGPT nezná, pole vynechá.
- Záznam se publikuje až po ručním ověření (`verified: true`, `checked: <datum>`).
- Typ tvrzení (`claim`) odlišuje postřeh z rozhovorů s muži (`voices`), zjištění z publikovaného výzkumu, teoretický koncept, syntézu projektu, pracovní hypotézu, doporučení pro praxi a ukázkový koncept.
- Kontrola má dva oddělené kroky: **správnost metadat** (`verified: true`, `checked`, `metadataSource`: `crossref` | `katalog` | `vydavatel` | `jiny`) a **odborná kontrola relevance** týmem (`relevanceApproved: true`, `relevanceChecked`). `content:publish` zveřejní záznam, jen když platí obojí.
- Publikace bez DOI se ověřují v knihovních katalozích (NK ČR, WorldCat) nebo u původního vydavatele.
- `--verify-doi` porovná DOI s Crossrefem. Upozornění „název neodpovídá“ vzniká i tehdy, když Crossref vede podtitul zvlášť; ověř ručně.

- Datové karty (`evidence`) mají vlastní kontrolu: každé číslo se porovná s primárním zdrojem a do `sourceCheck` se zapíše kde a kdy. Údaj, který zdroj neobsahuje, se vypustí (ne odhadne) a důvod se zapíše do DECISIONS.md.

## Soubory ke stažení a publikace

Dokumenty jsou součástí společného ZIP balíčku. Import je uloží do `public/downloads/`. Produkční build (`npm run build`) po sestavení odstraní z `dist/downloads/` každý soubor, jehož záznam v `content/downloads/` není `published` ani `placeholder` (integrace v `astro.config.mjs`). Ve vývojovém náhledu jsou dostupné všechny. `content:publish` přepne obsah i záznamy dokumentů najednou, takže se obsah a dokumenty zveřejní společně.

Repozitář je veřejný: zdrojové soubory v něm jsou dohledatelné i před publikací. Tým to ví a přijímá (rozhodnutí 2026-12-12).
