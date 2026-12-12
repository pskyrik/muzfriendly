"""Kódování odpovědí z rozhovorů „Muži a knihovny“.

Spuštění z kořene repozitáře:  python data/hlasy-muzu/pipeline/code_data.py
Vstup:  data/hlasy-muzu/raw/muzi_a_knihovny_anonymizovane.xlsx
Výstup: data/hlasy-muzu/processed/muzi_coded.json (čitelný) a public/data/hlasy-muzu.json (kompaktní pro web)
Kódovací kniha je ve slovníku CB, pravidla pro šum v NONANSWER, UNSURE, JOKE a ruční výjimky v MIMO.
"""
import pandas as pd, re, json, unicodedata, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
P = lambda *a: os.path.join(ROOT, *a)

df = pd.read_excel(P('data','hlasy-muzu','raw','muzi_a_knihovny_anonymizovane.xlsx'))
df.columns = ['c0','q1','q2','q3','q4','q5','q6','vek','tazatel']

def norm(s):
    s = unicodedata.normalize('NFD', str(s).lower())
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn')

def age_num(v):
    m = re.findall(r'\d+(?:[.,]\d+)?', str(v))
    if not m: return None
    nums = [float(x.replace(',','.')) for x in m]
    return round(sum(nums)/len(nums))

QUESTIONS = {
 'q1': 'Kdy jsi byl naposledy v knihovně a proč? Pokud nechodíš, proč ne?',
 'q2': 'Co tě napadne, když se řekne veřejná knihovna? Pro koho podle tebe je?',
 'q3': 'Co ti v současném životě nejvíc chybí nebo co bys chtěl zlepšit?',
 'q4': 'Je něco, kvůli čemu bys do knihovny přišel, i kdyby sis nechtěl půjčit knihu?',
 'q5': 'Jsou témata, o kterých muži nemají moc příležitostí mluvit? Mohla by knihovna vytvořit prostor?',
 'q6': 'Kdyby knihovna říkala, že je „MužFriendly“, co by sis pod tím představil? Co by ti vadilo?',
}
SHORT = {'q1':'Poslední návštěva','q2':'Obraz knihovny','q3':'Co v životě chybí','q4':'Proč přijít bez knihy','q5':'O čem muži nemluví','q6':'Co je „MužFriendly“'}

