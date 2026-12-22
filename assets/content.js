/* Shared content for all three concepts: every text in English (en) and Slovenian (sl). */
window.SITE = {
  email: 'gui.escalante.art@gmail.com',
  name: 'Guillermo Escalante',
  tagline: {
    en: 'Painter, potter, musician and mask performer from Argentina, living in Ljubljana for 16 years.',
    sl: 'Slikar, keramik, glasbenik in performer z maskami iz Argentine, že 16 let v Ljubljani.'
  },
  langs: { en: 'Spanish, French, English and Slovenian', sl: 'španščina, francoščina, angleščina in slovenščina' },
  ui: {
    all: { en: 'All branches', sl: 'Vse veje' },
    home: { en: 'Home', sl: 'Domov' },
    offer: { en: 'What you can get', sl: 'Kaj ponujam' },
    ask: { en: 'Ask about this work', sl: 'Povprašaj o tem delu' },
    write: { en: 'Write to Guillermo', sl: 'Piši Guillermu' },
    contact: { en: 'Contact', sl: 'Kontakt' },
    close: { en: 'Close', sl: 'Zapri' },
    prev: { en: 'Previous', sl: 'Prejšnja' },
    next: { en: 'Next', sl: 'Naslednja' },
    copy: { en: 'Copy the link to this page', sl: 'Kopiraj povezavo do te strani' },
    copied: { en: 'Link copied', sl: 'Povezava kopirana' },
    later: { en: 'Copying works once the site is online. This page ends in ', sl: 'Kopiranje bo delovalo, ko bo stran na spletu. Ta stran se konča z ' },
    copyMail: { en: 'Copy email address', sl: 'Kopiraj e-naslov' },
    mailCopied: { en: 'Address copied', sl: 'Naslov kopiran' },
    wa: { en: 'WhatsApp: number to be added', sl: 'WhatsApp: številka še sledi' },
    ig: { en: 'Instagram and Facebook: links to be added', sl: 'Instagram in Facebook: povezavi še sledita' },
    photo: { en: 'Photo', sl: 'Foto' },
    skip: { en: 'Skip to content', sl: 'Preskoči na vsebino' },
    concept: { en: 'Design concept. Texts are drafts for Guillermo to check.', sl: 'Oblikovalski koncept. Besedila so osnutki, ki jih bo Guillermo še pregledal.' }
  },
  branches: [
    {
      id: 'paintings', letter: 'a', main: 1,
      name: { en: 'Paintings and drawings', sl: 'Slike in risbe' }, short: { en: 'Paintings', sl: 'Slike' },
      line: { en: 'Batik, watercolour, acrylic and drawing.', sl: 'Batik, akvarel, akril in risba.' },
      body: { en: 'Many of these works look at nerve cells and other life under the microscope. Three are titled Cajal, after Santiago Ramón y Cajal, the Spanish scientist who drew neurons by hand.',
              sl: 'Veliko teh del upodablja živčne celice in drugo življenje pod mikroskopom. Tri nosijo naslov Cajal, po Santiagu Ramónu y Cajalu, španskem znanstveniku, ki je nevrone risal na roko.' },
      offer: [ { en: 'Original paintings and drawings', sl: 'Originalne slike in risbe' }, { en: 'Prints of details from the paintings', sl: 'Odtisi detajlov s slik' } ],
      cta: { en: 'Ask about a painting', sl: 'Povprašaj o sliki' },
      imgs: ['cajal3', 'net-green', 'neuron-red', 'micro7155', 'cajal2', 'neuron-violet', 'micro6546', 'cajal1', 'micro4e7', 'micro6591', 'micro2408', 'seer', 'micro7154', 'mindbiz', 'microc00', 'micro2406', 'establo']
    },
    {
      id: 'ceramics', letter: 'b', main: 1,
      name: { en: 'Ceramics and sculpture', sl: 'Keramika in skulptura' }, short: { en: 'Ceramics', sl: 'Keramika' },
      line: { en: 'Useful pottery with words written into it.', sl: 'Uporabna lončenina z zapisanimi besedami.' },
      body: { en: 'I make cups, bowls and plates for everyday use, often with a thought written on them. I also make sculptures in clay, metal wire and snow.',
              sl: 'Izdelujem skodelice, sklede in krožnike za vsak dan, pogosto z zapisano mislijo. Ustvarjam tudi skulpture iz gline, kovinske žice in snega.' },
      offer: [ { en: 'Useful pottery, usually with words on it', sl: 'Uporabna lončenina, običajno z zapisanimi besedami' }, { en: 'Ceramic sculptures', sl: 'Keramične skulpture' } ],
      cta: { en: 'Ask about ceramics', sl: 'Povprašaj o keramiki' },
      imgs: ['stall']
    },
    {
      id: 'performances', letter: 'c', main: 1,
      name: { en: 'Mask performances', sl: 'Performansi z maskami' }, short: { en: 'Masks', sl: 'Maske' },
      line: { en: 'Spirits from the forest, wandering through the town.', sl: 'Duhovi iz gozda, ki tavajo po mestu.' },
      body: { en: 'My masks come from the carnival traditions of Argentina and Chile, with a little bit of Slovenia. They turn up on squares, at festivals and on village roads.',
              sl: 'Moje maske izhajajo iz karnevalskih tradicij Argentine in Čila, malo pa tudi iz slovenske. Pojavijo se na trgih, festivalih in vaških poteh.' },
      offer: [ { en: 'Mask performances', sl: 'Performansi z maskami' }, { en: 'Mask workshops', sl: 'Delavnice mask' } ],
      cta: { en: 'Ask about a performance', sl: 'Povprašaj o performansu' },
      imgs: ['deerflute', 'forest', 'bluemask', 'bluecloth', 'deer', 'nightdeer', 'carnival', 'vilinsko']
    },
    {
      id: 'music', letter: 'd', main: 1,
      name: { en: 'Music', sl: 'Glasba' }, short: { en: 'Music', sl: 'Glasba' },
      line: { en: 'Guitar, djembe, percussion, flutes and voice.', sl: 'Kitara, djembe, tolkala, flavte in glas.' },
      body: { en: 'On my own I play the songs I learned and collected through a life of travelling. With Burja Latina and Polen Latino I play in a band, including traditional Colombian music.',
              sl: 'Sam igram pesmi, ki sem se jih naučil in jih zbral v življenju na poti. Z zasedbama Burja Latina in Polen Latino igram v skupini, tudi tradicionalno kolumbijsko glasbo.' },
      offer: [ { en: 'Solo concerts', sl: 'Solo koncerti' }, { en: 'Concerts with a band', sl: 'Koncerti z zasedbo' } ],
      cta: { en: 'Ask about a concert', sl: 'Povprašaj o koncertu' },
      imgs: ['suitcase', 'drum10', 'flutehat', 'flute7', 'fluteback', 'drum6', 'drum9']
    },
    {
      id: 'workshops', letter: 'e',
      name: { en: 'Workshops', sl: 'Delavnice' }, short: { en: 'Workshops', sl: 'Delavnice' },
      line: { en: 'Clay and masks, for creativity first.', sl: 'Glina in maske, najprej za ustvarjalnost.' },
      body: { en: 'Clay workshops are about developing creativity, with technical knowledge if you want it. Mask workshops follow the carnival traditions of Argentina, Chile and a little bit of Slovenia.',
              sl: 'Delavnice z glino razvijajo ustvarjalnost, po želji pa dodam tudi tehnično znanje. Delavnice mask sledijo karnevalskim tradicijam Argentine, Čila in malo tudi Slovenije.' },
      offer: [ { en: 'Clay workshops', sl: 'Delavnice z glino' }, { en: 'Mask workshops', sl: 'Delavnice mask' } ],
      cta: { en: 'Ask about a workshop', sl: 'Povprašaj o delavnici' },
      imgs: ['paint14', 'stall', 'sewing']
    },
    {
      id: 'talks', letter: 'f',
      name: { en: 'Talks and advice', sl: 'Pogovori in svetovanje' }, short: { en: 'Talks', sl: 'Pogovori' },
      line: { en: 'History, mythology, art, education and common sense.', sl: 'Zgodovina, mitologija, umetnost, izobraževanje in zdrava pamet.' },
      body: { en: 'I talk with audiences, and I advise organisations, collectives and individuals on decisions, organisation and meaning. I also assist creators who have no time to do everything they do, and I preside over the cultural association Društvo White Knights.',
              sl: 'Pogovarjam se z občinstvom ter svetujem organizacijam, kolektivom in posameznikom pri odločitvah, organizaciji in smislu. Pomagam tudi ustvarjalcem, ki nimajo časa za vse, kar počnejo, in predsedujem kulturnemu društvu White Knights.' },
      offer: [ { en: 'Coaching and advice', sl: 'Coaching in svetovanje' }, { en: 'Personal assistance for creators', sl: 'Osebna pomoč ustvarjalcem' }, { en: 'Cultural sensitivity training', sl: 'Usposabljanje za kulturno občutljivost' }, { en: 'Research and sourcing of traditional handmade objects from European cultures', sl: 'Raziskovanje in iskanje tradicionalnih ročno izdelanih predmetov evropskih kultur' } ],
      cta: { en: 'Start a conversation', sl: 'Začni pogovor' },
      note: { en: 'Read about him: “Epsko življenje” (An epic life), magazine interview by Ajda Borak, September 2022, in Slovenian.', sl: 'Več o njem: »Epsko življenje«, intervju Ajde Borak v reviji, september 2022.' },
      imgs: ['preseren', 'scarf']
    },
    {
      id: 'texts', letter: 'g',
      name: { en: 'Texts', sl: 'Besedila' }, short: { en: 'Texts', sl: 'Besedila' },
      line: { en: 'Poetry, essays and two practical texts.', sl: 'Poezija, eseji in dve praktični besedili.' },
      body: { en: 'I write poetry and essays. I also wrote a methodology for artistic workshops and a booklet on the integration of migrants in Ljubljana.',
              sl: 'Pišem poezijo in eseje. Napisal sem tudi metodologijo umetniških delavnic in knjižico o vključevanju migrantov v Ljubljani.' },
      offer: [], cta: { en: 'Ask for a text', sl: 'Povprašaj po besedilu' },
      imgs: ['reconc', 'mano', 'paint4183']
    },
    {
      id: 'bio', letter: 'h',
      name: { en: 'About me', sl: 'O meni' }, short: { en: 'About', sl: 'O meni' },
      line: { en: 'From the outskirts of Buenos Aires to Ljubljana.', sl: 'Z obrobja Buenos Airesa v Ljubljano.' },
      body: { en: 'I grew up on the poor outskirts of Buenos Aires, with Native American and European ancestry. At 18 I left home for good and spent 11 years travelling through Argentina and Chile, reinventing myself. France, Italy and Croatia followed, and then one February day, by chance, Ljubljana. I have been here for 16 years.',
              sl: 'Odraščal sem na revnem obrobju Buenos Airesa, s staroselskimi in evropskimi koreninami. Pri 18 letih sem za vedno odšel od doma in 11 let potoval po Argentini in Čilu ter se vedno znova izumljal. Sledile so Francija, Italija in Hrvaška, nato pa nekega februarskega dne po naključju Ljubljana. Tu sem že 16 let.' },
      offer: [], cta: { en: 'Say hello', sl: 'Pozdravi me' },
      imgs: ['selfport', 'scarf', 'sewing', 'leaf', 'paint4', 'bled', 'paint570']
    }
  ],
  cap: {
    cajal1: { en: 'Cajal 1, 2017', sl: 'Cajal 1, 2017' }, cajal2: { en: 'Cajal 2, 2017', sl: 'Cajal 2, 2017' }, cajal3: { en: 'Cajal 3, 2017', sl: 'Cajal 3, 2017' },
    'net-green': 'm', 'neuron-red': 'm', 'neuron-violet': 'm', micro7155: 'm', micro7154: 'm', micro2406: 'm', micro2408: 'm', microc00: 'm', micro4e7: 'm', micro6591: 'm', micro6546: 'm',
    seer: { en: 'The seer', sl: 'Videc' }, mindbiz: { en: 'Mind your business', sl: 'Brigaj se zase' }, establo: { en: 'Tres ante el establo (Three by the barn)', sl: 'Tres ante el establo (Trije pred hlevom)' },
    sun: { en: 'Cajal 3 held up to the sun', sl: 'Cajal 3 proti soncu' },
    stall: { en: 'At a pottery stall, beside a clay tablet that says “Igra v glini”, play in clay', sl: 'Na stojnici z lončenino, ob glineni plošči z napisom »Igra v glini«' },
    deerflute: { en: 'The deer with hands for antlers', sl: 'Jelen z rokami namesto rogov' }, forest: { en: 'A forest spirit in the street', sl: 'Gozdni duh na ulici' }, bluemask: { en: 'The blue mask', sl: 'Modra maska' }, bluecloth: { en: 'Blue cloth on Prešeren Square, Ljubljana', sl: 'Modro blago na Prešernovem trgu v Ljubljani' },
    deer: { en: 'Vilinsko mesto, Narodni dom Maribor', sl: 'Vilinsko mesto, Narodni dom Maribor' }, vilinsko: { en: 'Vilinsko mesto 2015, Narodni dom Maribor', sl: 'Vilinsko mesto 2015, Narodni dom Maribor' }, nightdeer: { en: 'Night deer', sl: 'Nočni jelen' }, carnival: { en: 'With a carnival group', sl: 'S karnevalsko skupino' },
    prints: { en: 'Prints of paintings', sl: 'Odtisi slik' }, suitcase: { en: 'Crafts festival, December 2023', sl: 'Festival rokodelcev, december 2023' }, drum10: { en: 'Frame drum', sl: 'Okvirni boben' }, drum6: { en: 'Djembe', sl: 'Djembe' }, drum9: { en: 'Frame drum', sl: 'Okvirni boben' }, flute7: { en: 'Long flute', sl: 'Dolga flavta' }, flutehat: { en: 'Flute at a ceramics event, July 2025', sl: 'Flavta na dogodku o keramiki, julij 2025' }, fluteback: { en: 'Flute on stage', sl: 'Flavta na odru' },
    paint14: { en: 'Watercolours on the table', sl: 'Akvareli na mizi' }, sewing: { en: 'Sewing a painted cloth', sl: 'Šivanje poslikanega blaga' }, paint4: { en: 'Painting by the window', sl: 'Slikanje ob oknu' },
    preseren: { en: 'On Prešeren Square, Ljubljana', sl: 'Na Prešernovem trgu v Ljubljani' }, scarf: { en: 'With a drum, in winter', sl: 'Z bobnom pozimi' },
    reconc: { en: 'Poster poem for a mask performance, in Spanish', sl: 'Pesem na plakatu za performans z maskami, v španščini' }, mano: { en: 'Drawing', sl: 'Risanje' }, paint4183: { en: 'Ink drawings on the kitchen table', sl: 'Risbe s tušem na kuhinjski mizi' },
    selfport: { en: 'With three self-portraits', sl: 'S tremi avtoportreti' }, leaf: { en: 'With a leaf in the forest', sl: 'Z listom v gozdu' }, bled: { en: 'By Lake Bled', sl: 'Ob Blejskem jezeru' }, paint570: { en: 'Showing drawings in the street', sl: 'Razstava risb na ulici' }, livepaint: { en: 'Painting live', sl: 'Slikanje v živo' }
  },
  micro: { en: 'From the microbiology series', sl: 'Iz mikrobiološke serije' },
  credit: { deerflute: 'Luka Dakskobler', forest: 'Luka Dakskobler', bluemask: 'Luka Dakskobler', bluecloth: 'Luka Dakskobler', 'deerflute-cut': 'Luka Dakskobler', deer: 'Dejan Bulut', vilinsko: 'Dejan Bulut', nightdeer: 'Magic Marmelade', suitcase: 'Klara Šulek', prints: 'Klara Šulek', drum10: 'Klara Šulek', drum9: 'Klara Šulek', drum6: 'Klara Šulek', flute7: 'Klara Šulek', mano: 'Bojan Stepančič' },
  dim: {"cajal1":[1300,750],"cajal2":[996,1300],"cajal3":[2383,3900],"neuron-red":[1300,1293],"neuron-violet":[2000,1381],"net-green":[2000,1246],"micro7155":[1300,878],"micro7154":[1300,897],"micro2406":[1300,975],"micro2408":[1300,985],"microc00":[724,1024],"micro4e7":[1300,855],"micro6591":[975,1300],"micro6546":[922,1300],"sun":[1300,867],"mindbiz":[1300,1174],"seer":[1300,942],"establo":[1300,1186],"mano":[900,606],"livepaint":[960,636],"paint570":[1300,975],"paint4183":[947,1300],"paint14":[976,1300],"paint4":[1300,976],"drum10":[868,1300],"drum6":[868,1300],"drum9":[1300,868],"flute7":[868,1300],"suitcase":[2200,1469],"flutehat":[1000,1202],"fluteback":[960,720],"deer":[960,640],"deerflute":[1800,1201],"forest":[874,580],"bluemask":[434,638],"bluecloth":[870,580],"nightdeer":[1200,798],"carnival":[992,744],"vilinsko":[416,625],"castle":[960,540],"reconc":[919,1300],"selfport":[1040,1300],"scarf":[1800,1200],"preseren":[1600,1067],"sewing":[1800,1200],"leaf":[1300,975],"bled":[1300,975],"stall":[800,533],"pig":[571,900],"rider":[476,721],"stag":[448,900],"suns":[353,152],"bones":[380,604],"basket":[329,496],"hunter":[376,459],"castle1":[121,132],"castle2":[326,95],"barn":[1400,1150],"deerflute-cut":[891,1058],"bluecloth-cut":[374,426],"bluemask-cut":[177,492],"walker":[160,240],"prints":[894,515]}
};

