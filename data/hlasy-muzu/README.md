# Data sekce Hlasy mužů

159 rozhovorů s muži (věk 30–89 let), které vedli realizátoři projektu, zapojení knihovníci a studenti KISK s muži ve svém okolí. Nejde o reprezentativní ani metodologicky řízený výzkum.

- `raw/` – zdrojová tabulka. **Není v repozitáři** (`.gitignore`); drž ji mimo veřejný web.
- `processed/muzi_coded.json` – čitelná okódovaná data.
- `pipeline/code_data.py` – kódování odpovědí do témat (slovník `CB`, ruční opravy v `MIMO`).
- Výstup pro web: `public/data/hlasy-muzu.json` (čte ho stránka `/hlasy-muzu/`).

Přegenerování (z kořene repozitáře, s tabulkou v `raw/`):

```
pip install -r data/hlasy-muzu/pipeline/requirements.txt
python data/hlasy-muzu/pipeline/code_data.py
```

Anonymizace: názvy konkrétních knihoven (a město R104) jsou nahrazené obecným popisem v hranatých závorkách, viz seznam `ANON` ve skriptu. Nové takové zmínky přidávej tam.

Známé zvláštnosti, které autor ponechává: R139 píše v ženském rodě; R158 odpovídal anglicky; R073–R077 a R144–R150 mají nápadně jednotný styl. R112/R113 mají shodný text q2 (R113 označen jako duplicita). Kódování témat je poloautomatické (pokrytí cca 95 %).
