const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
const root = document.documentElement;
root.classList.add('js');
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

// Motion follows the system setting until the visitor picks something here.
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches, picked = store.get('ice-motion');
const calm = picked ? picked === 'off' : quiet;
root.classList.toggle('calm', calm);
const motion = on => { store.set('ice-motion', on ? 'on' : 'off'); location.reload(); };

// ---- cards and versions
const icons = [
  '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 8h4M7 11h7M8 21h8"/>', '<path d="M13 2 5 13h6l-1 9 8-12h-6z"/>',
  '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>', '<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', '<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
  '<path d="m12 3 2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z"/>', '<circle cx="12" cy="12" r="8"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',
  '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'];
$('grid').innerHTML = icons.map((i, n) => `<article class="lit" style="--n:${n % 3}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><h3></h3><p></p></article>`).join('');
$('vers').innerHTML = ['1.8.9', ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(v => `1.21.${v}`)].map(v => `<span>${v}</span>`).join('');

// ---- capes: one picture with all of them side by side, in this order
const capes = [['Ice'], ['Aurora'], ['Midnight'], ['Frost'], ['Crimson'], ['Void'], ['Galaxy'], ['Sakura'], ['Ocean'], ['Emerald'], ['Storm'], ['Sunset'], ['Alpine'], ['Cyber'], ['Dragon'], ['Festive'], ['Glacier'], ['Frostfire'], ['Cabin'], ['Penguin'], ['Snow Globe'], ['Polar'], ['Magma'], ['Volcano'], ['Koi'], ['Lanterns'], ['Mount Fuji'], ['Kitsune'],
  ['Crew', 'crew'], ['Blizzard', 'crew'], ['Gold', 'gold'], ['Phoenix', 'gold'], ['Prism', 'prism'], ['Nebula', 'prism'], ['Founder', 'founder']];
$('capes').innerHTML = capes.map(([n, by], i) => `<button data-i="${i}" aria-label="${n}" style="--i:${i}"${by ? ' class="won"' : ''}></button>`).join('');
let cape = 0;
function setCape(i) { cape = i; const [n, by] = capes[i]; $('capname').textContent = `${n}: ${by ? UI[lang].by[by] : UI[lang].free}`; for (const el of $('capes').children) el.setAttribute('aria-pressed', el.dataset.i == i); }
for (const kind of ['click', 'pointerover']) $('capes').addEventListener(kind, e => { const el = e.target.closest('button'); if (el) setCape(+el.dataset.i); });

// ---- themes: the same values as Theme.java
const themes = [
  ['Glacier', '#7fd8ff', '#6a8cff', 0], ['Aurora', '#5cffb0', '#a66bff', 0], ['Sunset', '#ffb15c', '#ff5c9a', 0],
  ['Amethyst', '#c59bff', '#7b5cff', 0], ['Frost', '#2f80ed', '#56ccf2', 0], ['Mono', '#ffffff', '#9a9a9a', 0],
  ['Lava', '#ff7a2f', '#ff2e2e', 1], ['Neon', '#19f5d8', '#ff2bd6', 1], ['Sakura', '#ff9cc8', '#d67bff', 1],
  ['Gold', '#ffd15c', '#e0902b', 2], ['Prism', '#ff7be5', '#6be8ff', 2]];
$('swatches').innerHTML = themes.map(([n, a, b], i) => `<button data-i="${i}"><i style="background:linear-gradient(90deg,${a},${b})"></i>${n}</button>`).join('');
let lang = 'en', theme = 0, shot = 'menu', accent = '#7fd8ff';
function setTheme(i) {
  theme = i;
  const [name, a, b, where] = themes[i];
  accent = name === 'Frost' ? '#5aa2ff' : a; // lifted a little so text stays readable on the dark page
  root.style.setProperty('--a', accent); root.style.setProperty('--b', b);
  $('tnote').textContent = `${name}: ${UI[lang].where[where]}`;
  for (const el of $('swatches').children) el.setAttribute('aria-pressed', el.dataset.i == i);
}
$('swatches').onclick = e => { const el = e.target.closest('button'); if (el) setTheme(+el.dataset.i); };

