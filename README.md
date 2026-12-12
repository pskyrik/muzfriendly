# MužFriendly knihovny

Web projektu **Muži 35+ v knihovnách: redesign služeb pro novou maskulinitu** (VISK2/1522000028), KISK FF MU.

**Web:** https://pskyrik.github.io/muzfriendly/

## Spuštění

Potřebuješ Node.js 22+.

```
npm install
npm run dev        # vývoj na http://localhost:4321/muzfriendly/ (ukazuje i rozpracovaný obsah)
npm run build      # produkční build do dist/
npm run preview    # náhled buildu
```

Každý push do `main` web automaticky sestaví a nasadí (GitHub Actions → Pages).

## Obsah

Obsah je oddělený od kódu ve složce `content/`. Nový obsah přichází z ChatGPT jako balíček do `content-inbox/`:

```
npm run content:check   -- <balíček>
npm run content:import  -- <balíček>
npm run content:publish -- <balíček>
```

## Dokumentace

- [Předávání obsahu](docs/CONTENT_HANDOFF.md) · [Prompt pro ChatGPT](docs/CHATGPT_PROMPT.md)
- [Obsahové modely](docs/CONTENT_SCHEMA.md) · [URL a struktura](docs/ROUTES.md)
- [Designový systém](docs/DESIGN_SYSTEM.md) · [Komponenty](docs/COMPONENTS.md)
- [Stav projektu](docs/PROJECT_STATUS.md) · [Rozhodnutí](docs/DECISIONS.md)
- **[Podklad pro ChatGPT (stav webu, zásady, formát) – jeden dokument](docs/PRO_CHATGPT.md)**