/* Small helpers used by all three concepts. */
{
  const S = window.SITE;
  let lang = 'en';
  try { lang = localStorage.getItem('ge-lang') || (/^sl/i.test(navigator.language) ? 'sl' : 'en'); } catch (e) {}
  S.lang = () => lang;
  S.setLang = l => { lang = l; try { localStorage.setItem('ge-lang', l); } catch (e) {} document.documentElement.lang = l; };
  document.documentElement.lang = lang;
  const t = S.t = o => o == null ? '' : typeof o === 'string' ? o : o[lang];
  S.u = k => t(S.ui[k]);
  S.by = id => S.branches.find(b => b.id === id);
  S.capt = n => S.cap[n] === 'm' ? t(S.micro) : t(S.cap[n]);
  S.file = n => 'assets/img/' + n + (/-cut$/.test(n) ? '.webp' : /^(pig|rider|stag|suns|bones|basket|hunter|castle2|barn|walker)$/.test(n) ? '.png' : '.jpg');
  S.img = (n, alt, extra = '') => { const d = S.dim[n] || [4, 3]; return `<img src="${S.file(n)}" width="${d[0]}" height="${d[1]}" alt="${(alt == null ? S.capt(n) : alt).replace(/"/g, '&quot;')}" ${extra}>`; };
  S.fig = (n, extra = 'loading="lazy"') => `<figure><button class="zoom" data-zoom="${n}">${S.img(n, null, extra)}</button><figcaption>${S.capt(n)}${S.credit[n] ? ` <small>${S.u('photo')}: ${S.credit[n]}</small>` : ''}</figcaption></figure>`;
  S.mail = (subject, body) => `mailto:${S.email}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`;
  S.langs2 = () => `<div class="lang" role="group" aria-label="Language / Jezik">${['en', 'sl'].map(l => `<button data-lang="${l}" lang="${l}" aria-label="${l === 'en' ? 'English' : 'Slovensko'}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('')}</div>`;
  S.contact = subject => `<p class="mailrow"><a class="btn" href="${S.mail(subject)}">${S.u('write')}</a><button class="btn alt" data-copymail>${S.u('copyMail')}</button></p><p class="addr">${S.email}</p><p class="soon">${S.u('wa')}<br>${S.u('ig')}</p>`;
  S.share = id => `<p class="share"><button class="btn alt" data-share="${id}">${S.u('copy')}</button> <span role="status"></span></p>`;

  const say = (b, s) => { const o = b.textContent; b.textContent = s; setTimeout(() => b.textContent = o, 1800); };
  const put = (txt, ok, no) => { try { navigator.clipboard.writeText(txt).then(ok, no); } catch (e) { no(); } };

  /* Full-size picture viewer */
  let set = [], at = 0;
  const box = document.createElement('dialog'); box.className = 'viewer';
  const show = () => {
    const n = set[at], buy = S.by('paintings').imgs.includes(n);
    box.innerHTML = `<div class="vtop"><button class="btn alt" data-v="x">${S.u('close')}</button>${set.length > 1 ? `<button class="btn alt" data-v="-1">${S.u('prev')}</button><button class="btn alt" data-v="1">${S.u('next')}</button>` : ''}</div>${S.img(n)}<div class="vcap"><span>${S.capt(n)}${S.credit[n] ? `. ${S.u('photo')}: ${S.credit[n]}` : ''}</span>${buy ? `<a class="btn" href="${S.mail(S.capt(n) + ' [' + n + ']')}">${S.u('ask')}</a>` : ''}</div>`;
  };
  const step = d => { at = (at + d + set.length) % set.length; show(); };
  box.addEventListener('click', e => { const v = e.target.closest('[data-v]'); if (v) v.dataset.v === 'x' ? box.close() : step(+v.dataset.v); else if (e.target === box) box.close(); });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (z) { set = [...new Set([...document.querySelectorAll('[data-zoom]')].filter(x => x.offsetParent).map(x => x.dataset.zoom))]; at = set.indexOf(z.dataset.zoom); if (!box.isConnected) document.body.append(box); show(); box.showModal(); return; }
    const l = e.target.closest('[data-lang]');
    if (l) { S.setLang(l.dataset.lang); window.dispatchEvent(new Event('relang')); return; }
    const m = e.target.closest('[data-copymail]');
    if (m) { put(S.email, () => say(m, S.u('mailCopied')), () => {}); return; }
    const s = e.target.closest('[data-share]');
    if (s) {
      const out = s.parentNode.querySelector('[role=status]'), tail = '#' + s.dataset.share;
      let url = location.href.split('#')[0] + tail;
      if (self !== top) {
        // inside the concept switcher: link to this branch of this concept
        try { url = top.location.href.split('#')[0] + '#' + location.pathname.split('/').pop().replace('.html', '') + '-' + s.dataset.share; } catch (err) { out.textContent = S.u('later') + tail; return; }
      }
      put(url, () => out.textContent = S.u('copied'), () => out.textContent = url);
    }
  });
}