// ---- screenshots
function setShot(s) {
  shot = s;
  const im = $('scene'), src = `img/${s}.jpg`;
  if (!im.src.endsWith(src)) { im.src = src; if (!calm) im.animate([{ opacity: 0, transform: 'scale(1.03)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'ease-out' }); }
  im.alt = $('cap').textContent = UI[lang].caps[s];
  for (const o of $('tabs').children) o.setAttribute('aria-pressed', o.dataset.s === s);
}
$('tabs').onclick = e => { const el = e.target.closest('button'); if (el) setShot(el.dataset.s); };

// ---- the skies of 1.8.9
$('skies').onclick = e => {
  const el = e.target.closest('button'); if (!el) return;
  const im = $('skyshot'); im.src = `img/bw-${el.dataset.s}.jpg`;
  if (!calm) im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
  for (const o of $('skies').children) o.setAttribute('aria-pressed', o === el);
};

// ---- English / Polish
const texts = all('[data-t]'), en = new Map(texts.map(el => [el, el.innerHTML]));
function setLang(l) {
  lang = l; root.lang = l;
  for (const el of texts) el.innerHTML = l === 'pl' ? PL[el.dataset.t] ?? en.get(el) : en.get(el);
  [...$('grid').children].forEach((el, i) => { [el.children[1].textContent, el.children[2].textContent] = UI[l].features[i]; });
  $('lang').textContent = l === 'pl' ? 'EN' : 'PL';
  $('lang').setAttribute('aria-label', l === 'pl' ? 'Switch to English' : 'Zmień język na polski');
  $('up').setAttribute('aria-label', l === 'pl' ? 'Na górę' : 'Back to top');
  $('motion').textContent = UI[l].motion[calm ? 0 : 1];
  setTheme(theme); setShot(shot); setCape(cape);
}
$('lang').onclick = () => { setLang(lang === 'pl' ? 'en' : 'pl'); store.set('ice-lang', lang); };
setLang(store.get('ice-lang') || (navigator.language.startsWith('pl') ? 'pl' : 'en'));

// ---- small notes in the corner
let noteTimer;
function note(html, ms) { $('note').innerHTML = html; $('note').classList.add('on'); clearTimeout(noteTimer); noteTimer = setTimeout(() => $('note').classList.remove('on'), ms); }
for (const el of all('[data-download]')) el.addEventListener('click', () => note(UI[lang].started, 9000));
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('hash').textContent); note(UI[lang].copied, 2000); }
  catch { getSelection().selectAllChildren($('hash')); }
};

$('motion').onclick = () => motion(calm);
$('note').addEventListener('click', e => { if (e.target.id === 'motionon') motion(true); });
if (quiet && !picked) note(UI[lang].quiet, 12000);

// ---- navigation
const closeNav = () => { $('links').classList.remove('open'); $('burger').setAttribute('aria-expanded', false); };
$('burger').onclick = () => $('burger').setAttribute('aria-expanded', $('links').classList.toggle('open'));
$('links').addEventListener('click', closeNav);
addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
const spy = new IntersectionObserver(list => { for (const e of list) for (const a of $('links').children) if (a.hash === '#' + e.target.id) a.classList.toggle('here', e.isIntersecting); }, { rootMargin: '-45% 0px -50% 0px' });
for (const s of all('main > section[id]')) spy.observe(s);
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $('nav').classList.toggle('on', scrollY > 40);
  $('up').classList.toggle('on', scrollY > innerHeight);
  $('progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// ---- fade in while scrolling
if (!calm) {
  const show = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { e.target.classList.add('in'); show.unobserve(e.target); } }, { rootMargin: '0px 0px -7% 0px' });
  for (const el of all('.head,.grid article,.tabs,.frame,.split>*,.duo figure,.facts li,.ladder li,.capes,.steps li,details,.end>*')) { el.classList.add('rise'); show.observe(el); }
}

// ---- white light that follows the cursor
if (mouse) {
  let x = innerWidth / 2, y = 200, tx = x, ty = y, running = false;
  const cards = all('.lit'), stage = $('stage');
  const step = () => {
    const k = calm ? 1 : .16;
    x += (tx - x) * k; y += (ty - y) * k;
    $('light').style.transform = `translate(${x}px,${y}px)`;
    running = Math.abs(tx - x) + Math.abs(ty - y) > .3;
    if (running) requestAnimationFrame(step);
  };
  const lightCards = () => { for (const c of cards) { const r = c.getBoundingClientRect(); if (r.bottom < -300 || r.top > innerHeight + 300) continue; c.style.setProperty('--x', tx - r.left + 'px'); c.style.setProperty('--y', ty - r.top + 'px'); } };
  addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY; root.classList.add('lighton'); lightCards();
    if (!calm && scrollY < innerHeight) stage.style.transform = `rotateX(${6 - ty / innerHeight * 6}deg) rotateY(${(tx / innerWidth - .5) * 7}deg)`;
    if (!running) { running = true; requestAnimationFrame(step); }
  }, { passive: true });
  addEventListener('scroll', lightCards, { passive: true });
  root.addEventListener('pointerleave', () => root.classList.remove('lighton'));
}

