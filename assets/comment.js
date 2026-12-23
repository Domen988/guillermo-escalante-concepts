/* Comment mode. Opens with ?comment at the end of any address, closes with "Finish".
   Notes stay in this browser until they are sent. Remove this file and its script tag before launch. */
{
  const base = new URL('..', document.currentScript.src).href, KEY = 'ge-notes', ON = 'ge-comment';
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const q = new URLSearchParams(location.search);
  if (q.has('comment')) set(ON, true);
  if (get(ON, false) || q.has('comment')) {
    const page = location.href.split(/[?#]/)[0].replace(base, ''), pname = document.body.dataset.page + (document.documentElement.lang === 'sl' ? ' (Slovenian)' : '');
    let notes = get(KEY, []), mode = 'look', cur = null, chain = [], target = null;
    const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' }); document.body.append(host);
    host.style.cssText = 'position:absolute;top:0;left:0;z-index:50';
    root.innerHTML = `<style>
*{box-sizing:border-box;margin:0}
.top,.sheet,.list{font:400 18px/1.4 Grenze,Georgia,serif;color:#fff;text-align:left}
button{font:inherit;color:inherit;cursor:pointer;min-height:46px;padding:6px 16px;border:2px solid #fff;border-radius:6px;background:none}
button.on{background:#fff;color:#14232b}
:focus-visible{outline:3px solid #ffd34d;outline-offset:2px}
.top{position:fixed;inset:0 0 auto;display:flex;gap:8px;align-items:center;justify-content:center;padding:7px 10px;background:#14232b}
.top .seg{display:flex}.top .seg button:first-child{border-radius:6px 0 0 6px;border-right:0}.top .seg button:last-child{border-radius:0 6px 6px 0}
.box{position:absolute;border:3px solid #d3222a;border-radius:4px;pointer-events:none;box-shadow:0 0 0 3px #fff}
.pin{position:absolute;min-height:0;width:34px;height:34px;padding:0;border:2px solid #fff;border-radius:50%;background:#d3222a;color:#fff;font:600 18px/1 Grenze,Georgia,serif;box-shadow:0 1px 4px #0006}
.sheet{position:fixed;inset:60px 0 auto;margin:auto;width:min(100%,560px);max-height:calc(100dvh - 60px);overflow:auto;padding:14px 16px 16px;background:#14232b;box-shadow:0 8px 24px #0007}
.sheet p,.list p{margin-bottom:10px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.chips button{min-height:40px;padding:3px 12px;border-width:1px;text-align:left;font-size:17px;line-height:1.2}
textarea{display:block;width:100%;min-height:104px;padding:10px 12px;border:0;border-radius:6px;background:#fff;color:#111;font:400 18px/1.4 Grenze,Georgia,serif}
.r{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.list{position:fixed;inset:0;overflow:auto;padding:16px max(16px,calc((100vw - 640px)/2)) 40px;background:#14232b}
.list h2{font:600 28px/1.1 "Grenze Gotisch",Georgia,serif;margin:6px 0 10px}
.list li{list-style:none;padding:14px 0;border-top:1px solid #ffffff55;overflow-wrap:anywhere}.list ul{padding:0;margin-top:16px}
.list b{font-weight:600}.list .t{margin:6px 0 0;white-space:pre-wrap}
[hidden]{display:none!important}
</style><div class="marks"></div>
<div class="top" role="toolbar" aria-label="Comments"><span class="seg"><button data-m="look">Look</button><button data-m="note">Comment</button></span><button data-a="list"></button></div>
<div class="sheet" hidden></div><div class="list" hidden></div>`;
    const $ = s => root.querySelector(s), sheet = $('.sheet'), list = $('.list'), marks = $('.marks');
    document.documentElement.style.marginTop = '60px'; document.documentElement.style.scrollPaddingTop = '76px';
    const save = () => { set(KEY, notes); count(); };
    const count = () => { const n = notes.filter(x => x.text.trim()).length; $('[data-a=list]').textContent = `My comments (${n})`; };

    /* a name for the thing that was tapped, from the smallest part to the whole page */
    const short = s => { s = s.replace(/\s+/g, ' ').trim(); return s.length > 46 ? s.slice(0, 44) + '…' : s; };
    const leaf = el => {
      const n = el.closest('h1,h2,h3,figcaption,li,p,pre,label,a,button'); if (!n || n.matches('.pic') || n.dataset.c) return null;
      const kind = /^H/.test(n.tagName) ? 'Title' : /^(A|BUTTON)$/.test(n.tagName) ? (n.matches('.btn') ? 'Button' : 'Link') : n.tagName === 'LABEL' ? 'Form field' : 'Text';
      const text = n.tagName === 'LABEL' ? n.firstChild.textContent : n.textContent; return text.trim() ? { el: n, label: `${kind} “${short(text)}”` } : null;
    };
    const parts = el => {
      const c = [], l = leaf(el); if (l) c.push(l);
      for (let e = el.closest('[data-c]'); e; e = e.parentElement.closest('[data-c]')) c.push({ el: e, label: e.dataset.c });
      c.push({ el: document.body, label: 'The whole page' }); return c;
    };
    const path = el => { const s = []; for (; el && el !== document.body; el = el.parentElement) s.unshift(`${el.tagName.toLowerCase()}:nth-child(${[...el.parentElement.children].indexOf(el) + 1})`); return s.length ? 'body>' + s.join('>') : 'body'; };
    const find = n => { try { return document.querySelector(n.sel); } catch (e) { return null; } };
    const at = el => { const r = el.getBoundingClientRect(), o = host.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };

    const draw = () => {
      marks.replaceChildren();
      if (target && !sheet.hidden) { const p = at(target), b = document.createElement('div'); b.className = 'box'; b.style.cssText = `left:${Math.max(3, p.x - 4)}px;top:${p.y - 4}px;width:${Math.min(p.w + 8, innerWidth - 6)}px;height:${p.h + 8}px`; marks.append(b); }
      const used = {};
      notes.forEach((n, i) => {
        if (n.page !== page || !n.text.trim()) return; const el = find(n); if (!el || !el.getClientRects().length) return;
        const p = at(el), k = Math.round(p.x) + ',' + Math.round(p.y); used[k] = (used[k] || 0) + 1;
        const b = document.createElement('button'); b.className = 'pin'; b.textContent = i + 1; b.setAttribute('aria-label', 'Comment ' + (i + 1)); b.dataset.id = n.id;
        b.style.left = Math.min(innerWidth - 40, Math.max(4, p.x - 10) + (used[k] - 1) * 38) + 'px'; b.style.top = Math.max(4, p.y - 10) + 'px'; marks.append(b);
      });
    };
    const setMode = m => { mode = m; root.querySelectorAll('[data-m]').forEach(b => { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-pressed', b.dataset.m === m); }); document.documentElement.style.cursor = m === 'note' ? 'crosshair' : ''; if (m === 'look') close(); };
    const close = () => { sheet.hidden = true; notes = notes.filter(n => n.text.trim()); cur = target = null; save(); draw(); };

    const FEEL = { change: 'Change this', keep: 'I like this', ask: 'Question' };
    const open = (n, c) => {
      cur = n; chain = c; const k = Math.max(0, chain.findIndex(x => path(x.el) === n.sel)); target = chain[k].el;
      sheet.hidden = false; sheet.innerHTML = `<p>You are commenting on:</p><div class="chips"></div><textarea id="note" aria-label="Your comment" placeholder="Write here. Or tap the microphone on your keyboard and speak."></textarea><div class="r feel"></div><div class="r"><button class="on" data-a="done">Done</button><button data-a="drop">Delete</button></div>`;
      const chips = $('.chips'); chain.forEach((x, i) => { const b = document.createElement('button'); b.textContent = x.label; b.dataset.scope = i; b.classList.toggle('on', i === k); chips.append(b); });
      const f = $('.feel'); for (const [v, t] of Object.entries(FEEL)) { const b = document.createElement('button'); b.textContent = t; b.dataset.feel = v; b.classList.toggle('on', n.feel === v); f.append(b); }
      const ta = $('textarea'); ta.value = n.text; ta.addEventListener('input', () => { cur.text = ta.value; if (!notes.includes(cur)) notes.push(cur); save(); });
      const r = target.getBoundingClientRect(), low = 60 + sheet.offsetHeight + 14; if (target !== document.body && (r.top < low || r.top > innerHeight - 60)) scrollBy({ top: r.top - low, behavior: 'instant' });
      draw(); ta.focus({ preventScroll: true });
    };
    const where = c => c.slice(0, -1).map(x => x.label).reverse().join(' > ');
    const pick = el => { close(); const c = parts(el); open({ id: Date.now().toString(36), page, pname, label: where(c) || 'The whole page', sel: path(c[0].el), text: '', feel: 'change', w: innerWidth }, c); };

    const all = () => { const n = notes.filter(x => x.text.trim()); return `Comments on the website, ${new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}\n\n` + n.map((x, i) => `${i + 1}. [${FEEL[x.feel]}] ${x.pname} page: ${x.label}\n${x.text.trim()}\n(${base + x.page}, screen ${x.w} px)`).join('\n\n'); };
    const listing = () => {
      close(); list.hidden = false; list.innerHTML = `<div class="r"><button class="on" data-a="shut">Back to the website</button></div><h2>My comments</h2><p>Your comments stay in this browser until you send them. When you are ready, send all of them to Domen in one message.</p><div class="r"><button class="on" data-a="send">${navigator.share ? 'Send all' : 'Copy all'}</button>${navigator.share ? '<button data-a="copy">Copy all</button>' : ''}<button data-a="end">Finish and hide this bar</button></div><ul></ul>`;
      const ul = $('.list ul'); if (!notes.length) { const li = document.createElement('li'); li.textContent = 'No comments yet. Choose “Comment” at the top, then tap anything on the page.'; ul.append(li); }
      notes.forEach((n, i) => { const li = document.createElement('li'); li.innerHTML = '<p><b></b></p><p class="t"></p><div class="r"><button data-edit>Show on the page</button><button data-del>Delete</button></div>'; li.querySelector('b').textContent = `${i + 1}. ${FEEL[n.feel]}: ${n.pname} page, ${n.label}`; li.querySelector('.t').textContent = n.text; li.querySelector('[data-edit]').dataset.edit = n.id; li.querySelector('[data-del]').dataset.del = n.id; ul.append(li); });
    };
    const say = (b, s) => { const o = b.textContent; b.textContent = s; setTimeout(() => b.textContent = o, 1800); };
    const copy = b => navigator.clipboard?.writeText(all()).then(() => say(b, 'Copied. Paste it in a message'), () => manual()) ?? manual();
    const manual = () => { const t = document.createElement('textarea'); t.value = all(); t.rows = 10; $('.list ul').before(t); t.select(); };
    const show = id => { const n = notes.find(x => x.id === id); if (!n) return; if (n.page !== page) { location.href = base + n.page + '#note-' + id; return; } list.hidden = true; const el = find(n); if (el) { setMode('note'); open(n, parts(el)); } };

    root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.m) { setMode(d.m); if (d.m === 'note' && !notes.length && sheet.hidden) { sheet.hidden = false; sheet.innerHTML = '<p>Tap anything on the page: a word, a picture, a button. Then write or say what you think about it.</p><div class="r"><button class="on" data-a="done">OK</button></div>'; } }
      if (d.id) show(d.id);
      if (d.scope) { const c = chain[+d.scope]; target = c.el; cur.sel = path(c.el); cur.label = c.el === document.body ? c.label : where(chain.slice(+d.scope)); root.querySelectorAll('[data-scope]').forEach(x => x.classList.toggle('on', x === b)); save(); draw(); }
      if (d.feel) { cur.feel = d.feel; root.querySelectorAll('[data-feel]').forEach(x => x.classList.toggle('on', x === b)); save(); }
      if (d.edit) show(d.edit); if (d.del) { notes = notes.filter(n => n.id !== d.del); save(); listing(); }
      if (d.a === 'done') close(); if (d.a === 'drop') { notes = notes.filter(n => n !== cur); close(); }
      if (d.a === 'list') listing(); if (d.a === 'shut') { list.hidden = true; draw(); } if (d.a === 'copy') copy(b);
      if (d.a === 'send') navigator.share ? navigator.share({ text: all() }).catch(x => { if (x.name !== 'AbortError') copy(b); }) : copy(b);
      if (d.a === 'end') { set(ON, false); location.href = location.href.split(/[?#]/)[0]; }
    });
    document.addEventListener('click', e => { if (mode !== 'note' || e.composedPath().includes(host)) return; e.preventDefault(); e.stopImmediatePropagation(); pick(e.target); }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!list.hidden) { list.hidden = true; draw(); } else close(); } });
    addEventListener('resize', draw); const ro = new ResizeObserver(draw); ro.observe(document.body);
    count(); setMode('look'); draw(); addEventListener('load', () => { draw(); const m = /^#note-(\w+)/.exec(location.hash); if (m) show(m[1]); });
  }
}