# codebook: question -> list of (theme, description, regex on normalized text)
CB = {
 'q1': [
  ('Chodí pravidelně / nedávno', 'Byl v knihovně v posledních měsících nebo chodí pravidelně.', r'vcera|minuly tyden|minuly mesic|pred tydnem|pred mesicem|pred (pul rokem|nekolika tydny|par tydny|14 dny|dvema tydny|2 tydny|dvoma tyzdnami)|pravideln|jednou (za|tydne)|tyzdne dozadu|v tydnu|nedavno|asi tyden|mesic zpet|pred 2 mesici|pred dvema mesici|v lete|listopad|v poslednom roku|minuly tyzden|pred mesiacom'),
  ('Naposledy při studiu nebo ve škole', 'Knihovna spojená se školou, maturitou, vysokou školou.', r'matur|skol|studi|vysok|bakalar|diplomov|gymnaz|statnic|zakladn|prvn[ie] trid|v 8\. tride|prvom stupni|na vyske|semestr|stredn'),
  ('Kupuje si knihy nebo má vlastní', 'Knihy si raději kupuje, dědí nebo půjčuje od známých.', r'kupuj|kupova|koupi|kupuji|mam (dost knih|doma)|doma (mam|mame)|od (kamaradu|znamych)|sbiram|zasobeny'),
  ('Internet a digitální zdroje', 'Informace a čtení řeší online, audioknihy, e-knihy, podcasty.', r'internet|online|audio|e-?kni|ctecc|ctecka|podcast|digital|v mobile|piratim|stahn|na webu|videa'),
  ('Nečte nebo ho čtení nebaví', 'Čtení není jeho činnost.', r'necte|necitam|nectu|necita|nebavi|malo ctu|moc nectu|nerad cte|nectenar|nejsem clovek.*knizky|knizky nejsme|nemam rad cteni|citam malo|vela necitam|nejak necte'),
  ('Nedostatek času nebo dostupnost', 'Nemá čas, knihovna je daleko nebo má nevhodnou otevírací dobu.', r'nemam cas|nema cas|nedostatk\w* (volneho )?casu|casove|nestiha|30 minut|daleko|zavira|po ceste|oteviraci|nemam tam cas|nemam na citanie cas|malo casu'),
  ('Doprovod dětí nebo partnerky', 'Do knihovny šel kvůli dětem, vnoučatům nebo partnerce.', r'syn|dcer|vnuc|deti|s detmi|pritelkyn|manzelk|mamce|sestra|pro sve deti|dceri'),
  ('Akce, přednáška, služba', 'Přišel na akci, přednášku, tisk, za prací nebo kávou.', r'akc|prednask|predask|beseda|noc vedcu|tlac|vytisk|kafe|kav|fotit|kurz|skoleni|turist|budov'),
  ('Dlouho nebyl (roky až desítky let)', 'Poslední návštěva je roky nebo desítky let stará.', r'pred \d+ ?let|let zpatky|let zpet|davno|dlouho|v roce (19|200|201|202[0-3])|pred (peti|deseti|dvaceti|triceti|ctyriceti|vice nez)|pred \d+ rok|jako dite|nepamat|years old|pred viac|pred 15 rokmi|^2020|13 let|pred 8 lety|pred 36|pred 46|pred 24|pred 18'),
  ('Nechodí vůbec', 'Do knihovny nechodí, nemá potřebu.', r'nechodim|nechodi|nebyl|nemam potrebu|nepotrebuj|nevidim (v tom )?(nejaky )?(vyhod|duvod)|nema potrebu|vubec nechod|nepotrebuji'),
  ('Fond ho nezaujal', 'Nabídka neodpovídá jeho zájmům.', r'nabidka byla mala|velmi malo z toho|nemaju pre neho|zaujimavu odbornu'),
 ],
 'q2': [
  ('Místo plné knih, půjčovna', 'Základní obraz: budova s knihami, kde se půjčuje.', r'knih|knizk|pujc|poziciava|regal|polic'),
  ('Pro všechny', 'Knihovna je otevřená každému.', r'pro (vsechny|kazdeho|kohokoliv|kazdy)|pre vsetkych|vsech (vekov|generac)|siroke(j)? verejnost|kdokoli|kdokoliv|vsetky|vsichni|lidi vseho|vseho veku|obyc'),
  ('Studenti a žáci', 'Představa studentů, školáků, zkouškového.', r'student|skolak|zac|zak[uy]|mladez|skolni|skusk'),
  ('Senioři a důchodci', 'Představa starších lidí a důchodců.', r'duchod|senior|starsi lid|starsi.* lid|starych'),
  ('Děti a rodiny', 'Představa dětí a rodičů s dětmi.', r'deti|detsk|rodic|rodiny|pre deti|pro deti'),
  ('Čtenáři a milovníci knih', 'Lidé, kteří rádi a hodně čtou.', r'ctenar|citatel|rad[ia]? ctou|kteri ctou|hodne ctou|chteji cist|milovn|maji cas cist|rychle ctenare|radi citaju'),
  ('Ticho a klid', 'Knihovna jako tichý a klidný prostor.', r'ticho|tich|klid|pokoj'),
  ('Zastaralé, staré, prach', 'Negativní obraz: stará budova, prach, zastaralost.', r'zastar|star[ay] budov|prach|nezrekon|stara pani|tmu|stara baba'),
  ('Vzdělání, informace, kultura', 'Místo vzdělávání a informací.', r'vzdel|inform|kultur|vedomost|odborn|ucit'),
  ('Půjčování zdarma, úspora', 'Knihy bez nutnosti kupovat.', r'zadarmo|nemusi .*kupovat|nemaji (dost )?penez|drahe|vyplati|aniz by .*musel davat|nemaju peniaze|nemuze dovolit|nechteji knihy kupovat'),
  ('Akce a komunita', 'Přednášky, setkávání, společenský prostor.', r'prednask|akc|beseda|besed|setkav|spolecensk|kurz|program|relax|odpocin'),
  ('Paní knihovnice za pultem', 'Obraz ženského personálu, často stereotypní.', r'knihovnic|kniznick|pani (za|knih)|za pult|za prepazk|ochotny personal|personal'),
 ],
 'q3': [
  ('Volný čas a čas pro sebe', 'Nejčastější odpověď: chybí čas.', r'cas|volno|volna|casu|teleport|dvojnik|klonov'),
  ('Zdraví a kondice', 'Zdraví, fyzička, pohyb, spánek.', r'zdrav|kondic|fyzic|zuby|zub|zada|spat|spanek|hybat|sport|plav|cvic|lek|nemoc|cukrovk|invalid'),
  ('Přátelé a společnost', 'Málo přátel, kontaktů, nových lidí.', r'pratel|priatel|kamarad|kamarat|spolecnost|socialn|novych lid|nove lidi|vztah|lidi poznat|poznat nov|spoznat lud|okruh lidi|zoznam|zajem od druhych|mezilidsk'),
  ('Rodina a rodičovství', 'Čas s rodinou, rodičovství, děti.', r'rodin|rodic|deti|syn|manzelk|vnuc'),
  ('Práce, kariéra a peníze', 'Výdělek, jistota práce, finance, kariéra.', r'vydel|penez|prachy|financ|cashflow|karier|istota prace|prac(e|i|ovn)|bohat|ekonom|podnik'),
  ('Osobní rozvoj a nové dovednosti', 'Učení, jazyky, koníčky, AI, seberealizace.', r'osobni zivot|sebeident|rozvoj|dovednost|schopnost|naucit|jazyk|konick|zajm|zalib|seberealiz|projekt|fotograf|ai |umel|cist|knih|manga|motivov|cestov|odvah'),
  ('Klid, odpočinek, méně stresu', 'Zpomalit, odpočinout si, méně stresu.', r'stres|klid|odpocin|zpomal|pohod|pokoj|relax|uspechan|spech|rovnovah|energi|busy|radost|nehnat'),
  ('Výhrady ke společnosti a světu', 'Kritika společnosti, politiky, světa.', r'kultur|spolecnost je|politick|statu|svet|valk|lidsk|empati|tolerance|upriminost|uprimnost|usmevav|zdvorilost|lasky|fair play|konzum|rozum'),
  ('Nic mu nechybí', 'Je spokojený.', r'nic (mi |mu )?(moc |zasadniho |tak moc )?(ne)?chyb|nechybi (mi )?(vubec )?nic|spokojen|nic mi nechyba|nic mi nechybi|nic mu nechybi|stastny'),
 ],
 'q4': [
  ('Přednášky a besedy', 'Odborné, cestovatelské, historické přednášky a debaty.', r'politick|deje ve svete|prednask|predask|besed|debat|diskus|diskuz|seminar|prezentac|cestopis|cestovatel|historie|histori|pametnik|veteran|psycholog'),
  ('Autoři a literatura', 'Autorská čtení, autogramiády, křty knih, debaty o knihách.', r'tipy|literatur|autor|autogram|krest|predcit|verejne cteni|citani|spisovatel|literarni klub|knizna besiedka'),
  ('Praktické kurzy a workshopy', 'Počítače, opravy, dílna, technologie, 3D tisk.', r'kurz|workshop|diln|dielen|dieln|oprav|pocitac|technolog|3d|digitalni lab|prakticky|praktick'),
  ('Klidné místo ke studiu a práci', 'Tichý prostor, internet, pracoviště.', r'relax|verejny priestor|klid|tich|studov|soustred|prac(ovat|e v klidu|ovan)|internet|pracovn|praci'),
  ('Kavárna a posezení', 'Káva, občerstvení, příjemné posezení.', r'kav|kafe|obcerstv|zakusk|cukrar|pivo|vino|posed|sednout|sedacky|caj'),
  ('Setkávání lidí a komunita', 'Poznat lidi, setkat se s přáteli, klub.', r'setkan|setkav|stretnut|stretav|poznat (nove )?lidi|kamarad|pratel|priatel|komunit|kontakt|klub|lid(i|mi) s podobn|spolecensk|networking|blind'),
  ('Hry', 'Deskovky, šachy, herní večery, počítačové hry.', r'deskov|hry|her|sach|chess|draci doupe|deskohran'),
  ('Akce s dětmi a pro rodiny', 'Programy pro rodiče s dětmi, dětský koutek.', r'det|dcer|syn|rodic|tat[ay] s|vnuc|rodinn'),
  ('Kultura: hudba, film, výstavy', 'Koncerty, promítání, výstavy, vinyly.', r'koncert|hudb|muzik|film|promit|vystav|vinyl|divadl|dramox|tanec|kulturni|vecir|comic|architekt'),
  ('Služby: tisk, internet, půjčování věcí', 'Tisk, skenování, půjčování nářadí, časopisy.', r'tlac|tisk|sken|naradi|prakticke veci|casopis|krizovk|toalet|mang'),
  ('Zajímavé akce obecně', 'Přišel by na „nějakou zajímavou akci“ bez upřesnění.', r'akc|podujat|program'),
  ('Nic by ho nepřilákalo', 'Do knihovny jen kvůli knihám nebo vůbec.', r'^(asi )?(ne|nie|nic)\b|nic me nenapada|nenapada me nic|zadnou akci|spise ne|asi ani ne|tezko|nepremyslel|neni asi neco|bohuzel nic|nie,|jen kvuli knih|kvuli knih|vyslovene pozic|nejsem ten typ|mna tazko|nema o ne zajem|nevidi duvod'),
 ],
 'q5': [
  ('Duševní zdraví a emoce', 'Psychika, emoce, pocity, deprese, vyhoření.', r'psych|dusevn|mental|emoc|pocit|cit(y|ov)|citlivost|slabost|deprese|vyhoren|vnutorna|projevovat'),
  ('Stres a tlak na výkon', 'Tlak v práci, na výkon, zodpovědnost, zvládnout vše sám.', r'stres|tlak|vykon|zodpoved|prac(e|ovn)|zvladnout|nejistot|vsechno sam|uspesn|hrdost|podnik'),
  ('Peníze a zajištění rodiny', 'Finance, živitel rodiny.', r'financ|penez|peniaz|zabezpec|zivitel|cashflow'),
  ('Vztahy, rozchody, rodina', 'Partnerské vztahy, rozvod, rodinné problémy.', r'vztah|rozchod|rozvod|rodin|partner|seznam|zoznam|odmitnut|komunikac'),
  ('Otcovství a mužské role', 'Role táty, partnera, živitele.', r'otcov|tat[ay]|otc|rodicov|role'),
  ('Zdraví, stárnutí, sexualita', 'Mužské zdraví, prevence, stárnutí, sexualita, andropauza.', r'zdrav|doktor|prevenc|starnut|andropauz|sexual|plodnost|duchod|vyssom veku|starsim veku'),
  ('Osamělost', 'Samota, ztráta kamarádů, důchod.', r'samot|osamel|osamelost|ztraceji kontakt|chybi spolecnost|nikoho'),
  ('Knihovna není vhodné místo', 'Témata existují, ale do knihovny nepatří.', r'(nedovedu si.*predstavit|nechodil resit|absolutne ne|verejne v knihovne|jine instituce|negativni reakci|nenapadn|v jinem prostredi|vhodnym mistem|neviem ci by to fungovalo|neviem si predstavit|nehod|neresil bych|nevyuzil|nevim, jestli|neni dobr|nedokaze si predstavit|neviem ako|pochybuj|nevhodn|nevyres|tezko vytvori|neni vhodnym|nebyla vhodnym|nemam zajem o nich mluvit|neprirozen|nebyla to spravne|nemyslim si, ze by knihovna|nemyslí|neni dobry napad|zrovna knihovn|vyresi)'),
  ('Řeší se v hospodě nebo s kamarády', 'Na to je hospoda, pivo, kamarádi.', r'hospod|krcm|pivo|piva|u piva|s kamaradom|s kamaratmi|mezi sebou'),
  ('Knihovna by mohla vytvořit prostor', 'Vidí pro knihovnu roli: klub, setkání, diskuse, mužské kruhy.', r'knihovn\w* (by )?(snad )?(mohl|moh|pomoc)|kniznic\w* (by )?(mohl|vytvori)|klub|setkan|setkav|diskuz|diskus|kruh|stretav|stretnut|prostor pro|priestor|prednask|anonymnich|vytvorit prostor|by tam (sel|prisel)'),
  ('Jiná témata: hodnoty a zájmy', 'Náboženství, feminismus, souhlas, LGBTQ+, koníčky.', r'nabozenst|feminism|svoleni|consent|lgbt|motork|kvantov|seberozvoj|osobnost'),
  ('Žádná taková témata', 'Muži mohou mluvit o všem, nic ho nenapadá.', r'v mojom zivote asi nie|nemam nazor|kdo chce prilezitost|kto sa chce|asi ne, nebo|^ne, ale|^(ne|nie|asi ne|obecne ne|myslim, ze ne)\.?$|nenapada|nic me nenapada|zadne takove|nemam potrebu|mluvi o vsem|mluvit podstate o vsem|zadne konkretni|nemyslim si a aj|nevim o tom|nenapadaju|zadne mi'),
 ],
 'q6': [
  ('Název odrazuje nebo zní uměle', 'Divné, anglické, marketingové, „woke“ označení.', r'podivn|divn|zvlastn|anglick|marketing|nalepk|umel|woke|odradil|odradzuje|rozesmal|zbytecn|nevydaren|predstira|nasilu|zarazeny|zvlastne|sexistick|nedava (mi )?smysl|negativn|zvlastni'),
  ('Knihovna má být pro všechny', 'Odmítnutí škatulkování podle pohlaví, knihovny už jsou pro muže.', r'nevytvari prostredi|muznefri|normalnu kniznicu|je jedno|nechapal|neni potreba|pro vsechny|pre vsetkych|skatulk|vyclen|bez ohledu na pohlavi|unfriendly|diskrimin|jednostran|ostatni knihovny nejsou|nebyla pro muze|vsechny knihovny jsou|vacsina priestorov|neni muzfriendly|pohlavi friendly|tahat pohlavi|nikoho nevyclenuje|obe pohlavi|oboje pohlavi|nemusi to byt vyhradne|nemusi byt'),
  ('Fond a žánry pro muže', 'Sport, historie, technika, sci-fi, krimi.', r'zanr|literatur|knih[ay]? o|tituly|sci-?fi|fantasy|krimi|kriminal|historick|technick|technik|sport|auta|kutil|odborn|sortiment'),
  ('Akce a programy pro muže', 'Přednášky, workshopy, kluby, aktivity na míru.', r'vecier|akc|aktivit|prednask|program|workshop|diln|kurz|klub|diskus|debat|besed|setkav|setkan|stretav|zdielat|sdilet|popovidat'),
  ('Vítající, neformální atmosféra', 'Muž se tam necítí nepatřičně, i když nepřišel číst.', r'skvel|vit[aá]|vita|necit.*nepatricn|nebude citit|citi normalne|necit|pratelsk|pratelska|vstricn|otevren|neformal|uvolnen|dobre|prijemn'),
  ('Prostor k posezení a relaxaci', 'Gauče, sedačky, káva, soukromí.', r'sedack|gauc|posez|relax|kav|soukrom|pohodl|klidn|obcerstv|zakusk|caj'),
  ('Knihovna cílí na muže', 'Rozumí pojmu jako cílení: témata a nabídka pro muže, snaha muže přilákat.', r'zamer\\w* na muze|pro muze|pro nas|o co se chlapy|nalakat|prilakat|pocita i s muzi|podporuje aktivni|temata, ktera muze|temy ktore|muze zajima|citlive mluvit'),
  ('Mužský personál', 'Více mužů mezi knihovníky.', r'knihovnikem byl muz|muzsky personal|nepracuju len zeny|nepracuju len|muzi, ktori by vedeli|personal'),
  ('Stereotypy a vtipy', 'Pivo, sport v TV, „žádné ženy“, porno.', r'piv|porn|erotick|zadne zeny|zena|zeny|zenu|zensk|whisky|doutnik|harley|bar|destilat|posilovn|obrazovk|playstation|cepov'),
  ('Neví, nerozumí pojmu', 'Pod pojmem si nic nepředstaví.', r'nevim|neviem|netusim|nerozum|nic (konkretniho )?(si )?(nepredstav|predstavit)|nedokaze si nic|nedokazu si|tezko rici|tezko rict|nevedel|neumim si|nemam (vubec )?tuseni|nepredstavil'),
 ],
}

