# Designový systém

Tokeny jsou v [`src/styles/global.css`](../src/styles/global.css).

## Vztah k fakultní identitě

Web je samostatná projektová značka **pod záštitou FF MU**. Z Grafického manuálu FF MU (MUNI ARTS) přebírá:
- **písmo**: MUNI (monospace, verzálky, prostrkání) na popisky, čísla a logotyp; Neue Haas Unica na text a nadpisy;
- **barvy**: MUNI modrá `#0000DC` (odkazy, focus, primární CTA), MUNI černá, MUNI bílá, fakultní světle modrá `#4BC8FF` (plochy);
- **princip**: jednoduchost a účelnost, žádné dekorace, linky místo boxů.

Mimo manuál jsou čtyři tlumené akcenty workshopů (rozlišení modulů).

Logo MUNI ARTS se vkládá jen z oficiálních souborů (brandcloud), nikdy se nepřekresluje. Do té doby je v hlavičce a patičce textové označení instituce.

## Písma

Písma MUNI a Neue Haas Unica jsou licencovaná a v repozitáři zatím nejsou. Do té doby:
- text: Helvetica Neue / Helvetica / Arial (náhrada podle manuálu),
- popisky: systémový monospace (Cascadia Mono, Consolas, SF Mono).

Aktivace písem: nahraj WOFF2 do `public/fonts/`, odkomentuj `src/styles/fonts.css` a importuj ho v `BaseLayout.astro`. Před zveřejněním ověř, že licence dovoluje webové použití mimo muni.cz.

## Barvy a kontrast (WCAG 2.2 AA)

| Token | Barva | Na bílé | Použití |
|---|---|---|---|
| `--ink` | #000 | 21 : 1 | text |
| `--ink-2` | #3d3d3d | 10,9 : 1 | sekundární text |
| `--ink-3` | #636363 | 6,0 : 1 | metadata |
| `--muni-blue` | #0000DC | 10,3 : 1 | odkazy, focus, CTA |
| `--arts-blue` | #4BC8FF | **1,9 : 1** | jen plochy s černým textem (11 : 1), nikdy text |
| `--arts-blue-soft` | #DBF3FF | – | jeden výrazný pás na stránce, zvýraznění hledání; vždy s tmavým textem, ne pro poznámky |

Používá se jen paleta FF MU: #0000DC, #4BC8FF, #000000, #FFFFFF (+ neutrální šedé pro metadata a linky). Původní individuální barvy workshopů (zelená, okrová, fialová) jsou zrušené (rozhodnutí týmu 2026-12-12).

### Rozlišení workshopů: geometrické motivy

Workshopy sdílejí paletu a liší se motivem (`src/components/imaginace/WorkshopMotif.astro`), číslem, slovesem, typografií a kompozicí:

| Workshop | Motiv | Význam |
|---|---|---|
| 01 / Porozumět | čočka: modrý kruh, světle modrý kruh, černý bod | dívat se a vidět |
| 02 / Navrhovat | skládané čtverce s úhlopříčkou | stavět, skládat |
| 03 / Oslovovat | vlny signálu z rohu | dosáhnout k lidem |
| 04 / Ověřovat | trojúhelník s měřítkem | posuzovat, měřit |

Motiv je dekorativní (`aria-hidden`), význam nese text. Používá se na přehledu Imaginace, v hlavičce workshopu, na homepage a v Nástrojovně.

### Typy tvrzení bez závislosti na barvě

Linka vlevo: zjištění modrá plná · postřehy z rozhovorů světle modrá silná · koncept černá plná · syntéza světle modrá · hypotéza modrá čárkovaná · doporučení černá dvojitá · ukázka modrá tečkovaná · normativní argument modrá dvojitá · metodologický princip černá čárkovaná. Vždy s textovým popiskem.

## Typografie

- Velké nadpisy: tučná groteska, záporné prostrkání, `text-wrap: balance`.
- Popisky (`.label`): monospace, verzálky, prostrkání 0,14 em (odkaz na písmo MUNI).
- Odborný text (`.prose`): 18 px, řádkování 1,65, šířka max. 40 rem, dělení slov.

## Layout

