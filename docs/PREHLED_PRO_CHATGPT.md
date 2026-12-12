# MužFriendly knihovny: stav webu a další postup

_Přehled pro ChatGPT a tým, 2026-12-12. Celý dokument můžete vložit do konverzace s ChatGPT._

- Web: https://pskyrik.github.io/muzfriendly/
- Repozitář: https://github.com/pskyrik/muzfriendly
- Projekt: Muži 35+ v knihovnách: redesign služeb pro novou maskulinitu (VISK2/1522000028), Katedra informačních studií a knihovnictví FF MU.

## Dělba práce

- **ChatGPT** připravuje obsah: texty, nástroje, hesla, karty, bibliografii. Obsah předává jako balíček souborů podle `docs/CHATGPT_PROMPT.md`.
- **Claude (Claude Code)** staví a udržuje web: strukturu, vzhled, interaktivní prvky a import a kontrolu obsahových balíčků.
- **Tým projektu** rozhoduje o obsahu, ověřuje fakta a citace a dodává podklady, které nejdou vymyslet (loga, písma, kontakty, souhlasy).

Web si nic nevymýšlí. Kde obsah zatím chybí, je zobrazený viditelný zástupný blok („připravujeme“), ne ukázkový text.

## Co je hotové

### Kostra webu (fáze 1)
- Statický web v Astru, automatické nasazení na GitHub Pages po každé změně v `main`.
- Vizuál podle manuálu FF MU: černobílý základ, MUNI modrá #0000DC, světle modrá FF jako plocha, hranaté prvky, bez externích služeb (žádné Google Fonts ani analytika).
- Patička s povinnou publicitou VISK 2.
- Sedm hlavních oblastí:

| | Oblast | Adresa | Stav |
|---|---|---|---|
| 01 | Proč MužFriendly? | /proc/ | kostra, čeká na 10 argumentů |
| 02 | Porozumět maskulinitám | /porozumet/ | kostra, glosář, bibliografie a studie čekají na obsah |
| 03 | Hlasy mužů | /hlasy-muzu/ | **hotovo, s daty** |
| 04 | Akademie (MF01–MF04) | /akademie/ | šablona workshopu hotová, obsah čeká |
| 05 | Nástrojovna | /nastrojovna/ | 20 nástrojů a 8 prototypů jako kostra |
| 06 | Inspirace a čítárna | /inspirace/ | kostra |
| 07 | O projektu | /projekt/ | kostra |

- Každý workshop (MF01 Porozumět, MF02 Zmapovat, MF03 Navrhnout, MF04 Ověřit) má stejnou šablonu: tři délky cesty (210 / 60 / 30 minut), poznatky, vzdělávání, nástroje, prototypy, „Co můžete udělat hned teď“.
- Systém pro příjem obsahu (`content-inbox`): balíček od ChatGPT se automaticky zkontroluje (povinná pole, identifikátory, vazby, DOI), naimportuje, a když něco nesedí, vrátí se zpět.

### Hlasy mužů (sekce 03)
- 159 rozhovorů, které vedli realizátoři projektu, zapojení knihovníci a studenti KISK s muži ve svém okolí (věk 30–89 let), šest otevřených otázek.
- **Záměrně to není prezentované jako výzkum.** Používáme formulace „muži v rozhovorech“, „postřehy z rozhovorů“; ne „výzkumný atlas“, „respondenti“, „zjištění“.
- Interaktivní průzkumník: témata u každé otázky s počty a podíly podle věku, vyhledávání, vyčleněný šum a vtipy, režim „Nejdřív si tipnout“ (vhodný na poradu týmu), připínání citací, poznámky a vlastní štítky, pracovní deska ke zkopírování nebo stažení.
- Anonymizace: odpovědi bez jmen, jen přibližný věk; názvy konkrétních knihoven nahrazené obecným popisem. Zdrojová tabulka není ve veřejném repozitáři.
- Na úvodní stránce je šest otázek s odkazem na průzkumník; sekce „Zkuste to sami“ nabízí otázky jako sadu pro vlastní rozhovory (nástroj MF01.4).

## Na čem budeme pracovat dál

### 1. Studie pro oblast 02 (Claude, s ověřením týmu)
Máme dva hotové texty: _Studie zdravé maskulinity_ (asi 5 200 slov) a _Mužská studia_ (asi 1 500 slov). Claude je převede do šablony studie a glosáře. Texty obsahují značky k ověření (celkem 10× [OVĚŘIT], 19× †): čtenářům se nezobrazí a autor dostane jejich seznam k vyřešení. Interní metodická příloha se nezveřejňuje.

### 2. Obsah pro ChatGPT (podle `docs/CHATGPT_PROMPT.md`), doporučené pořadí
1. **Glosář a teoretické karty** k oblasti 02 (navázat na studie, nezdvojovat je).
2. **10 argumentů „Proč MužFriendly?“** pro oblast 01, včetně podkladů pro poradu vedení.
3. **MF01 Porozumět** jako vzorový workshop: nástroje MF01.1–MF01.5, checklist, dilema, výzva. Postřehy z Hlasů mužů lze citovat jako „Z rozhovorů s muži“, nikdy jako výzkumné zjištění.
4. Poté MF02, MF03, MF04 stejnou strukturou.
5. Bibliografie: jen skutečné, dohledatelné zdroje; nejisté záznamy označit k ověření.

Zásady pro ChatGPT: nevymýšlet studie, citace, čísla ani případové studie; co není ověřené, označit; rozhovory s muži nepopisovat jako výzkum ani je nezobecňovat na „muže“ obecně.

### 3. Interaktivní vrstva (fáze 2, Claude)
Checklisty, karty dilemat a argumentů, generátor otázek „Jak bychom mohli…“, plátna pro návrh služby, Design Passport, tisk a exporty, vyhledávání na webu.

### 4. Podklady od týmu
- Soubory písem MUNI a Neue Haas Unica a potvrzení webové licence (zatím jsou použity náhradní písma).
- Logo MUNI ARTS (SVG) a pravidla publicity VISK 2 (případně logo MK ČR).
- Kontakty, tým a partneři pro oblast O projektu.