# noise / meta categories
NONANSWER = r'^(nan|x|bez odpovedi\.?|nechci odpovidat|-|\s*)$'
UNSURE = r'^(asi ne|ne|nie|ano|ano\.|nevim|nevim o tom|tezko\.?|tezko rict|asi ani ne|myslim, ze ne|obecne ne|nie\.|asi ne\.|nic me nenapada|nenapada me nic\.?|nemam potrebu nic resit.*)$'
JOKE = {
 'q3': r'levnejsi pivo|whisky|teplejsi pocasi|ekomonik',
 'q4': r'zensky personal|levne pivo|odreagovat od zeny',
 'q5': r'pomlouvat zeny|kance|koralk|dolnak',
 'q6': r'z legrace|porn|zadne zeny|ani jedna zena|hezke zeny|erotick|cepovat pivo|cepovani piva|pivem|pivo,|pivo a|tocene pivo|nemelo by tolik zen|ani jedna|zenske vylouceny|doutnik|whisky|harley',
}
PARAPHRASE = r'\b(respondent|podle nej|podle neho|chybi mu|by prisel|predstavil si|predstavi si|napadlo ho|napadne ho|nenapadlo ho|nenapada ho|vnima |nemysli si|byl naposledy|v knihovne byl|ocenil by|rad by|chtel by|zajimaly by ho|zajimal by ho|nevi,|do knihovny nechodi|nechodi,|tazatel|dedova|deda |by pro neho|by pro nej|by si predstavoval|bylo argumentovano|nechce se mu)'
OLD_PARA = r'\b(respondent|podle nej|podle neho|rekl, ze|chybi mu|by prisel|by si predstavil|predstavil si|napadlo ho|napadne ho|nenapadlo ho|nenapada ho|nema |byl |chodi |vnima |nevi |nemysli|myslí si|bylo argumentovano|nechodi|predstavi si|ocenil by|chce|rad by|chtel by|zajimaly by ho|neumi|nema o)'

