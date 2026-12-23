#!/usr/bin/env python3
"""Builds the website: one page per branch, in English and Slovenian.
Change the texts here, then run:  python3 source/build.py
"""
import html, json, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://domen988.github.io/guillermo-escalante-concepts/'
EMAIL = 'gui.escalante.art@gmail.com'
NAME = 'Guillermo Escalante'
L = ('en', 'sl')

# ---------- small texts ----------
T = {
 'tag': ('Painter, potter, musician and mask performer from Argentina, living in Ljubljana for 16 years.',
         'Slikar, keramik, glasbenik in performer z maskami iz Argentine, že 16 let v Ljubljani.'),
 'write': ('Write to me', 'Piši mi'), 'skip': ('Skip to content', 'Preskoči na vsebino'),
 'journeyT': ('My journey', 'Moja pot'),
 'looking': ('What are you looking for?', 'Kaj iščeš?'), 'ask': ('Ask about this', 'Povprašaj o tem'), 'see': ('See more', 'Poglej več'),
 'offer': ('What I offer', 'Kaj ponujam'), 'copylink': ('Copy the link to this page', 'Kopiraj povezavo do te strani'), 'copied': ('Copied', 'Kopirano'),
 'writeP': ('Fill in what you know. The message writes itself.', 'Izpolni, kar že veš. Sporočilo se napiše samo.'),
 'mail': ('Open in email', 'Odpri v e-pošti'), 'copymsg': ('Copy the message', 'Kopiraj sporočilo'),
 'soon': ('WhatsApp, Instagram and Facebook will follow.', 'WhatsApp, Instagram in Facebook še sledijo.'),
 'others': ('Other branches', 'Druge veje'), 'photo': ('Photos', 'Foto'),
 'close': ('Close', 'Zapri'), 'prev': ('Previous', 'Prejšnja'), 'next': ('Next', 'Naslednja'),
 'hello': ('Hello Guillermo,', 'Pozdravljen, Guillermo!'), 'bye': ('Best regards', 'Lep pozdrav'),
 'tap': ('Tap a picture to see all of it.', 'Tapni sliko, da jo vidiš v celoti.'),
 'draft': ('Draft website, December 2026.', 'Osnutek spletne strani, december 2026.'),
}
FIELDS = {
 'what': ('What', 'Kaj'), 'when': ('When', 'Kdaj'), 'where': ('Where', 'Kje'), 'people': ('How many people', 'Koliko ljudi'),
 'age': ('Age of the group', 'Starost skupine'), 'topic': ('What it is about', 'O čem'), 'tongue': ('Language', 'Jezik'), 'name': ('Your name', 'Tvoje ime'),
}

# ---------- the journey on the home page ----------
JOURNEY = [
 dict(art='hunter', place=('Buenos Aires', 'Buenos Aires'), h=('A boy who reads', 'Fant, ki bere'),
  p=('I grew up on the poor outskirts of the city, with Indigenous and European ancestry. Books kept me safe. Don Quixote was one of my teachers.',
     'Odraščal sem na revnem obrobju mesta, s staroselskimi in evropskimi koreninami. Varovale so me knjige. Eden mojih učiteljev je bil don Kihot.')),
 dict(art='rider', place=('Argentina, Patagonia and Chile', 'Argentina, Patagonija in Čile'), h=('Eleven years on the road', 'Enajst let na poti'),
  p=('At 18 I left home for good. I lived in towns, villages and forests, and learned the songs I still play.',
     'Pri 18 letih sem za vedno odšel od doma. Živel sem v mestih, vaseh in gozdovih ter se naučil pesmi, ki jih igram še danes.')),
 dict(art='barn', place=('France, Italy and Croatia', 'Francija, Italija in Hrvaška'), h=('On foot to Tibet, almost', 'Peš v Tibet, skoraj'),
  p=('My plan was to walk from France to Tibet. I got as far as Split.', 'Načrt je bil hoditi iz Francije do Tibeta. Prišel sem do Splita.')),
 dict(art='stag', place=('Ljubljana', 'Ljubljana'), h=('A square with a poet', 'Trg s pesnikom'),
  p=('In other capitals, the statues on the main square held weapons. Here I found a poet and his muse. I stayed, and that was 16 years ago.',
     'V drugih prestolnicah so kipi na glavnem trgu v rokah držali orožje. Tu sem našel pesnika in njegovo muzo. Ostal sem, in to je bilo pred 16 leti.')),
]
PLACES = [('Buenos Aires',) * 2, ('Patagonia', 'Patagonija'), ('Chile', 'Čile'), ('France', 'Francija'), ('Italy', 'Italija'), ('Split',) * 2, ('Ljubljana',) * 2]

