{
const A = window.APP, $ = s => document.querySelector(s), view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const money = n => '$' + Number(n).toFixed(2);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z"/></svg>';
const ARROW = '<svg class="arrow" viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7h21M16 1l6 6-6 6"/></svg>';
let products = [], by = {}, saved = load('aol-saved', []), bag = load('aol-bag', []), useCode = load('aol-code', false);
let shown = 24, sort = 'featured', term = '', picked = {}, installEvent = null;
const liveDone = new Set(), now = h => A.renamed?.[h] || h;
saved = [...new Set(saved.map(now))]; bag = bag.map(x => ({ ...x, h: now(x.h) }));

/* ---------- helpers ---------- */
const pic = (p, w = 500, n = 0) => {
  const f = p.i[n]; if (!f) return '';
  if (A.preview) return A.preview[p.h] || '';
  const u = f.startsWith('http') ? f : A.images + f;
  return u + (u.includes('?') ? '&' : '?') + 'width=' + w;
};
const range = p => { const x = p.v.length ? p.v.map(v => v[2]) : p.r; return [Math.min(...x), Math.max(...x)] };
const inStock = p => !p.v.length || p.v.some(v => v[4]);
const wasPrice = p => { const m = range(p)[0], v = p.v.find(v => v[2] === m); return v && v[3] > m ? v[3] : 0 };
const priceHTML = p => { const [a, b] = range(p), w = wasPrice(p); return (w ? `<s>${money(w)}</s>` : '') + (a < b ? 'From ' : '') + money(a) + ' USD' };
const heart = h => `<button class="heart" data-save="${esc(h)}" aria-pressed="${saved.includes(h)}" aria-label="Save ${esc(by[h].t)}">${HEART}</button>`;
const card = p => `<article class="card"><a href="#p-${esc(p.h)}"><span class="pic"><img src="${esc(pic(p))}" alt="" loading="lazy">${
  !inStock(p) ? '<span class="tag out">Sold out</span>' : wasPrice(p) ? '<span class="tag">Sale</span>' : ''}</span><h3>${esc(p.t)}</h3><p>${priceHTML(p)}</p></a>${heart(p.h)}</article>`;
const rank = (c, p) => { const n = (A.order[c] || []).indexOf(p.h); return n < 0 ? 999 : n };
const from = c => products.filter(p => p.c.includes(c)).sort((a, b) => inStock(b) - inStock(a) || rank(c, a) - rank(c, b));
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2000) };
const badge = () => { const n = bag.reduce((s, x) => s + x.q, 0);
  document.querySelectorAll('.count').forEach(e => { e.hidden = !n; e.textContent = n }) };