# Anonymizace: konkrétní knihovny a místa, podle kterých by šlo muže dohledat (rozhodnutí autora 2026-12-12).
ANON = [
    ('Žďárská knihovna (Knihovna Matěje Josefa Sychry)', '[místní městská knihovna]'),
    ('v Univerzitní knihovně v Bratislavě', 'v [univerzitní knihovně v zahraničí]'),
    ('Knihovnu Bedřicha Beneše Buchlovana v Uherském Hradišti', '[místní městskou knihovnu]'),
    ('Státní vědeckou knihovnu v Košicích', '[vědeckou knihovnu v zahraničí]'),
    ('Knihovnu Jiřího Mahena u nás v Líšni', '[pobočku místní městské knihovny]'),
    ('do knihovny ještě v Pardubicích', 'do knihovny ještě v [jiném městě]'),
]
def anon(t):
    for a, b in ANON: t = t.replace(a, b)
    return t

MIMO={('R073','q4'),('R113','q3'),('R113','q2')}
rows = []
for i, r in df.iterrows():
    rec = {'id': f'R{i+1:03d}', 'age_raw': str(r.vek).strip(), 'age': age_num(r.vek), 'answers': {}}
    pass
    texts = {q: ('' if pd.isna(r[q]) else str(r[q]).strip().strip('"').strip('„“').strip()) for q in QUESTIONS}
    for q in QUESTIONS:
        t = anon(texts[q].replace('spolku B3!','spolku [název]')); n = norm(t).strip()
        flags = []; themes = []
        if re.match(NONANSWER, n):
            status = 'chybi'
        else:
            # duplicate of another question's answer in same row -> mimo otazku
            dup = any(q2 != q and texts[q2] and len(t) > 40 and (norm(texts[q2])[:60] == n[:60]) for q2 in QUESTIONS)
            if dup and q in ('q3','q4'):
                status = 'mimo'
            elif q in JOKE and re.search(JOKE[q], n) and not [t for t,_,rx in CB[q] if t!='Stereotypy a vtipy' and t!='Prostor k posezení a relaxaci' and re.search(rx,n)]:
                status = 'vtip'
            elif re.match(UNSURE, n.rstrip('.').strip()):
                status = 'kratka'
            else:
                status = 'obsah'
            for theme, desc, rx in CB[q]:
                if re.search(rx, n):
                    themes.append(theme)
            if status == 'kratka' and themes:
                pass
        if (rec['id'],q) in MIMO: status='mimo'
        if re.search(PARAPHRASE, n): flags.append('parafraze')
        rec['answers'][q] = {'text': t, 'status': status, 'themes': themes, 'flags': flags}
    rows.append(rec)