- 12sloupcová mřížka (`.grid`), max. šířka 88 rem, asymetrické kompozice (3 + 9).
- Žádné zaoblené karty (`--radius: 0`). Struktura vzniká z linek (`.list-ruled`, `.rule`).
- **Popisky a čísla:** malé prostrkané popisky velkými písmeny (`.label`) jen pro krátká metadata (země, rok, typ). Celé věty a popisky uvnitř karet sázej běžným písmem s tučným úvodním slovem („Výstup:“, „Modelový příklad:“). Čísla sekcí odpovídají menu (01–07); pořadová čísla jen tam, kde jde o skutečné pořadí (otázky, kroky).
- **Poznámky a upozornění** nemají výplň ani boční pruh: tenká linka nad textem (`border-top: 1px solid var(--line)`) a tučné úvodní slovo („Nejde o výzkum.“, „Upozornění na obsah:“). Krátké upozornění v hlavičce patří do úvodního odstavce. Levá linka je vyhrazena typům tvrzení (`Claim`) a citacím z rozhovorů, přerušovaný rámeček stavu Připravujeme. Světle modrá plocha je nejvýš jeden výrazný pás na stránku (např. „Zkuste to sami“) a zvýraznění hledaného slova.
- Charakter částí: **editorial** (homepage, Proč), **studijní** (studie, glosář: úzká sazba + boční obsah), **nástrojový** (Nástrojovna: seznamy s filtry), **výzkumný** (Hlasy mužů: data s metodickým kontextem), **dílenský** (Imaginace: workshop jako pracovní plocha s interaktivními prvky).

## Stavy a typy obsahu

- **Placeholder**: přerušovaný rámeček + šrafa + popisek „Připravujeme · zdroj“.
- **Ukázkový koncept**: světle modrý štítek; prototypy mají navíc pruh s upozorněním, že nejde o ověřenou službu.
- **Typy tvrzení**: levá linka v barvě typu + drobný popisek; hypotéza čárkovaně, ukázka tečkovaně.

## Interaktivní prvky Imaginace (`src/components/imaginace/`)

Sdílené třídy v `global.css`: `.ia` (blok s horní linkou), `.ia-label` (drobný popisek velkými písmeny), `.ia-actions` (řada tlačítek: kopírovat, stáhnout .md, tisk, vymazat), `.ia-privacy` (poznámka „ukládá se jen v tomto prohlížeči“), `.ia-choice` (volba jako hranatý čip, vybraná = černá).

| Komponenta | Použití | Úložiště (localStorage, prefix `mf-`) |
|---|---|---|
| `Mirror` | Zrcadlo knihovny: 4 odpovědi, doporučení u odpovědí jiných než „ano“, bez skóre | `mirror-<checklist>` |
| `SituationCards` | karty životních situací + losování, štítek „Modelová situace“ | – |
| `DiscussionCards` | balíček diskusních otázek (další / předchozí / náhodná) | – |
| `Canvas` | plátno nástroje, autosave | `canvas-<tool>` |
| `Journal` | Designový deník: více deníků, kapitoly, přebírání mezi kapitolami s upozorněním na změnu, export/import JSON, .md, tisk | `journals` |
| `ServiceExplorerDemo` | demonstrátor `service-explorer`: volba varianty (radio), schematický půdorys se stoly a ukazatel organizační náročnosti (`scale`), interaktivní časová osa programu (tlačítka s `aria-pressed`, výstup `aria-live`), perspektivy jako záložky WAI-ARIA (šipky, Home/End), bloky; kopírování a vložení do deníku. Při tisku se zobrazí všechny perspektivy. | – |
| `CampaignExplorerDemo` | demonstrátor `campaign-explorer`: rámec × formát (radio), náhled plakátu (MUNI modrá, bílý text) / příspěvku / textu pro partnera, pole pro skutečné údaje, editovatelný text (před nahrazením upraveného textu se ptá) | – |
| `OutreachExplorerDemo` | demonstrátor `outreach-explorer`: služba (select) × cesta oslovení (radio), řetěz knihovna → prostředník → kanál → pozvaný, editovatelná pozvánka s upozorněním po změně služby (`role=status`) | – |
| `TheoryOfChangeBuilder` | Stavitel teorie změny: volba výsledku, řetěz šesti editovatelných polí, perspektivy aktérů a neshody; upravená pole přepíše jen po potvrzení | `mf-toc-<workshop>` |
| `PulseExplorerDemo` | demonstrátor `pulse-explorer`: neaktivní náhled papírové karty (`aria-hidden`) a editovatelné otázky; žádný sběr odpovědí | – |
| `ImpactMapDemo` | demonstrátor `impact-map`: výsledek → důkazy → chybějící hlasy → alternativní vysvětlení → rozhodnutí | – |
| `Translator` | Překladač knihovničtiny: modelové dvojice (radio karty), vlastní varianta, kopírování a zápis do deníku | `mf-translator-<workshop>` |
| `IdeaGenerator` | „Co kdyby…?“: karty kategorií (select s popiskem), losování kombinace, výměna jedné karty, vlastní nápad, kopírování a uložení do deníku | `mf-idea-<workshop>` |
| `WorkshopMotif` | geometrický motiv workshopu (SVG) | – |
| `HmwGenerator` | „Jak bychom mohli…?“, upozorní na řešení v otázce a na obecné „muži“; zápis do deníku | `hmw` |
| `ListeningDemo` | demonstrátor „Knihovna naslouchá“: cyklus + modelová databáze | `demo-listening` |
| `LifeSituationsDemo` | demonstrátor „Knihovna v životních změnách“: situace vs. klasické menu | – |