# ---------- what people look for ----------
LOOK = [
 dict(id='for-home', h=('Something beautiful for my home', 'Nekaj lepega za dom'), f=['name'], say=('I would like to ask about this: ', 'Zanima me: '), o=[
  ('paintings', ('Original paintings and drawings', 'Originalne slike in risbe'), ('Batik, watercolour, acrylic and ink.', 'Batik, akvarel, akril in tuš.')),
  ('paintings', ('Prints of painting details', 'Odtisi detajlov s slik'), ('A detail of a painting, as a print.', 'Detajl slike kot odtis.')),
  ('ceramics', ('Useful pottery and sculpture', 'Uporabna lončenina in skulpture'), ('Cups, bowls and plates, most with words written on them.', 'Skodelice, sklede in krožniki, večina z zapisanimi besedami.'))]),
 dict(id='for-events', h=('A show for our event', 'Nastop za naš dogodek'), f=['when', 'where', 'people', 'name'], say=('We would like to invite you to our event. We are interested in: ', 'Radi bi te povabili na naš dogodek. Zanima nas: '), o=[
  ('performances', ('Mask performance', 'Performans z maskami'), ('Spirits from the forest, wandering through your town.', 'Duhovi iz gozda, ki tavajo po vašem mestu.')),
  ('music', ('Solo concert', 'Solo koncert'), ('Songs from a life of travelling, on guitar, flutes and drums.', 'Pesmi iz življenja na poti, s kitaro, flavtami in bobni.')),
  ('music', ('Concert with a band', 'Koncert z zasedbo'), ('Burja Latina or Polen Latino.', 'Burja Latina ali Polen Latino.'))]),
 dict(id='for-groups', h=('A workshop for our group', 'Delavnica za našo skupino'), f=['when', 'where', 'people', 'age', 'name'], say=('We would like to book this for our group: ', 'Za našo skupino bi radi naročili: '), o=[
  ('workshops', ('Clay workshop', 'Delavnica z glino'), ('For creativity, with technical knowledge if you want it.', 'Za ustvarjalnost, po želji tudi s tehničnim znanjem.')),
  ('workshops', ('Mask workshop', 'Delavnica mask'), ('From the carnivals of Argentina, Chile and Slovenia.', 'S karnevalov Argentine, Čila in Slovenije.')),
  ('talks', ('Cultural sensitivity training', 'Usposabljanje za kulturno občutljivost'), ('For teams and organisations.', 'Za ekipe in organizacije.'))]),
 dict(id='for-thinking', h=('Someone to think with', 'Sogovornik za razmislek'), f=['topic', 'tongue', 'name'], say=('I am interested in: ', 'Zanima me: '), o=[
  ('talks', ('Coaching and advice', 'Coaching in svetovanje'), ('On decisions, organisation and meaning.', 'O odločitvah, organizaciji in smislu.')),
  ('talks', ('Personal assistance for creators', 'Osebna pomoč ustvarjalcem'), ('For people with too much to do.', 'Za ljudi, ki imajo preveč dela.')),
  ('talks', ('Traditional handmade objects', 'Tradicionalni ročno izdelani predmeti'), ('I research and find them across European cultures.', 'Raziskujem in iščem jih po evropskih kulturah.'))]),
]