// ---- stars everywhere, thin waves behind the hero
{
  const cv = $('sky'), c = cv.getContext('2d');
  let w, h, stars = [];
  const size = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from({ length: Math.min(110, w / 12) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: .5 + Math.random() * 1.300, s: 3 + Math.random() * 9, p: Math.random() * 6.300 }));
    if (calm) draw(0);
  };
  function draw(t) {
    c.clearRect(0, 0, w, h);
    const fade = 1 - scrollY / (h * 1.100);
    if (fade > 0) {
      c.strokeStyle = accent; c.lineWidth = 1;
      for (let i = 0; i < 7; i++) {
        c.globalAlpha = fade * (.05 + i * .022); c.beginPath();
        for (let x = 0; x <= w + 24; x += 24) c.lineTo(x, h * (.36 + i * .045) + Math.sin(x / (230 + i * 22) + t / 5200 + i * .550) * (46 + i * 7) + Math.sin(x / 610 - t / 8000) * 40);
        c.stroke();
      }
    }
    c.fillStyle = '#fff';
    for (const s of stars) {
      const y = ((s.y - t / 1000 * s.s - scrollY * s.r * .080) % h + h) % h;
      c.globalAlpha = .18 + .32 * (1 + Math.sin(t / 1300 + s.p)) / 2; c.beginPath(); c.arc(s.x, y, s.r, 0, 6.300); c.fill();
    }
    if (!calm) requestAnimationFrame(draw);
  }
  if (calm) addEventListener('scroll', () => draw(0), { passive: true });
  addEventListener('resize', size); size(); if (!calm) requestAnimationFrame(draw);
}

// ---- 3D player made of boxes, textured straight from the skin file
{
  const P = 9, tex = 'url(img/ice-skin.png)';
  // name, centre x, top y, w, h, d, texture u, v, scale
  const parts = [['', 0, 0, 8, 8, 8, 0, 0, 1], ['', 0, 0, 8, 8, 8, 32, 0, 1.120], ['', 0, 8, 8, 12, 4, 16, 16, 1],
    ['a', -6, 8, 4, 12, 4, 40, 16, 1], ['b', 6, 8, 4, 12, 4, 32, 48, 1], ['b', -2, 20, 4, 12, 4, 0, 16, 1], ['a', 2, 20, 4, 12, 4, 16, 48, 1]];
  const face = (w, h, u, v, turn, out, shade) => `<i style="width:${w * P}px;height:${h * P}px;margin:${-h * P / 2}px 0 0 ${-w * P / 2}px;transform:${turn} translateZ(${out * P}px);background:${shade ? `linear-gradient(rgba(0,0,0,${shade}),rgba(0,0,0,${shade})),` : ''}${tex} ${-u * P}px ${-v * P}px/${64 * P}px ${64 * P}px"></i>`;
  $('body').innerHTML = parts.map(([n, x, y, w, h, d, u, v, s]) =>
    `<div class="part ${n}" style="left:${x * P}px;top:${(y + h / 2 - 16) * P}px;transform-origin:0 ${-h / 2 * P + 2 * P}px;--s:${s}">` +
    face(w, h, u + d, v + d, '', d / 2, 0) + face(w, h, u + 2 * d + w, v + d, 'rotateY(180deg)', d / 2, .220) +
    face(d, h, u, v + d, 'rotateY(-90deg)', w / 2, .260) + face(d, h, u + d + w, v + d, 'rotateY(90deg)', w / 2, .160) +
    face(w, d, u + d, v, 'rotateX(90deg)', h / 2, 0) + (s > 1 ? '' : face(w, d, u + d + w, v, 'rotateX(-90deg)', h / 2, .400)) + '</div>').join('');
  let ry = -28, rx = -8, drag = null, seen = false, last = 0;
  const put = () => { $('body').style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; };
  const spin = t => { if (!seen) return; if (!drag) { ry += Math.min(50, t - last) * .018; put(); } last = t; requestAnimationFrame(spin); };
  const v = $('viewer'); put();
  v.onpointerdown = e => { drag = [e.clientX, e.clientY]; v.setPointerCapture(e.pointerId); };
  v.onpointermove = e => { if (!drag) return; ry += (e.clientX - drag[0]) * .600; rx = Math.max(-35, Math.min(25, rx - (e.clientY - drag[1]) * .300)); drag = [e.clientX, e.clientY]; put(); };
  v.onpointerup = v.onpointercancel = () => { drag = null; };
  if (!calm) { const vis = new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; v.classList.toggle('walk', seen); if (seen && !was) requestAnimationFrame(t => { last = t; spin(t); }); }); vis.observe(v); }
}
