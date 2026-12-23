/* Walking figure, offers, message writer, picture viewer, copy buttons. */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], G = window.GE;

  /* the figure walks as you scroll, and turns round when you scroll back */
  const road = $('#road');
  if (road) {
    const steps = $$('.step'), me = $('.me', road), list = $('ol', road), names = $$('li', road), at = [0, 1.5, 4, 6, 6];
    names.forEach((n, i) => n.style.left = i / 6 * 100 + '%');
    let tops = [], end = 0, last = scrollY, still;
    const measure = () => { tops = steps.map(s => s.getBoundingClientRect().top + scrollY - innerHeight * .35); const j = $('#journey').getBoundingClientRect(); end = j.bottom + scrollY - innerHeight * .75; tops.push(end); };
    const walk = () => {
      const y = scrollY; let k = 0;
      for (let i = 0; i < 4; i++) if (y >= tops[i]) k = at[i] + (at[i + 1] - at[i]) * Math.min(1, (y - tops[i]) / (tops[i + 1] - tops[i]));
      me.style.transform = `translateX(${list.offsetLeft + list.clientWidth * k / 6}px)`;
      const n = Math.min(6, Math.floor(k + .4)); names.forEach((l, i) => l.classList.toggle('on', i === n));
      road.classList.toggle('off', y < tops[0] - innerHeight * .25 || y > end);
      if (Math.abs(y - last) > 1) { road.classList.toggle('back', y < last); road.classList.add('go'); clearTimeout(still); still = setTimeout(() => road.classList.remove('go'), 220); }
      last = y;
    };
    addEventListener('scroll', walk, { passive: true });
    const ro = new ResizeObserver(() => { measure(); walk(); }); ro.observe(document.body);
  }

  /* message writer */
  const form = $('#form'), letter = $('#letter'), v = {};
  let look = form.dataset.look, what = form.dataset.what;
  const compose = () => {
    const x = G.look[look], val = k => (v[k] || '').trim();
    const more = x.f.filter(k => k !== 'name' && val(k)).map(k => `${G.labels[k]}: ${val(k)}`);
    return `${G.words.hello}\n\n${x.say}${what}.${more.length ? '\n\n' + more.join('\n') : ''}\n\n${G.words.bye}${val('name') ? ',\n' + val('name') : ''}`;
  };
  const put = () => { letter.textContent = compose(); $('#send').href = `mailto:${G.email}?subject=${encodeURIComponent(what)}&body=${encodeURIComponent(compose())}`; };
  const fields = () => {
    const x = G.look[look], o = [...x.o]; if (!what) what = o[0]; if (!o.includes(what)) o.unshift(what);
    form.replaceChildren(...['what', ...x.f].map(k => {
      const l = document.createElement('label'); l.append(G.labels[k]); l.htmlFor = 'f-' + k;
      const f = document.createElement(k === 'what' ? 'select' : 'input'); f.id = 'f-' + k;
      if (k === 'what') { f.append(...o.map(t => new Option(t, t, false, t === what))); } else { f.value = v[k] || ''; f.autocomplete = k === 'name' ? 'name' : 'off'; }
      f.addEventListener('input', () => { if (k === 'what') what = f.value; else v[k] = f.value; put(); });
      l.append(f); return l;
    })); put();
  };
  form.addEventListener('submit', e => e.preventDefault());
  const ask = (l, w) => { look = l; what = w; fields(); $('#write').scrollIntoView(); };
  fields();
  const say = (b, s) => { const o = b.textContent; b.textContent = s; setTimeout(() => b.textContent = o, 1600); };
  const copy = (t, b, s) => navigator.clipboard?.writeText(t).then(() => say(b, s), () => prompt('', t));
  $('#copy').addEventListener('click', e => copy(compose(), e.target, G.words.copied));

  /* what are you looking for */
  const picks = $$('.picks a');
  const choose = (id, move) => { picks.forEach(a => a.dataset.look === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); $$('.panel').forEach(p => p.hidden = p.id !== id); if (look !== id) { look = id; what = ''; fields(); } if (move) $('#looking').scrollIntoView(); };
  if (picks.length) {
    const h = location.hash.slice(1); choose(G.look[h] ? h : 'for-home', !!G.look[h]);
    picks.forEach(a => a.addEventListener('click', e => { e.preventDefault(); choose(a.dataset.look); history.replaceState(null, '', a.hash); }));
  }

  /* pictures */
  const box = document.createElement('dialog'); box.className = 'view'; let all = [], i = 0;
  const show = () => {
    const b = all[i], one = all.length < 2;
    box.innerHTML = `<div><button class="btn" data-v="x"></button>${one ? '' : '<button class="btn" data-v="-1"></button><button class="btn" data-v="1"></button>'}</div><img alt=""><div><span></span><button class="btn" data-v="ask"></button></div>`;
    $('[data-v=x]', box).textContent = G.words.close; if (!one) { $('[data-v="-1"]', box).textContent = G.words.prev; $('[data-v="1"]', box).textContent = G.words.next; }
    $('[data-v=ask]', box).textContent = G.words.ask; $('span', box).textContent = b.dataset.cap; $('img', box).src = b.dataset.full; $('img', box).alt = b.dataset.cap;
  };
  const step = d => { i = (i + d + all.length) % all.length; show(); };
  box.addEventListener('click', e => { const d = e.target.dataset.v; if (d === 'x' || e.target === box) box.close(); else if (d === 'ask') { box.close(); ask(look, `${all[i].dataset.cap} (${all[i].dataset.pic})`); } else if (d) step(+d); });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

  document.addEventListener('click', e => {
    const p = e.target.closest('.pic'), a = e.target.closest('[data-ask]'), s = e.target.closest('[data-share]');
    if (p) { all = $$('.pic', p.closest('.set')); i = all.indexOf(p); if (!box.isConnected) document.body.append(box); show(); box.showModal(); }
    if (a) ask(a.dataset.ask, a.dataset.what);
    if (s) copy(location.href.split(/[?#]/)[0], s, s.dataset.done);
  });

  /* links to the three old concepts still work */
  if (/^#(neuron|epic|suitcase)\b/.test(location.hash)) location.replace('concepts.html' + location.hash);
}