# ---------- pictures: name -> (caption, how to centre the crop) ----------
CAP = {
 'cajal1': 'Cajal 1', 'cajal2': 'Cajal 2', 'cajal3': 'Cajal 3', 'seer': ('The seer', 'Videc'), 'mindbiz': ('Mind your business', 'Brigaj se zase'),
 'establo': ('Three by the barn', 'Trije pred hlevom'),
 'drum10': ('Frame drum', 'Okvirni boben'), 'drum9': ('Frame drum', 'Okvirni boben'), 'drum6': 'Djembe', 'flute7': ('Long flute', 'Dolga flavta'), 'suitcase': ('On stage with all the instruments', 'Na odru z vsemi inštrumenti'),
 'fluteback': ('Flute on stage', 'Flavta na odru'), 'flutehat': ('Flute in a courtyard', 'Flavta na dvorišču'),
 'forest': ('The forest spirit', 'Gozdni duh'), 'bluemask': ('The blue mask', 'Modra maska'), 'bluecloth': ('Blue cloth on Prešeren Square', 'Modro blago na Prešernovem trgu'),
 'deerflute': ('The deer with hands for antlers', 'Jelen z rokami namesto rogov'), 'deer': ('The deer with a flute', 'Jelen s flavto'), 'innocent': ('Painted face and flute', 'Poslikan obraz in flavta'), 'vilinsko': ('Singing in a circle', 'Petje v krogu'),
 'stall': ('At my stall, beside a clay tablet that says “Igra v glini”, play in clay', 'Na stojnici, ob glineni plošči z napisom »Igra v glini«'),
 'paint14': ('Watercolours on the table', 'Akvareli na mizi'), 'preseren': ('On Prešeren Square, Ljubljana', 'Na Prešernovem trgu v Ljubljani'),
 'bled': ('By Lake Bled', 'Ob Blejskem jezeru'), 'sepia': ('In the forest', 'V gozdu'), 'selfport': ('With three self-portraits', 'S tremi avtoportreti'), 'scarf': ('With a drum, in winter', 'Z bobnom pozimi'),
}
MICRO = ('Painting from the microbiology series', 'Slika iz mikrobiološke serije')
POS = {'drum9': '46% 50%', 'suitcase': '47% 70%', 'drum10': '50% 60%', 'drum6': '40% 40%', 'flute7': '50% 45%', 'forest': '55% 50%', 'bluecloth': '48% 60%', 'deer': '62% 40%', 'innocent': '55% 50%', 'vilinsko': '80% 80%',
       'bled': '22% 50%', 'sepia': '48% 40%', 'scarf': '50% 50%', 'selfport': '50% 50%', 'flutehat': '50% 12%', 'cajal1': '55% 80%', 'cajal3': '50% 62%', 'cajal2': '55% 45%', 'neuron-red': '55% 55%', 'neuron-violet': '58% 50%'}