Barvy jen z tokenů (MUNI modrá #0000DC, FF MU #4BC8FF, černá, bílá). Modelové a ukázkové prvky vždy nesou viditelný štítek. Veřejné rozhraní nezobrazuje interní kódy (MF01, MF01.1); workshop se označuje „01 / Porozumět“.

Závěr posledního workshopu (`#novy-cyklus`): motiv 01, pět principů (Nasloucháme, Spoluvytváříme, Experimentujeme, Ověřujeme, Učíme se), návrat k Porozumět a odkaz na Designový deník. Žádný certifikát.

`p.badge` (samostatný štítek v odstavci) se smí zalomit; štítky v řádcích zůstávají nezalomené.

## Sekce Proč MužFriendly? (`src/components/proc/`)

| Komponenta | Co dělá | Úložiště |
|---|---|---|
| `ArgumentPicker` | karty 10 PROČ (typ tvrzení, modelový příklad, hranice, otázka, zdroje); výběr nejvýše tří, vlastní zdůvodnění, kopie a tisk výběru vč. úplných zdrojů a hranic | žádné |
| `EvidenceCards` | datové karty: pruhy jen u podílů se stejným jmenovatelem, tabulka vždy v DOM (přepínač graf/tabulka), omezení vždy viditelné, kopie karty vč. omezení a zdroje; v tisku jen tabulky | žádné |
| `SituationCards` | situace z knihovnické praxe: mřížka 2/1 sloupec, každá karta nativní `<details>` (Prozkoumat situaci); po otevření situace, rovnocenné pohledy (stejný rámeček, žádné barevné hodnocení), otázky, „Chcete téma dále rozpracovat?“ s odkazy na nástroje; kopírovat, vytisknout kartu, vybrat více na poradu (tisk každé na vlastní stránku); výběr se neukládá; žádné hlasování ani skóre; `#situace-NN` kartu otevře |
| `Canvas` s `consent` | plátno porady; ukládá do prohlížeče až po zaškrtnutí souhlasu, odškrtnutí data smaže | `mf-proc-porada` (jen po souhlasu) |

Námitky jsou nativní `<details>` s tlačítkem „Rozbalit všechny“; při tisku se rozbalí. Charta je černá plocha se světle modrými linkami (v tisku na bílé). Teorie změny je řetězec šesti kroků s čárkovanými šipkami (= předpoklad) a skrytým textovým vysvětlením. Tisk jednotlivého výstupu: `printSheet()` v `src/scripts/local.ts` vytiskne jen zadaný text (třída `print-sheet` na `<html>`).

## Sekce Porozumět maskulinitám (`src/components/porozumet/`)

| Komponenta | Co dělá | Úložiště |
|---|---|---|
| `DimensionWheel` | kruh osmi rovnocenných výsečí (SVG odkazy) a seznam; vybraná výseč modrá, hover světle modrá plocha; šipky mění výběr; bez JS a v tisku všechny karty | žádné |
| `ConceptAtlas` | atlas v pásech vrstev; pořadí uzlů minimalizuje délku vztahů; typ vztahu: teoretický = plná černá, mechanismus = čárkovaná modrá, asociace = tečkovaná černá, hypotéza = čerchovaná modrá, vždy i textem v legendě, detailu a tabulce; mapa se na úzkém displeji posouvá do stran (min. 760 px), textová alternativa pod ní | žádné |

## Titulní stránka a čísla sekcí

- Hlavní sekce mají čísla 01–08 podle navigace (`src/lib/site.ts`). Číslo se píše jen v navigaci, v záhlaví stránky (`PageHead no`) a na titulní stránce jako `.label` „NN / Název“. Číslo podstránky (Glosář, Studio) je číslo její hlavní sekce.
- Titulní stránka má tři celky s velkou římskou číslicí v MUNI modré a nadpisem h2: I Porozumět světu mužů (01–03), II Měnit knihovny (04–05), III Objevovat nové možnosti (06–07); pak 08 O projektu na ploše FF MU. Nadpisy sekcí uvnitř celku jsou h3 (`SectionHead level={3}`).
- Bloky nemají stejnou váhu: 01 Proč a 04 Imaginace jsou široké, 02 a 03 stojí vedle sebe v poměru 5 : 7, Nástrojovna je na světlé ploše s vlastními vstupy, 06 Inspirace a 07 Čítárna jsou dva rovnocenné sloupce oddělené linkou (stejná struktura: číslo, motto, popis, ukázkový seznam, tlačítko).
- Funkci, která ještě neexistuje (Průvodce změnou), zobraz jako text bez odkazu a šipky s poznámkou „Připravujeme“, nikdy jako aktivní odkaz.
- Hlavní navigace se přepíná do tlačítka Menu pod 80rem; osm položek se nad touto šířkou vejde na jeden řádek.

### Ilustrace (MužFriendly Sketchnotes)

Ilustrace a logo pocházejí z balíčku MužFriendly Sketchnotes v1 (soubory WebP ze složky `web/` beze změny, v `public/images/sketchnotes/<kategorie>/`). Výběr, rozměry a alternativní texty z manifestu jsou v `src/lib/sketchnotes-*.json` (`site` = logo a sekce, `citarna`, `proc`). Logo: v hlavičce zůstává textový název; kulaté logo `brand-logo-round` je na úvodní stránce vedle hlavního nadpisu (není certifikátem kvality). Favicona: `public/favicon-32.png` a `apple-touch-icon.png`, zmenšené z `brand-favicon`. Ilustrace sekcí: `PageHead` s parametrem `art` (text 7 : ilustrace 5, pod 56 rem pod sebou), Hlasy mužů a úvodní stránka mají vlastní hlavičku se stejným rozvržením. Inspirace zatím ilustraci nemá; `section-06-inspirace` je u Čítárny. Ilustrace doplňují typografii a bílé plochy, nenahrazují nadpisy ani nenesou informace, které nejsou v textu; u čistě dekorativních `alt=""`.

## Sekce Inspirace a Čítárna (`src/components/inspirace/`, `src/pages/inspirace/`, `src/pages/citarna/`)

| Prvek | Co dělá | Úložiště |
|---|---|---|
| `CultureCard` | typografická karta bez obálek a plakátů; médium nese geometrický motiv (kniha čtverec, film kruh, seriál dva kruhy, hra trojúhelník, podcast vlna, text linky, experiment kříž) v MUNI modré, druhý tvar světle modrý; jazyk vždy textem (● česky ověřeno, ○ neověřeno) | žádné |
| Filtr čítárny | čtyři výběry (téma, médium, publikum, jazyk) kombinované přes AND, stav v adrese, živý počet; bez JS se zobrazí vše | žádné |
| Kurátorské studio | kolekce (přidat, nahoru, dolů, odebrat), osm polí plátna, tisk A3 na šířku, kopie, JSON export a import; Atlas péče se šesti oblastmi bez skóre; návrh nominace jen jako stažený soubor | localStorage `mf-studio-v1`, `mf-pece-v1` |

Kurátorská interpretace (`claim: interpretation`): levý okraj 10 px světle modrý, vždy se štítkem „Kurátorská interpretace“.

Světle modrá #4BC8FF jen jako plocha (hover výseče, zvýraznění řádku), nikdy jako čára nebo text na bílé.

## Přístupnost

Skip link, viditelný focus (3 px MUNI modrá), sémantické landmarky, ARIA tabs s klávesovým ovládáním (šipky, Home, End), volby Zrcadla jako radio ve `fieldset` + `legend`, živé oblasti (`aria-live`) pro doporučení a výstup generátoru, grafy s tabulkou pro čtečky, `prefers-reduced-motion`, tiskové styly.
