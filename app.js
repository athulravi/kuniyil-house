{
const $ = q => document.querySelector(q);
const app = $('#app'), view = $('#view'), find = $('#find'), pics = $('#pics');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const wide = matchMedia('(min-width:960px)');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const both = x => x.n + (x.s ? ' & ' + x.s : '');
const flat = x => [x, ...(x.k || []).flatMap(flat)];
const alone = c => !c.s && !c.p;
const kidsLine = x => (x.k || []).filter(alone).map(c => c.n).join(', ');
const icon = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const people = x => 1 + (x.s ? 1 : 0);
const gens = [2]; const walk = (x, g) => { gens[g] = (gens[g] || 0) + people(x); (x.k || []).forEach(c => walk(c, g + 1)); };
FAMILY.forEach(f => walk(f, 1));
const total = gens.reduce((a, b) => a + b);

const img = (x, lazy = true) => {
  const [w, h] = SIZE[x.p], ratio = Math.max(w / h, .7);
  return `<img src="photos/${x.p}-m.webp" srcset="photos/${x.p}-m.webp ${Math.min(w, 760)}w${w > 760 ? `, photos/${x.p}.webp ${w}w` : ''}" sizes="(max-width:640px) 88vw, 520px" width="${w}" height="${h}" style="aspect-ratio:${ratio.toFixed(3)};object-position:50% ${x.y ?? 50}%" alt="${esc(both(x))}"${lazy ? ' loading="lazy" decoding="async"' : ''}>`;
};
const seed = '<img src="photos/founders-m.webp" width="760" height="1013" alt="">';
const tile = f => `<a class="tile" href="#${f.id}"><img src="photos/${f.p}-s.webp" width="800" height="600" alt="" loading="lazy" decoding="async"><span><b>${f.n}</b><small>& ${f.s}</small></span></a>`;

const home = () => `
<section class="hero">
  <h1>Kuniyil Family</h1>
  <button class="art" data-p="founders" aria-label="Enlarge the portrait"><img src="photos/founders.webp" width="864" height="1152" alt="Painted portrait of P.N. Padmanabhan Nair and P.K. Karthiayani Amma" fetchpriority="high"></button>
  <div class="say">
    <div class="pair"><div><b>P.N. Padmanabhan Nair</b><span>1905 to 1981</span></div><div><b>P.K. Karthiayani Amma</b><span>1916 to 1984</span></div></div>
    <p>The family story begins here</p>
    <div class="act"><a class="btn" href="#tree">See the tree</a><button class="btn ghost" data-find>Find someone</button></div>
  </div>
  <a class="down" href="#tree">Scroll down<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 13l7 7 7-7"/></svg></a>
</section>
<section class="grove band" id="s-tree"><div class="wrap">
  <h2>Blessed with eight children</h2>
  <div class="stem"><svg class="limbs" aria-hidden="true"></svg><span class="seed">${seed}</span><ul class="eight">${FAMILY.map(f => `<li>${tile(f)}</li>`).join('')}</ul></div>
</div></section>
<section class="wall band" id="s-photos"><div class="wrap"><h2>Photos</h2><div class="mason">${FAMILY.flatMap(flat).filter(x => x.p).map(x => { const [w, h] = SIZE[x.p]; return `<button data-p="${x.p}" data-all aria-label="Enlarge photo of ${esc(both(x))}"><img src="photos/${x.p}-w.webp" width="${w}" height="${h}" alt="" loading="lazy" decoding="async"></button>`; }).join('')}</div></div></section>
<footer class="foot"><div class="wrap"><p class="ml" lang="ml">കുനിയിൽ</p><ul>${FAMILY.map(f => `<li><a href="#${f.id}">${esc(both(f))}</a></li>`).join('')}</ul></div></footer>`;

const card = x => {
  const kids = (x.k || []).filter(alone);
  return `<li><article class="card${x.p ? '' : ' text'}" data-n="${x.n}">${x.p ? `<button class="shot" data-p="${x.p}" aria-label="Enlarge photo of ${esc(both(x))}">${img(x)}</button>` : ''}
  <div class="plate"><h2>${x.n}${x.s ? ` <span>& ${x.s}</span>` : ''}</h2>${kids.length ? `<p><i>${kids.length > 1 ? 'Children' : 'Child'}:</i> ${kids.map(c => c.n).join(', ')}</p>` : ''}</div></article>${branch(x.k)}</li>`;
};
const branch = k => { const c = (k || []).filter(x => !alone(x)); return c.length ? `<ul class="kids" style="--n:${c.length}">${c.map(card).join('')}</ul>` : ''; };
const family = f => {
  const i = FAMILY.indexOf(f), rest = [...FAMILY.slice(i + 1), ...FAMILY.slice(0, i)];
  return `<section class="fam"><div class="wrap tree"><svg class="limbs" aria-hidden="true"></svg>
  <div class="top"><a class="root" href="#home"><span class="seed">${seed}</span><span>Child of<b>P.N. Padmanabhan Nair &<br>P.K. Karthiayani Amma</b></span></a>
  <header class="head"><h1>${f.n.replace('P.K. ', 'P.K.\u00a0')} <span>& ${f.s.replace('P. ', 'P.\u00a0')}</span></h1>${f.yrs ? `<p>${f.yrs[0]}, and ${f.yrs[1]}</p>` : ''}</header></div>
  <div class="card main" data-n="${f.n}"><button class="shot" data-p="${f.p}" aria-label="Enlarge photo of ${esc(both(f))}">${img(f, false)}</button>${f.old ? '<p class="old">From the old family book</p>' : ''}</div>
  ${branch(f.k)}</div></section>
  <section class="more"><h2>Brothers and sisters</h2><ul class="rail" tabindex="0" aria-label="Brothers and sisters">${rest.map(g => `<li>${tile(g)}</li>`).join('')}</ul></section>`;
};

/* The branches are measured from the page, so they always meet the photos.
   They are redrawn only when the tree itself changes size, never because the page below it grew, and never while scrolling. */
let grown = '', drawn = '';
const sized = () => { const t = app.querySelector('.stem,.tree'); return t ? t.offsetWidth + 'x' + t.offsetHeight : ''; };
const draw = () => {
  const svg = app.querySelector('.limbs'); if (!svg) return;
  drawn = sized();
  const o = svg.getBoundingClientRect();
  const R = e => { const b = e.getBoundingClientRect(); return { l: b.left - o.left, r: b.right - o.left, t: b.top - o.top, b: b.bottom - o.top, c: (b.left + b.right) / 2 - o.left }; };
  let P = '', D = '';
  const line = (d, two) => { P += `<path pathLength="1" d="${d}"${two ? ' class="two"' : ''}/>`; };
  const dot = (x, y, two) => { D += `<circle cx="${x}" cy="${y}" r="5.500"${two ? ' class="two"' : ''}/>`; };
  const eight = app.querySelector('.eight');
  if (eight) {
    const T = [...eight.querySelectorAll('.tile')].map(R), I = [...eight.querySelectorAll('.tile img')].map(R), s = R(app.querySelector('.stem .seed')), x = Math.round(s.c);
    if (wide.matches) {
      const y = Math.round(I[4].t - 36), r = 14, a = T[0].c, b = T[3].c;
      line(`M${x} ${s.b}V${y}`);
      line(`M${x} ${y}H${a + r}Q${a} ${y} ${a} ${y + r}V${I[4].t}`); line(`M${x} ${y}H${b - r}Q${b} ${y} ${b} ${y + r}V${I[7].t}`);
      [5, 6].forEach(i => line(`M${T[i].c} ${y}V${I[i].t}`));
      const u = Math.round(I[0].t - 36);
      line(`M${x} ${u}H${a + r}Q${a} ${u} ${a} ${u + r}V${I[0].t}`); line(`M${x} ${u}H${b - r}Q${b} ${u} ${b} ${u + r}V${I[0].t}`);
      [1, 2].forEach(i => line(`M${T[i].c} ${u}V${I[i].t}`));
      I.forEach(t => dot(t.c, t.t));
    } else {
      const mid = t => (t.t + t.b) / 2, r = 14;
      line(`M${x} ${s.b}V${mid(I[7]) - r}`);
      I.forEach((t, i) => { const L = i % 2 === 0, y = mid(t), d = L ? -1 : 1, e = L ? t.r : t.l; line(`M${x} ${y - r}Q${x} ${y} ${x + d * r} ${y}H${e}`); dot(e, y); });
    }
  } else {
    const main = R(app.querySelector('.main')), kids = app.querySelector('.tree>.kids'), r = 14;
    const top = li => { const c = li.querySelector('.card'); return R(c.querySelector('.shot') || c); };
    const side = (ul, from, two) => {
      const x = R(ul).l + 9, T = [...ul.children].map(top), at = t => t.t + Math.min(44, (t.b - t.t) / 2);
      line(`M${x} ${from}V${at(T[T.length - 1]) - r}`, two);
      T.forEach(t => { const y = at(t); line(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}H${t.l}`, two); dot(t.l, y, two); });
      nest(ul);
    };
    const nest = ul => [...ul.children].forEach(li => { const k = li.querySelector(':scope>.kids'); if (k) side(k, R(li.querySelector('.card')).b + 10, true); });
    if (kids && wide.matches) {
      const T = [...kids.children].map(top), x = main.c, y = main.b + 48;
      line(`M${x} ${main.b}V${y}`);
      T.forEach(t => { const d = Math.sign(t.c - x); line(Math.abs(t.c - x) > 20 ? `M${x} ${y}H${t.c - d * r}Q${t.c} ${y} ${t.c} ${y + r}V${t.t}` : `M${x} ${y}V${t.t}`); dot(t.c, t.t); });
      nest(kids);
    } else if (kids) side(kids, main.b + (app.querySelector('.main .old') ? 10 : 0), false);
  }
  const first = grown !== last; grown = last;
  svg.classList.toggle('grow', first && !calm.matches);
  if (first) setTimeout(() => svg.classList.remove('grow'), 1500);
  svg.innerHTML = P + D;
};

/* The photo wall is skipped by the browser until it is near the screen (content-visibility), so its height is
   estimated from the photo shapes, then replaced by the real height the first time it is drawn. That keeps the page from jumping. */
const wallH = {};
const wallRO = new ResizeObserver(([e]) => { const m = e.target; if (m.checkVisibility?.({ contentVisibilityAuto: true })) wallH[m.clientWidth] = m.offsetHeight; });
const fitWall = () => {
  const m = app.querySelector('.mason'); if (!m) return;
  const w = m.clientWidth, cs = getComputedStyle(m), cols = +cs.columnCount || 2, gap = parseFloat(cs.columnGap) || 8;
  const cw = (w - gap * (cols - 1)) / cols, g = parseFloat(getComputedStyle(m.firstElementChild).marginBottom) || gap;
  const sum = [...m.children].reduce((s, b) => { const i = b.firstElementChild; return s + i.getAttribute('height') / i.getAttribute('width') * cw + g; }, 0);
  m.style.setProperty('--mh', Math.round(wallH[w] || sum / cols * 1.04) + 'px');
};
/* Photos are fetched and decoded a little before they scroll into view, so none pop in. */
let warmer = null, line = [], lanes = 0;
const pull = () => { /* two at a time, so a whole wall never lands in one frame */
  const i = line.shift(); if (!i) { lanes--; return; }
  i.loading = 'eager'; Promise.resolve(i.decode?.()).catch(() => {}).then(() => setTimeout(pull, 40));
};
const warm = () => {
  warmer?.disconnect(); line = [];
  warmer = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; warmer.unobserve(en.target);
    line.push(...(en.target.tagName === 'IMG' ? [en.target] : en.target.querySelectorAll('img')));
    while (lanes < 2 && line.length) { lanes++; pull(); }
  }), { rootMargin: '200% 100%' });
  app.querySelectorAll('img[loading="lazy"]').forEach(i => { if (!i.closest('.mason')) warmer.observe(i); });
  const m = app.querySelector('.mason'); if (m) warmer.observe(m);
};
/* Scroll positions, so Back returns to the same spot. */
const seen = {}; let pop = false;
history.scrollRestoration = 'manual';
/* Browsers also fire popstate when a link inside the page is tapped, so only a move with no tap just before it counts as Back or Forward. */
let linked = false;
document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) { linked = true; setTimeout(() => { linked = false; }, 400); } }, true);
addEventListener('popstate', () => { pop = !linked; });
const tree = new ResizeObserver(() => { if (sized() !== drawn) { fitWall(); draw(); } });
let cur = null, last = '', jump = null;
const SPOT = { tree: '#s-tree', photos: '#s-photos' };
const mark = h => document.querySelectorAll('.bar a').forEach(a => { const on = a.getAttribute('href') === '#' + h || (cur && a.getAttribute('href') === '#tree'); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
const route = () => {
  const h = location.hash.slice(1) || 'home', f = FAMILY.find(x => x.id === h) || null, key = f ? h : 'home';
  const back = pop; pop = false;
  const swap = () => {
    const changed = key !== last; cur = f;
    if (changed) {
      if (last) seen[last] = scrollY;
      app.innerHTML = f ? family(f) : home(); document.title = (f ? both(f) + ' | ' : '') + 'Kuniyil Family'; last = key;
      tree.disconnect(); wallRO.disconnect();
      const t = app.querySelector('.stem,.tree'); if (t) tree.observe(t);
      const m = app.querySelector('.mason'); if (m) { fitWall(); wallRO.observe(m); }
      warm();
    }
    draw(); mark(h);
    if (changed && back && seen[key] != null) scrollTo(0, seen[key]);
    else if (SPOT[h]) $(SPOT[h]).scrollIntoView({ behavior: changed || calm.matches ? 'auto' : 'smooth' });
    else if (changed) scrollTo(0, 0); else if (h === 'home') scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
    if (jump) { const e = [...app.querySelectorAll('.card')].find(c => c.dataset.n === jump); jump = null; if (e) { e.scrollIntoView(); e.classList.add('hit'); setTimeout(() => e.classList.remove('hit'), 2600); } }
  };
  const from = last === 'home' && f && [...app.querySelectorAll('.eight .tile')].find(t => t.hash === '#' + h)?.querySelector('img');
  if (last && key !== last && document.startViewTransition && !calm.matches) {
    if (from) from.style.viewTransitionName = 'photo';
    document.startViewTransition(() => { swap(); const to = from && app.querySelector('.main img'); if (to) { to.style.viewTransitionName = 'photo'; setTimeout(() => { to.style.viewTransitionName = ''; }, 700); } });
  } else swap();
};
addEventListener('hashchange', route);
document.fonts?.ready.then(draw);
document.addEventListener('click', e => { const a = e.target.closest('a[href="#tree"],a[href="#photos"]'); if (a && location.hash === a.getAttribute('href')) { e.preventDefault(); route(); } });

/* photo viewer */
let set = [];
const at = () => Math.round(pics.scrollLeft / pics.clientWidth);
const near = i => [...pics.children].slice(Math.max(0, i - 1), i + 3).forEach(f => { const m = f.firstElementChild; if (m.loading !== 'eager') { m.loading = 'eager'; m.decode?.().catch(() => {}); } });
const count = () => { const i = at(); near(i); $('#pos').textContent = `${i + 1} of ${set.length}`; $('#prev').disabled = i <= 0; $('#nxt').disabled = i >= set.length - 1; $('.pg').hidden = set.length < 2; };
const go = i => pics.scrollTo({ left: i * pics.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' });
app.addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b) return;
  set = b.dataset.p === 'founders' ? [FOUNDERS] : ('all' in b.dataset ? FAMILY.flatMap(flat) : flat(cur)).filter(x => x.p);
  pics.innerHTML = set.map(x => `<figure><img src="photos/${x.p}.webp" width="${SIZE[x.p][0]}" height="${SIZE[x.p][1]}" alt="" loading="lazy" decoding="async"><figcaption>${esc(both(x))}${kidsLine(x) ? `<span>${kidsLine(x)}</span>` : ''}</figcaption></figure>`).join('');
  view.showModal(); pics.scrollLeft = set.findIndex(x => x.p === b.dataset.p) * pics.clientWidth; count();
});
pics.addEventListener('scroll', count, { passive: true });
/* If a swipe ever comes to rest between two photos, settle on the nearest one. */
pics.addEventListener('scrollend', () => { const i = at(); if (Math.abs(pics.scrollLeft - i * pics.clientWidth) > 1) pics.scrollTo({ left: i * pics.clientWidth, behavior: 'auto' }); });
$('#prev').onclick = () => go(at() - 1); $('#nxt').onclick = () => go(at() + 1);
view.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at() + d); } });
document.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => b.closest('dialog').close(); });

/* find someone */
const index = [];
FAMILY.forEach(f => { const add = (x, home, par, p) => {
  const here = x === f || !alone(x) ? x.n : home, face = x.p || p;
  index.push({ n: x.n, t: `${x.n} ${x.a || ''}`, d: x === f ? `With ${x.s}` : `Child of ${both(par)}`, f, c: here, p: face });
  if (x.s) index.push({ n: x.s, t: `${x.s} ${x.a || ''}`, d: `With ${x.n}`, f, c: here, p: face });
  (x.k || []).forEach(k => add(k, here, x, alone(k) ? face : null)); };
  add(f, f.n); });
index.sort((a, b) => a.n.localeCompare(b.n));
const hits = () => {
  const v = $('#q').value.trim().toLowerCase(), r = index.filter(p => p.t.toLowerCase().includes(v));
  $('#hits').innerHTML = r.length ? r.map(p => `<li><a href="#${p.f.id}" data-c="${p.c}"><b>${p.n}</b><span>${esc(p.d)}${p.c === p.f.n ? '' : `, in the family of ${p.f.n}`}</span></a></li>`).join('') : '<li><p>No one by that name. Try the first few letters.</p></li>';
};
document.addEventListener('click', e => { if (e.target.closest('[data-find]')) { $('#q').value = ''; hits(); find.showModal(); $('#q').focus(); } });
$('#q').oninput = hits;
$('#find form').onsubmit = e => { e.preventDefault(); $('#hits a')?.click(); };
$('#hits').onclick = e => { const a = e.target.closest('a'); if (!a) return; jump = a.dataset.c; find.close(); if (location.hash === a.hash) { e.preventDefault(); route(); } };
route();
}