# report
import collections
for q in QUESTIONS:
    st = collections.Counter(r['answers'][q]['status'] for r in rows)
    th = collections.Counter(t for r in rows for t in r['answers'][q]['themes'] if r['answers'][q]['status']=='obsah')
    unc = [ (r['id'], r['answers'][q]['text'][:110]) for r in rows if r['answers'][q]['status']=='obsah' and not r['answers'][q]['themes']]
    print('\n===', q, dict(st));
    for k,v in th.most_common(): print(f'  {v:3d} {k}')
    print('  UNCODED', len(unc))
    for u in unc: print('   ', u)

out = {'questions': [{'id':q,'text':QUESTIONS[q],'short':SHORT[q],'themes':[{'name':t,'desc':d} for t,d,_ in CB[q]]} for q in QUESTIONS],
       'rows': rows}
json.dump(out, open(P('data','hlasy-muzu','processed','muzi_coded.json'),'w'), ensure_ascii=False, separators=(',',':'))
print('para', sum(1 for r in rows for a in r['answers'].values() if 'parafraze' in a['flags']))

# compact file used by the web section
ST = {'obsah':0,'chybi':1,'kratka':2,'vtip':3,'mimo':4}
qs = out['questions']; compact = []
for r in rows:
    arr = []
    for q in qs:
        a = r['answers'][q['id']]; names = [t['name'] for t in q['themes']]
        arr.append([a['text'], ST[a['status']], [names.index(t) for t in a['themes']], 1 if 'parafraze' in a['flags'] else 0])
    compact.append([r['id'], r['age'], r['age_raw'], arr])
json.dump({'q': qs, 'r': compact}, open(P('public','data','hlasy-muzu.json'),'w'), ensure_ascii=False, separators=(',',':'))
print('Hotovo: data/hlasy-muzu/processed/muzi_coded.json a public/data/hlasy-muzu.json')