# ---------- the branches ----------
B = [
 dict(id='paintings', mood='paper', art='seer', look='for-home', name=('Paintings and drawings', 'Slike in risbe'), short=('Paintings', 'Slike'),
  line=('Batik, watercolour, acrylic and ink.', 'Batik, akvarel, akril in tuš.'),
  body=('I paint nerve cells and other life under the microscope. Three works are called Cajal, after Santiago Ramón y Cajal, the Spanish scientist who drew neurons by hand.',
        'Slikam živčne celice in drugo življenje pod mikroskopom. Tri dela se imenujejo Cajal, po Santiagu Ramónu y Cajalu, španskem znanstveniku, ki je nevrone risal na roko.'),
  offer=[('Original paintings and drawings', 'Originalne slike in risbe'), ('Prints of details from the paintings', 'Odtisi detajlov s slik')], cta=('Ask about a painting', 'Povprašaj o sliki'),
  groups=[dict(h=('Animals in ink', 'Živali v tušu'), shape='sq melt', p=['mindbiz', 'seer', 'establo'], cap=1, tap=1),
          dict(h=('Under the microscope, warm colours', 'Pod mikroskopom, tople barve'), shape='sq', p=['neuron-red', 'micro7154', 'microc00', 'micro7155']),
          dict(h=('Under the microscope, cool colours', 'Pod mikroskopom, hladne barve'), shape='sq', p=['micro6591', 'micro2408', 'neuron-violet', 'micro6546', 'micro4e7', 'net-green']),
          dict(h=('Cajal, 2017', 'Cajal, 2017'), shape='sq', p=['cajal1', 'cajal2', 'cajal3'], cap=1)]),
 dict(id='ceramics', mood='clay', art='pig', look='for-home', name=('Ceramics and sculpture', 'Keramika in skulptura'), short=('Ceramics', 'Keramika'),
  line=('Useful pottery with words written into it.', 'Uporabna lončenina z zapisanimi besedami.'),
  body=('I make cups, bowls and plates for every day, and I write a thought on most of them. I also make sculptures from clay, metal wire and snow.',
        'Izdelujem skodelice, sklede in krožnike za vsak dan in na večino zapišem misel. Ustvarjam tudi skulpture iz gline, kovinske žice in snega.'),
  offer=[('Useful pottery, most of it with words', 'Uporabna lončenina, večinoma z besedami'), ('Ceramic sculptures', 'Keramične skulpture')], cta=('Ask about ceramics', 'Povprašaj o keramiki'),
  groups=[dict(h=('At the market', 'Na sejmu'), shape='wide', p=['stall'], cap=1)]),
 dict(id='performances', mood='blue', art='stag', look='for-events', name=('Mask performances', 'Performansi z maskami'), short=('Masks', 'Maske'),
  line=('Spirits from the forest, wandering through the town.', 'Duhovi iz gozda, ki tavajo po mestu.'),
  body=('My masks come from the carnivals of Argentina and Chile, with a little bit of Slovenia. You can meet them on squares, at festivals and on village roads.',
        'Moje maske prihajajo s karnevalov Argentine in Čila, malo pa tudi iz Slovenije. Srečaš jih na trgih, festivalih in vaških poteh.'),
  offer=[('Mask performances', 'Performansi z maskami'), ('Mask workshops', 'Delavnice mask')], cta=('Ask about a performance', 'Povprašaj o performansu'),
  groups=[dict(h=('In the streets', 'Na ulicah'), by='Luka Dakskobler', shape='tall', p=['bluecloth', 'bluemask', 'forest'], tap=1),
          dict(h=('The deer', 'Jelen'), by='Luka Dakskobler', shape='cut', p=['deerflute']),
          dict(h=('Vilinsko mesto, Maribor', 'Vilinsko mesto, Maribor'), by='Dejan Bulut', shape='tall', p=['innocent', 'deer', 'vilinsko'], mood='brown')]),
 dict(id='music', mood='brown', art='rider', look='for-events', name=('Music', 'Glasba'), short=('Music', 'Glasba'),
  line=('Guitar, djembe, percussion, flutes and voice.', 'Kitara, djembe, tolkala, flavte in glas.'),
  body=('On my own I play the songs I learned in a life of travelling. I also play in two bands, Burja Latina and Polen Latino, including traditional Colombian music.',
        'Sam igram pesmi, ki sem se jih naučil v življenju na poti. Igram tudi v dveh zasedbah, Burja Latina in Polen Latino, med drugim tradicionalno kolumbijsko glasbo.'),
  offer=[('Solo concerts', 'Solo koncerti'), ('Concerts with a band', 'Koncerti z zasedbo')], cta=('Ask about a concert', 'Povprašaj o koncertu'),
  groups=[dict(h=('Solo concert, December 2023', 'Solo koncert, december 2023'), by='Klara Šulek', shape='tall', p=['drum10', 'suitcase', 'flute7', 'drum9', 'drum6'], tap=1),
          dict(h=('On stage', 'Na odru'), shape='wide', p=['fluteback']),
          dict(h=('In a courtyard, July 2025', 'Na dvorišču, julij 2025'), shape='wide', p=['flutehat'])]),
 dict(id='workshops', mood='sand', art='hunter', look='for-groups', name=('Workshops', 'Delavnice'), short=('Workshops', 'Delavnice'),
  line=('Clay and masks.', 'Glina in maske.'),
  body=('In the clay workshop you develop your creativity, and I add technical knowledge if you want it. The mask workshop follows the carnivals of Argentina, Chile and a little bit of Slovenia.',
        'Na delavnici z glino razvijaš ustvarjalnost, po želji pa dodam tehnično znanje. Delavnica mask sledi karnevalom Argentine, Čila in malo tudi Slovenije.'),
  offer=[('Clay workshops', 'Delavnice z glino'), ('Mask workshops', 'Delavnice mask')], cta=('Ask about a workshop', 'Povprašaj o delavnici'),
  groups=[dict(h=('At the table', 'Za mizo'), shape='wide', p=['paint14'], cap=1)]),
 dict(id='talks', mood='sand', art='bones', look='for-thinking', name=('Talks and advice', 'Pogovori in svetovanje'), short=('Talks', 'Pogovori'),
  line=('History, mythology, art, education and common sense.', 'Zgodovina, mitologija, umetnost, izobraževanje in zdrava pamet.'),
  body=('I talk with audiences, and I advise organisations, collectives and individuals. I help creators who have too much to do. I also preside over the cultural association Društvo White Knights.',
        'Pogovarjam se z občinstvom ter svetujem organizacijam, kolektivom in posameznikom. Pomagam ustvarjalcem, ki imajo preveč dela. Predsedujem tudi kulturnemu društvu White Knights.'),
  offer=[('Coaching and advice', 'Coaching in svetovanje'), ('Personal assistance for creators', 'Osebna pomoč ustvarjalcem'), ('Cultural sensitivity training', 'Usposabljanje za kulturno občutljivost'), ('Research and sourcing of traditional handmade objects', 'Raziskovanje in iskanje tradicionalnih ročno izdelanih predmetov')],
  cta=('Start a conversation', 'Začni pogovor'),
  note=('Interview in a magazine: “Epsko življenje” (An epic life), by Ajda Borak, September 2022, in Slovenian.', 'Intervju v reviji: »Epsko življenje«, Ajda Borak, september 2022.'),
  groups=[dict(h=('In the city', 'V mestu'), shape='wide', p=['preseren'], cap=1)]),
 dict(id='texts', mood='paper', art=None, look='for-thinking', name=('Texts', 'Besedila'), short=('Texts', 'Besedila'),
  line=('Poetry, essays and two practical texts.', 'Poezija, eseji in dve praktični besedili.'),
  body=('I write poetry and essays. I also wrote a methodology for artistic workshops and a booklet on the integration of migrants in Ljubljana.',
        'Pišem poezijo in eseje. Napisal sem tudi metodologijo umetniških delavnic in knjižico o vključevanju migrantov v Ljubljani.'),
  offer=[], cta=('Ask for a text', 'Povprašaj po besedilu'), what=('Your texts', 'Tvoja besedila'), poem=('Poster poem for a mask performance, in Spanish', 'Pesem na plakatu za performans z maskami, v španščini'), groups=[]),
 dict(id='about', mood='sepia', art='suns', look='for-thinking', name=('About me', 'O meni'), short=('About', 'O meni'),
  line=('From the outskirts of Buenos Aires to Ljubljana.', 'Z obrobja Buenos Airesa v Ljubljano.'),
  body=('At 18 I left Buenos Aires for good and travelled through Argentina and Chile for 11 years. France, Italy and Croatia followed. On that road I lived in a monastery and with a Zen master, repaired violins, looked for fossils and made wine. One February day I came to Ljubljana by chance, and I have lived here for 16 years.',
        'Pri 18 letih sem za vedno zapustil Buenos Aires in 11 let potoval po Argentini in Čilu. Sledile so Francija, Italija in Hrvaška. Na tej poti sem živel v samostanu in pri mojstru zena, popravljal violine, iskal fosile in delal vino. Nekega februarskega dne sem po naključju prišel v Ljubljano in tu živim že 16 let.'),
  offer=[], cta=('Say hello', 'Pozdravi me'), what=('A conversation with you', 'Pogovor s tabo'),
  groups=[dict(h=('Then', 'Nekoč'), shape='tall', p=['sepia', 'bled'], cap=1), dict(h=('Now', 'Danes'), shape='tall', p=['selfport', 'scarf'], cap=1)]),
]
WINDOWS = ['paintings', 'music', 'performances', 'ceramics']