/* ---------- live store data (Shopify Storefront API) ---------- */
async function gql(query, variables) {
  const r = await fetch(A.api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query, variables }) });
  if (!r.ok) throw new Error(r.status);
  const j = await r.json(); if (j.errors) throw new Error(j.errors[0].message); return j.data;
}
const idOf = gid => gid.split('/').pop();
async function liveCollection(c) {
  if (A.preview || liveDone.has(c)) return; liveDone.add(c);
  const d = await gql(`query($c:String!){collection(handle:$c){title order:products(first:60,sortKey:COLLECTION_DEFAULT){nodes{handle}} products(first:60,sortKey:CREATED,reverse:true){nodes{handle title productType createdAt availableForSale featuredImage{url} priceRange{minVariantPrice{amount} maxVariantPrice{amount}}}}}}`, { c });
  let added = rename(c, d.collection?.title);
  for (const n of d.collection?.products.nodes || []) {
    const p = by[n.handle], r = [+n.priceRange.minVariantPrice.amount, +n.priceRange.maxVariantPrice.amount];
    if (p) { if (p.t !== n.title) { p.t = n.title; added++ } if (!p.c.includes(c)) { p.c.push(c); added++ } continue }
    const q = { h: n.handle, t: n.title, k: n.productType, d: n.createdAt.slice(0, 10), b: '', i: n.featuredImage ? [n.featuredImage.url] : [], o: [], v: [], r, c: [c] };
    by[q.h] = q; products.unshift(q); added++;
  }
  const order = (d.collection?.order.nodes || []).map(n => n.handle);
  if (order.length && order.join() !== (A.order[c] || []).join()) { A.order[c] = order; added++ }
  if (added) refresh();
}
// Keep artwork names in step with the collection titles in Shopify
function rename(c, title) { const a = A.artworks.find(a => a[0] === c); if (!a || !title || a[1] === title) return 0; a[1] = title; return 1 }
async function liveArtworks() {
  if (A.preview || liveDone.has('artworks')) return; liveDone.add('artworks');
  const d = await gql(`{${A.artworks.map((a, n) => `a${n}:collection(handle:${JSON.stringify(a[0])}){title image{url}}`).join(' ')}}`);
  const changed = A.artworks.map((a, n) => { const c = d[`a${n}`], u = c?.image?.url, photo = u && u.includes('?') && u !== a[4]; if (photo) a[4] = u; return rename(a[0], c?.title) || photo });
  if (changed.some(Boolean) && last === 'home') refresh();
}
async function liveProduct(h) {
  if (A.preview || liveDone.has('p:' + h)) return; liveDone.add('p:' + h);
  const { product: n } = await gql(`query($h:String!){product(handle:$h){title description productType createdAt options{name} images(first:8){nodes{url}} variants(first:100){nodes{id title availableForSale price{amount} compareAtPrice{amount}}}}}`, { h });
  if (!n) return;
  const p = by[h] || (products.unshift(by[h] = { h, c: [] }), by[h]);
  Object.assign(p, { t: n.title, b: n.description, k: n.productType, d: n.createdAt.slice(0, 10), i: n.images.nodes.map(x => x.url), o: n.options.map(o => o.name),
    v: n.variants.nodes.map(v => [idOf(v.id), v.title, +v.price.amount, +(v.compareAtPrice?.amount || 0), +v.availableForSale]) });
  if (location.hash === '#p-' + h) refresh();
}
const quiet = f => f.catch(() => {}); // offline or blocked: the built-in catalog keeps working

