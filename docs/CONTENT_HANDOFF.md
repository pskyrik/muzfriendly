# Předávání obsahu z ChatGPT

Odborný obsah vzniká v ChatGPT a do webu přichází jako **obsahový balíček**: složka se soubory v přesně daném formátu. Web obsah nikdy nepíše sám. Jen ho přijme, zkontroluje a zařadí.

## Postup

1. **Příprava v ChatGPT.** Použij prompt z [CHATGPT_PROMPT.md](CHATGPT_PROMPT.md). ChatGPT vrátí soubory balíčku.
2. **Uložení.** Vytvoř složku `content-inbox/<název-balíčku>/` (např. `content-inbox/mf01-v1/`) a ulož do ní soubory podle struktury níže.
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
5. **Náhled:** `npm run dev`. Vývojový režim ukazuje i obsah ve stavu `draft` a `review`.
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
  checklists/*.json
  challenges/*.md
  dilemmas/*.json
  prototypes/*.md
  pilots/*.md
  case-studies/*.md
  books/*.json
  resources/*.json
  references/*.json
  downloads/*.json
  studies/*.md
  why/*.md                 argumenty „10 PROČ“
  assets/<podsložky>/…     soubory ke stažení → public/downloads/<podsložky>/…
```

Pravidla:
- **Jeden objekt = jeden soubor.** Název souboru je stabilní ID: malá písmena bez diakritiky, číslice a pomlčky (`mf01-1`, `zdrave-maskulinity`).
- Formát `.md` = YAML frontmatter mezi řádky `---` a pod ním text v Markdownu. Formát `.json` = jeden objekt.
- **Vazby jen přes ID** (`workshops: [mf01]`, `references: [connell-2005]`), nikdy kopií textu.
- Nový obsah přichází ve stavu `review` (případně `draft`). `published` nastavuje až člověk po kontrole.
- Vzor všech typů je v [`content-inbox/_example/`](../content-inbox/_example/).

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
- Typ tvrzení (`claim`) odlišuje výzkumné zjištění, teoretický koncept, syntézu projektu, pracovní hypotézu, doporučení pro praxi a ukázkový koncept.