# ---------- building blocks ----------
esc = lambda s: html.escape(s, quote=True)
_size = {}
def size(path):
    if path not in _size:
        with Image.open(os.path.join(ROOT, path)) as im: _size[path] = im.size
    return _size[path]
def src(n): return 'assets/art/innocent.jpg' if n == 'innocent' else f'assets/img/{n}.jpg'

class Page:
    def __init__(s, lang, branch=None):
        s.i = L.index(lang); s.lang = lang; s.b = branch
        s.path = ('sl/' if lang == 'sl' else '') + (branch['id'] + '/' if branch else '')
        s.up = '../' * s.path.count('/') or './'
    def t(s, v): return v if isinstance(v, str) else v[s.i]
    def u(s, k): return esc(T[k][s.i])
    def to(s, b=None, lang=None):
        lang = lang or s.lang
        return s.up + ('sl/' if lang == 'sl' else '') + (b['id'] + '/' if b else '')
    def img(s, path, alt='', cls='', extra='loading="lazy"'):
        w, h = size(path)
        return f'<img src="{s.up}{path}" width="{w}" height="{h}" alt="{esc(alt)}"{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} {extra}>'
    def art(s, n, cls='', extra='loading="lazy"', label=''):
        return f'<div class="ink {cls}" data-c="{esc(label or "Drawing: " + n)}">{s.img(f"assets/art/{n}.webp", "", "", extra)}</div>'
    def langs(s):
        return '<p class="langs" data-c="Language switch">' + ''.join(f'<a href="{s.to(s.b, l)}" lang="{l}" {"aria-current=true" if l == s.lang else ""}>{w}</a>' for l, w in zip(L, ('English', 'Slovensko'))) + '</p>'
    def menu(s, cls):
        return f'<nav class="{cls}" data-c="Menu">' + ''.join(f'<a href="{s.to(b)}" {"aria-current=page" if b is s.b else ""}>{esc(s.t(b["short"]))}</a>' for b in B) + '</nav>'
    def fig(s, n, g):
        c = s.t(CAP.get(n, MICRO)); pos = POS.get(n)
        style = f'style="object-position:{pos}"' if pos else ''
        return (f'<figure data-c="Picture: {esc(CAP[n] if isinstance(CAP.get(n), str) else CAP.get(n, MICRO)[0])} [{n}]"><button class="pic" data-pic="{n}" data-cap="{esc(c)}" data-full="{s.up}{src(n)}">{s.img("assets/img/deerflute-cut.webp" if g["shape"] == "cut" else src(n), c, "", f"loading=lazy {style}")}</button>'
                + (f'<figcaption>{esc(c)}</figcaption>' if g.get('cap') else '') + '</figure>')
    def group(s, g, cls=''):
        by = f'<p class="by">{s.u("photo")}: {esc(g["by"])}</p>' if g.get('by') else ''
        tap = f'<p class="by">{s.u("tap")}</p>' if g.get('tap') and not by else ''
        return (f'<section class="band group {("m-" + g["mood"]) if g.get("mood") else ""}" data-c="Photo group: {esc(g["h"][0])}"><h2>{esc(s.t(g["h"]))}</h2>{by}{tap}'
                f'<div class="set {g["shape"]} n{len(g["p"])}">{"".join(s.fig(n, g) for n in g["p"])}</div></section>')
    def writer(s, look, what):
        opts = json.dumps({x['id']: dict(say=x['say'][s.i], f=x['f'], o=[o[1][s.i] for o in x['o']]) for x in LOOK}, ensure_ascii=False)
        lab = json.dumps({k: v[s.i] for k, v in FIELDS.items()}, ensure_ascii=False)
        words = json.dumps({k: T[k][s.i] for k in ('hello', 'bye', 'copied', 'close', 'prev', 'next', 'ask')}, ensure_ascii=False)
        return f'''<section class="band writer" id="write" data-c="Message writer"><h2>{s.u("write")}</h2><p>{s.u("writeP")}</p>
<form id="form" data-look="{look}" data-what="{esc(what)}" data-c="Message form"></form>
<div class="letter" data-c="The finished message"><pre id="letter">{esc(T["hello"][s.i])}</pre></div>
<p class="btns"><a class="btn" id="send" href="mailto:{EMAIL}">{s.u("mail")}</a><button class="btn alt" id="copy">{s.u("copymsg")}</button></p>
<p data-c="Contact details"><strong>{EMAIL}</strong><br>{s.u("soon")}</p></section>
<script>window.GE={{email:"{EMAIL}",look:{opts},labels:{lab},words:{words}}}</script>'''
    def shell(s, body, title, desc, image, mood):
        url = BASE + s.path
        return f'''<!DOCTYPE html>
<html lang="{s.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="robots" content="noindex">
<meta name="description" content="{esc(desc)}">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:image" content="{BASE}{image}"><meta property="og:url" content="{url}"><meta property="og:type" content="website">
<link rel="icon" href="{s.up}assets/art/icon.png">
{"".join(f'<link rel="alternate" hreflang="{l}" href="{BASE}{"sl/" if l == "sl" else ""}{s.b["id"] + "/" if s.b else ""}">' for l in L)}
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@600&family=Grenze:wght@400;600&display=swap">
<link rel="stylesheet" href="{s.up}assets/site.css">
</head>
<body class="m-{mood}" data-page="{esc(s.b["short"][0] if s.b else "Home")}">
<a class="skip" href="#main">{s.u("skip")}</a>
{body}
<footer data-c="Footer"><p>© {NAME}<br>{s.u("draft")}</p></footer>
<script src="{s.up}assets/site.js"></script>
<script src="{s.up}assets/comment.js"></script>
</body>
</html>
'''
    # ---------- pages ----------
    def home(s):
        chapters = ''.join(f'<section class="step" data-c="Journey: {esc(c["place"][0])}">{s.art(c["art"], c["art"])}<p class="place">{esc(s.t(c["place"]))}</p><h2>{esc(s.t(c["h"]))}</h2><p>{esc(s.t(c["p"]))}</p></section>' for c in JOURNEY)
        wins = ''
        for w in WINDOWS:
            b = next(x for x in B if x['id'] == w)
            wins += f'<a href="{s.to(b)}" data-c="Window: {esc(b["short"][0])}">{s.img(f"assets/art/w-{w}.jpg", "")}<span>{esc(s.t(b["short"]))}</span></a>'
        picks = ''.join(f'<a href="#{x["id"]}" data-look="{x["id"]}">{esc(s.t(x["h"]))}</a>' for x in LOOK)
        panels = ''
        for x in LOOK:
            panels += f'<div class="panel" id="{x["id"]}" data-c="Offers: {esc(x["h"][0])}">' + ''.join(
                f'<div class="offer" data-c="Offer: {esc(h[0])}"><h3>{esc(s.t(h))}</h3><p>{esc(s.t(p))}</p><p class="btns"><button class="btn" data-ask="{x["id"]}" data-what="{esc(s.t(h))}">{s.u("ask")}</button><a class="more" href="{s.up}{"sl/" if s.lang == "sl" else ""}{b}/">{s.u("see")}</a></p></div>' for b, h, p in x['o']) + '</div>'
        body = f'''<main id="main">
<header class="hero" data-c="Opening">{s.langs()}{s.art("mindbiz", "sleep", 'fetchpriority="high"', "Opening drawing")}<h1 data-c="Name">{NAME}</h1><p class="tag" data-c="Introduction">{s.u("tag")}</p>{s.menu("words")}<p class="btns"><a class="btn" href="#write">{s.u("write")}</a></p></header>
<div class="journey" id="journey" data-c="Journey"><h2 class="sr">{s.u("journeyT")}</h2>{chapters}</div>
<div class="road" id="road" aria-hidden="true" data-c="Walking figure"><svg viewBox="0 0 1000 12" preserveAspectRatio="none"><path d="M0 6C40 3 70 8 120 6S210 4 260 6 350 9 410 6 500 4 560 6 660 8 720 6 820 3 870 6 960 8 1000 5"/></svg><ol>{"".join(f"<li>{esc(s.t(p))}</li>" for p in PLACES)}</ol>{s.img("assets/art/castle2.webp", "", "castle")}<span class="me"><span class="flip">{"".join(s.img("assets/art/walker.webp", "", c, "") for c in ("legA", "legB", "bod"))}</span></span></div>
<section class="band windows" data-c="Four windows">{wins}</section>
<section class="band looking" id="looking" data-c="What are you looking for"><h2>{s.u("looking")}</h2><nav class="picks" data-c="Four questions">{picks}</nav>{panels}</section>
{s.writer("for-home", "")}
</main>'''
        return s.shell(body, NAME, T['tag'][s.i], 'assets/art/og.jpg', 'sand')
    def branch(s):
        b = s.b; look = next(x for x in LOOK if x['id'] == b['look'])
        what = s.t(b['what']) if b.get('what') else next((s.t(h) for bb, h, p in look['o'] if bb == b['id']), s.t(b['name']))
        art = s.art(b['art'], 'top ' + b['art'], 'fetchpriority="high"', 'Drawing at the top') if b['art'] else ''
        poem = f'<section class="band poem" data-c="Poster poem">{s.img("assets/art/poem.webp", s.t(b["poem"]))}<p class="by">{esc(s.t(b["poem"]))}</p></section>' if b.get('poem') else ''
        offer = f'<section class="band offers" data-c="What I offer"><h2>{s.u("offer")}</h2><ul>{"".join(f"<li>{esc(s.t(o))}</li>" for o in b["offer"])}</ul></section>' if b['offer'] else ''
        note = f'<p class="band note" data-c="Interview">{esc(s.t(b["note"]))}</p>' if b.get('note') else ''
        body = f'''<header class="bar" data-c="Top of the page">{s.langs()}<a class="name" href="{s.to()}" data-c="Name">{NAME}</a>{s.menu("row")}</header>
<main id="main"><section class="band head" data-c="Title and introduction">{art}<h1>{esc(s.t(b["name"]))}</h1><p class="line">{esc(s.t(b["line"]))}</p><p>{esc(s.t(b["body"]))}</p><p class="btns"><a class="btn" href="#write">{esc(s.t(b["cta"]))}</a><button class="btn alt" data-share data-done="{s.u("copied")}">{s.u("copylink")}</button></p></section>
{"".join(s.group(g) for g in b["groups"])}{poem}{note}{offer}
{s.writer(b["look"], what)}
<nav class="band others" data-c="Other branches"><h2>{s.u("others")}</h2><div>{"".join(f'<a href="{s.to(x)}">{esc(s.t(x["short"]))}</a>' for x in B if x is not b)}</div></nav></main>'''
        first = b['groups'][0]['p'][0] if b['groups'] else None
        return s.shell(body, f'{s.t(b["name"])} | {NAME}', s.t(b['line']) + ' ' + s.t(b['body']), src(first) if first else 'assets/img/reconc.jpg', b['mood'])

if __name__ == '__main__':
    n = 0
    for lang in L:
        for b in [None] + B:
            p = Page(lang, b); d = os.path.join(ROOT, p.path); os.makedirs(d, exist_ok=True)
            open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(p.branch() if b else p.home()); n += 1
    print(n, 'pages')
