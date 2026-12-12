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

Známé problémy k ruční kontrole: R112/R113 shodný text q2 (R113 označen jako duplicita); R139 píše v ženském rodě; R158 odpovídal anglicky; R073–R077 a R144–R150 nápadně jednotný styl (přepis, nebo shrnutí?). Kódování témat je poloautomatické (pokrytí cca 95 %).