/* ---------- screens ---------- */
const file = (f, w) => A.images + f + '?width=' + w;
const paras = l => l.map(t => `<p>${t}</p>`).join(''); // website wording from config.js, which may hold bold text and links
const out = (t, u, c = '') => `<a${c && ` class="${c}"`} href="${u}" target="_blank" rel="noopener">${t}</a>`;
const dropCard = p => card(p).replace('</p></a>', '</p><span class="pick">Choose options</span></a>');
function home() {
  const H = A.hero, M = A.motion, T = A.artist, drop = from('new-arrivals').slice(0, 8);
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  view.innerHTML = `<a class="hero" href="#p-${esc(H.product)}"><img src="${file(H.image, 1000)}" alt="${esc(H.alt)}"><div><h1>${esc(H.title)}</h1><p>${esc(H.text)}</p><span class="btn">${esc(H.button)}</span></div></a>
  <div class="wrap"><section class="drop"><h2>The New Drop</h2><div class="rail">${drop.map(dropCard).join('')}</div><a class="all" href="#c-new-arrivals">View all</a></section></div>
  ${by[M.product] ? `<section class="duo trio"><div class="film"><video id="film" src="${M.video}" poster="${file(M.poster, 800)}" muted loop playsinline preload="none" aria-label="${esc(M.title)}"></video><button id="play" aria-label="Play video"></button></div><img src="${file(M.image, 800)}" alt="${esc(M.imageAlt)}" loading="lazy"><div><h2>${esc(M.title)}</h2><p>${esc(M.text)}</p><a class="btn" href="#p-${esc(M.product)}">${esc(M.button)}</a></div></section>` : ''}
  <div class="wrap">
  <section><h2>${esc(A.looks.title)}</h2><div class="looks">${A.looks.items.filter(l => by[l[0]]).map(([h, f, alt, name]) => `<a href="#p-${h}"><img src="${file(f, 800)}" alt="${esc(alt)}" loading="lazy"><h3>${esc(name || by[h].t)}</h3><p>${priceHTML(by[h])}</p></a>`).join('')}</div><p class="note">${esc(A.looks.note)}</p></section>
  <section class="say"><h2>Let customers speak for us</h2>${out('Read our reviews', A.store, 'btn ghost')}</section>
  <section class="say"><h2>${esc(A.about.title)}</h2>${paras(A.about.paragraphs)}<a class="btn" href="#c-best-sellers">${esc(A.about.button)}</a></section>
  <section><h2>Shop by Artwork</h2><div class="art">${A.homeArt.map(h => A.artworks.find(a => a[0] === h)).filter(a => a && from(a[0]).length).map(([h, t, s, x, own]) => `<a href="#c-${h}"><img src="${esc(own ? own + '&width=600' : pic(by[x] || from(h)[0]))}" alt="" loading="lazy"><h3>${esc(t)} ${ARROW}</h3></a>`).join('')}</div></section>
  </div>
  <section class="duo artist"><img src="${file(T.image, 1000)}" alt="${esc(T.alt)}" loading="lazy"><div><p class="over">${esc(T.caption)}</p><h2>${esc(T.title)}</h2>${paras(T.paragraphs)}<a class="btn" href="#shop">${esc(T.button)}</a></div></section>
  <div class="wrap"><section class="say follow"><h2>${esc(A.follow.title)}</h2><p>${A.follow.text}</p>${A.follow.buttons.map(([t, u], n) => out(esc(t), u, 'btn wide' + (n ? ' line' : ''))).join('')}</section>
  ${installed ? '' : `<section class="keep"><h2>Keep it on your phone</h2>${installEvent ? '<p>Add the app to your home screen in one tap.</p><button class="btn" id="install">Install the app</button>' : '<p>Add The Art of Lines to your home screen:</p><ol><li>Android: in Chrome, tap the ⋮ menu, scroll down, then tap Install and create shortcut (or Add to Home screen). Choose Install.</li><li>iPhone: in Safari, tap Share, scroll down, then tap Add to Home Screen.</li></ol>'}</section>`}</div>
  <div class="marquee"><div>${`<span>${esc(A.marquee)}</span>`.repeat(10)}</div></div>`;
  film(); quiet(liveArtworks()); quiet(liveCollection('new-arrivals'));
}
/* The video loads and plays only while it is on screen, and never by itself for people who turn motion off */
let filmPaused = matchMedia('(prefers-reduced-motion: reduce)').matches, seen;
function film() {
  const v = $('#film'), b = $('#play'); seen?.disconnect(); if (!v) return;
  const label = () => { b.textContent = v.paused ? 'Play' : 'Pause'; b.setAttribute('aria-label', (v.paused ? 'Play' : 'Pause') + ' video') };
  v.muted = true; v.onplay = v.onpause = label; label();
  b.onclick = () => { filmPaused = !v.paused; v.paused ? v.play().catch(() => {}) : v.pause() };
  seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); else if (!filmPaused) v.play().catch(() => {}) }, { threshold: .3 }); seen.observe(v);
}
const has = m => from(m[0]).length;
const group = c => A.menu.find(m => m[0] === c || m[2]?.some(x => x[0] === c));
const chip = (cur, h, t) => `<a href="#${h ? 'c-' + h : 'shop'}"${h === cur ? ' aria-current="true"' : ''}>${esc(t)}</a>`;
/* Inside Women, Men or Home & Living the row shows that group's categories; otherwise the main ones */
const chips = cur => { const g = group(cur);
  return `<div class="chips">${chip(cur, '', 'Everything')}${(g?.[2] ? [[g[0], 'All ' + g[1]], ...g[2]] : A.menu).filter(has).map(m => chip(cur, m[0], m[1])).join('')}</div>` };
function menu() {
  const row = (h, t) => `<a href="#c-${h}">${esc(t)}</a>`;
  const fold = (t, inner) => `<details name="menu"><summary>${esc(t)}</summary><div>${inner}</div></details>`;
  view.innerHTML = `<nav class="wrap menu" aria-label="Categories"><h1 class="title">Menu</h1>
  ${A.menu.filter(has).map(([h, t, sub]) => sub ? fold(t, row(h, 'All ' + t) + sub.filter(has).map(m => row(...m)).join('')) : row(h, t)).join('')}
  ${fold('Shop by Artwork', A.artworks.filter(has).map(a => row(a[0], a[1])).join(''))}
  ${fold('The Artist', A.artistLinks.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(''))}</nav>`;
}
function sorted(list) {
  const lo = p => range(p)[0];
  if (sort === 'new') list = [...list].sort((a, b) => b.d.localeCompare(a.d));
  if (sort === 'low') list = [...list].sort((a, b) => lo(a) - lo(b));
  if (sort === 'high') list = [...list].sort((a, b) => lo(b) - lo(a));
  return list;
}
const listing = (list) => { const l = sorted(list); return `<div class="bar"><span>${l.length} ${l.length === 1 ? 'piece' : 'pieces'}</span><select id="sort" aria-label="Sort">${[['featured', 'Featured'], ['new', 'Newest'], ['low', 'Price: low to high'], ['high', 'Price: high to low']].map(([v, t]) => `<option value="${v}"${v === sort ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div class="grid">${l.slice(0, shown).map(card).join('')}</div>${l.length > shown ? '<button class="btn ghost more" id="more">Show more</button>' : ''}` };
function shop(c) {
  const art = A.artworks.find(a => a[0] === c), g = group(c), sub = g?.[0] !== c && g?.[2]?.find(m => m[0] === c);
  const name = art?.[1] || (sub ? (/men$/i.test(g[1]) ? g[1] + '’s ' : '') + sub[1] : g?.[1]) || 'Shop';
  const list = c ? from(c) : [...products].sort((a, b) => inStock(b) - inStock(a));
  view.innerHTML = `<div class="wrap"><h1 class="title">${esc(name)}</h1>${art ? `<p class="sub">${esc(art[2])}</p>` : ''}${chips(c || '')}${listing(list)}</div>`;
  const at = $('.chips [aria-current]'); if (at) at.parentNode.scrollLeft = at.offsetLeft - 16;
  if (c) quiet(liveCollection(c));
}
function search() {
  view.innerHTML = `<div class="wrap"><h1 class="title">Search</h1><input class="find" id="find" type="search" placeholder="Hoodie, Orbit, socks…" aria-label="Search products" value="${esc(term)}" autocomplete="off"><div id="hits" style="padding-top:18px"></div></div>`;
  hits(); $('#find').focus();
}
function hits() {
  const w = term.toLowerCase().split(/\s+/).filter(Boolean);
  const l = w.length ? products.filter(p => { const s = (p.t + ' ' + p.k + ' ' + p.c.filter(c => c !== 'bags-hats').join(' ')).toLowerCase(); return w.every(x => s.includes(x) || (x.length > 3 && x.endsWith('s') && s.includes(x.slice(0, -1)))) }).sort((a, b) => inStock(b) - inStock(a)) : [];
  $('#hits').innerHTML = !w.length ? `<p class="sub" style="margin-top:0">Popular right now</p><div class="grid">${from('best-sellers').slice(0, 8).map(card).join('')}</div>` : l.length ? listing(l) : `<p class="empty">Nothing matches “${esc(term)}”. Try a product type, like “tee” or “bag”.</p>`;
}
function savedView() {
  const l = saved.map(h => by[h]).filter(Boolean);
  view.innerHTML = l.length ? `<div class="wrap"><h1 class="title">Saved</h1><div class="grid">${l.map(card).join('')}</div></div>` : `<div class="empty"><h1>Nothing saved yet</h1><p>Tap the heart on any piece to keep it here.</p><a class="btn" href="#shop">Browse the shop</a></div>`;
}
/* Shopify joins option values with " / ", e.g. "L / Black" */
const parts = v => v[1].split(' / ');
function product(h) {
  const p = by[h];
  if (!p) { view.innerHTML = '<div class="empty"><h1>Piece not found</h1><p>It may have left the shop.</p><a class="btn" href="#shop">Browse the shop</a></div>'; quiet(liveProduct(h)); return }
  const multi = p.v.length > 1 && p.v.every(v => parts(v).length === p.o.length);
  const vals = p.o.map((_, n) => [...new Set(p.v.map(v => parts(v)[n]))]);
  const sel = picked[h] ||= vals.map(x => x.length === 1 ? x[0] : null);
  while (sel.length < vals.length) sel.push(vals[sel.length].length === 1 ? vals[sel.length][0] : null);
  const v = p.v.length === 1 ? p.v[0] : multi ? p.v.find(v => parts(v).every((x, n) => x === sel[n])) : p.v.find(v => v[1] === sel.one);
  const need = multi ? p.o.find((_, n) => sel[n] == null) : null;
  const imgs = p.i.map((_, n) => pic(p, 1000, n)).slice(0, A.preview ? 1 : 8);
  const can = n => x => p.v.some(v => v[4] && parts(v).every((y, m) => m === n ? y === x : sel[m] == null || sel[m] === y));
  const optsHTML = multi ? p.o.map((o, n) => vals[n].length < 2 ? '' : `<fieldset><legend>${esc(o)}</legend><div class="opts">${vals[n].map(x => `<button data-opt="${n}" data-val="${esc(x)}" aria-pressed="${sel[n] === x}"${can(n)(x) ? '' : ' class="no"'}>${esc(x)}</button>`).join('')}</div></fieldset>`).join('')
    : p.v.length > 1 ? `<fieldset><legend>Choose one</legend><div class="opts">${p.v.map(v => `<button data-opt="one" data-val="${esc(v[1])}" aria-pressed="${sel.one === v[1]}"${v[4] ? '' : ' class="no"'}>${esc(v[1])}</button>`).join('')}</div></fieldset>` : '';
  const label = !p.v.length ? 'Loading…' : !inStock(p) ? 'Sold out' : v ? (v[4] ? `Add to bag · ${money(v[2])}` : 'Sold out in this option') : need ? `Choose ${need.toLowerCase()}` : p.v.length > 1 ? 'Choose an option' : 'Not available';
  const more = p.c.filter(c => A.artworks.some(a => a[0] === c)).flatMap(from).concat(products.filter(q => q.k === p.k && inStock(q))).filter((q, n, a) => q.h !== h && a.indexOf(q) === n).slice(0, 8);
  const sy = scrollY, gx = $('.gal')?.dataset.h === h ? $('.gal').scrollLeft : 0;
  view.innerHTML = `<div class="pdp"><div><div class="gal" data-h="${esc(h)}" tabindex="0" aria-label="Photos">${imgs.map((s, n) => `<img src="${esc(s)}" alt="${esc(p.t)}, view ${n + 1}">`).join('')}</div>${imgs.length > 1 ? `<div class="dots">Swipe for ${imgs.length} photos</div>` : ''}</div>
  <div class="info"><p class="over">The Art of Lines</p><h1>${esc(p.t)}</h1><p class="price">${v ? (v[3] > v[2] ? `<s>${money(v[3])}</s>` : '') + money(v[2]) + ' USD' : priceHTML(p)}</p>${optsHTML}
  <div class="buy"><button class="btn" id="add" data-id="${v ? v[0] : ''}"${v && v[4] ? '' : ' disabled'}>${esc(label)}</button>${heart(h)}</div>
  <p class="note">Printed to order just for you. <a class="under" href="${A.store}/products/${esc(h)}" target="_blank" rel="noopener">Size chart and full details</a></p>
  <p class="note"><b>Delivery:</b> Many pieces arrive in 7 to 10 days. Some can take up to 4 weeks. <a class="under" href="${A.store}/policies/shipping-policy" target="_blank" rel="noopener">Shipping details</a></p>
  <p class="note"><b>30-day refunds:</b> No need to send it back. Sale items excluded. <a class="under" href="${A.store}/policies/refund-policy" target="_blank" rel="noopener">Refund policy</a></p>
  ${p.b ? `<p class="desc">${esc(p.b)}</p>` : ''}</div></div>
  ${(A.worn[h] || A.wornVideo[h]) && !A.preview ? `<div class="wrap"><section><h2>See it worn</h2><div class="looks">${A.wornVideo[h] ? `<video src="${A.wornVideo[h][0]}" poster="${file(A.wornVideo[h][1], 800)}" controls muted loop playsinline preload="none" aria-label="${esc(p.t)} video"></video>` : ''}${(A.worn[h] || []).map((f, n) => `<img src="${file(f, 800)}" alt="${esc(p.t)} worn by a model, photo ${n + 1}" loading="lazy">`).join('')}</div><p class="note">${esc(A.looks.note)}</p></section></div>` : ''}
  ${more.length ? `<div class="wrap"><section><h2>YOU MAY ALSO LIKE</h2><div class="rail">${more.map(card).join('')}</div></section></div>` : ''}`;
  if (gx) $('.gal').scrollLeft = gx; if (sy) scrollTo(0, sy);
  quiet(liveProduct(h));
}
function bagView() {
  const l = bag.map(x => { const p = by[x.h], v = p?.v.find(v => String(v[0]) === String(x.id)); return p && v && { ...x, p, v } }).filter(Boolean);
  if (!l.length) { view.innerHTML = '<div class="empty"><h1>Your bag is empty</h1><p>Find a piece that feels like you.</p><a class="btn" href="#c-new-arrivals">See the new drop</a></div>'; return }
  const sub = l.reduce((s, x) => s + x.q * x.v[2], 0), left = A.freeShipping - sub;
  const url = `${A.store}/cart/${l.map(x => x.v[0] + ':' + x.q).join(',')}${useCode ? '?discount=' + encodeURIComponent(A.welcomeCode) : ''}`;
  view.innerHTML = `<div class="wrap bagbox"><h1 class="title">Bag</h1>
  ${useCode ? '' : `<div class="ship">${left > 0 ? `${money(left)} away from free US shipping` : 'Over the free US shipping mark'}<i><i style="width:${Math.min(100, sub / A.freeShipping * 100)}%"></i></i></div>`}
  ${l.map(x => `<div class="row"><a href="#p-${esc(x.h)}"><img src="${esc(pic(x.p, 300))}" alt=""></a><div><h3>${esc(x.p.t)}</h3><p>${x.v[1] === 'Default Title' ? '' : esc(x.v[1])}</p><div class="qty"><button data-q="-1" data-id="${x.id}" aria-label="One less ${esc(x.p.t)}">−</button><span>${x.q}</span><button data-q="1" data-id="${x.id}" aria-label="One more ${esc(x.p.t)}">+</button></div></div><strong>${money(x.q * x.v[2])}</strong></div>`).join('')}
  <div class="sum"><label><input type="checkbox" id="code"${useCode ? ' checked' : ''}>First order? Apply ${esc(A.welcomeCode)}</label>
  <div class="total"><span>Subtotal</span><span>${money(sub)}</span></div><a class="btn wide" id="checkout" href="${esc(url)}" target="_blank" rel="noopener">Check out</a>
  <p class="note">You pay on The Art of Lines’ secure Shopify checkout. Shipping, tax and any code are worked out there.</p></div></div>`;
}

/* ---------- top bar and bottom of every screen, as on the website ---------- */
const ICONS = { Instagram: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><path d="M16.600 7.400h.01"/>', TikTok: '<path d="M13 4v11.200a3.300 3.300 0 1 1-3.300-3.300M13 4c.3 2.700 2 4.300 4.700 4.500"/>', X: '<path d="m5 5 14 14M19 5 5 19"/>' };
function frame() {
  let n = 0, timer; const box = $('#announce'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = d => { n = (n + d + A.announce.length) % A.announce.length; const [t, u] = A.announce[n]; $('#say').innerHTML = u ? `<a href="${u}">${esc(t)} ${ARROW}</a>` : esc(t) };
  const run = () => { clearInterval(timer); if (!still) timer = setInterval(() => box.matches(':hover,:focus-within') || show(1), 5000) };
  box.onclick = e => { const b = e.target.closest('button'); if (b) { show(+b.dataset.step); run() } };
  show(0); run();
  $('#end').innerHTML = `<section class="join"><h2>${esc(A.join.title)}</h2><p>${A.join.text}</p>
  <form action="${A.store}/contact#contact_form" method="post" target="_blank" accept-charset="UTF-8"><input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="contact[tags]" value="newsletter"><input type="email" name="contact[email]" placeholder="Email" aria-label="Email" autocomplete="email" autocapitalize="off" required><button aria-label="Subscribe">${ARROW}</button></form></section>
  <div class="foot"><img src="${file(A.footer.logo, 800)}" alt="The Art of Lines" width="1581" height="613" loading="lazy"><p>${esc(A.footer.text)}</p><p>${esc(A.footer.sign)}</p>
  <div class="social">${A.social.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}"><svg viewBox="0 0 24 24">${ICONS[t]}</svg></a>`).join('')}</div>
  <nav aria-label="Help">${A.links.map(([t, u]) => out(t, u)).join('')}</nav><p class="legal">© ${new Date().getFullYear()}, The Art of Lines ${A.legal.map(([t, u]) => out(t, u)).join(' ')}</p></div>`;
}

/* ---------- routing ---------- */
let last = '';
function refresh() {
  const old = location.hash.slice(3), to = location.hash.startsWith('#c-') && A.moved?.[old];
  if (to) history.replaceState(null, '', '#c-' + to);
  if (location.hash.startsWith('#p-') && now(old) !== old) history.replaceState(null, '', '#p-' + now(old));
  const r = location.hash.slice(1) || 'home', moved = r !== last;
  if (moved) { shown = 24; sort = 'featured'; if (last) scrollTo(0, 0); last = r }
  if (r.startsWith('p-')) product(r.slice(2)); else if (r.startsWith('c-')) shop(r.slice(2));
  else ({ shop, search, menu, saved: savedView, bag: bagView }[r] || home)();
  if (moved && scrollY) scrollTo(0, 0);
  const tab = r.startsWith('p-') || r.startsWith('c-') || r === 'search' ? 'shop' : r;
  document.querySelectorAll('.tabs a').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = (r.startsWith('p-') && by[r.slice(2)] ? by[r.slice(2)].t + ' | ' : '') + 'The Art of Lines';
  $('#menuOpen').setAttribute('aria-expanded', r === 'menu');
  badge();
}
addEventListener('hashchange', refresh); frame();
$('#searchOpen').onclick = () => location.hash = 'search';
$('#menuOpen').onclick = () => { last === 'menu' ? (history.length > 1 ? history.back() : location.hash = 'home') : location.hash = 'menu' };
view.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.save) { const h = b.dataset.save, on = saved.includes(h); saved = on ? saved.filter(x => x !== h) : [h, ...saved]; keep('aol-saved', saved);
    document.querySelectorAll(`[data-save="${CSS.escape(h)}"]`).forEach(x => x.setAttribute('aria-pressed', !on)); toast(on ? 'Removed from saved' : 'Saved'); if (last === 'saved') savedView() }
  else if (b.dataset.opt) { const h = last.slice(2), k = b.dataset.opt, val = b.dataset.val; picked[h][k] = picked[h][k] === val ? null : val; product(h); view.querySelectorAll('[data-opt]').forEach(x => x.dataset.opt === k && x.dataset.val === val && x.focus({ preventScroll: true })) }
  else if (b.id === 'add') { const h = last.slice(2), id = b.dataset.id, x = bag.find(x => x.id === id); x ? x.q++ : bag.push({ h, id, q: 1 }); keep('aol-bag', bag); badge(); toast('Added to your bag') }
  else if (b.dataset.q) { const x = bag.find(x => x.id === b.dataset.id); x.q += +b.dataset.q; bag = bag.filter(x => x.q > 0); keep('aol-bag', bag); bagView(); badge() }
  else if (b.id === 'more') { shown += 24; last === 'search' ? hits() : refresh() }
  else if (b.id === 'install' && installEvent) { installEvent.prompt(); installEvent = null }
});
view.addEventListener('change', e => {
  if (e.target.id === 'sort') { sort = e.target.value; last === 'search' ? hits() : refresh() }
  if (e.target.id === 'code') { useCode = e.target.checked; keep('aol-code', useCode); bagView() }
});
view.addEventListener('input', e => { if (e.target.id === 'find') { term = e.target.value; shown = 24; hits() } });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; if (last === 'home') home() });

fetch('catalog.json').then(r => r.json()).then(d => { products = d; d.forEach(p => by[p.h] = p); refresh() })
  .catch(() => { view.innerHTML = `<div class="empty"><h1>Couldn’t load the shop</h1><p>Check your connection and try again.</p><a class="btn" href="${A.store}">Open the website</a></div>` });
if ('serviceWorker' in navigator && !A.preview) navigator.serviceWorker.register('sw.js').catch(() => {});
}
