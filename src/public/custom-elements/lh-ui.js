// Love Hampers Boutique: custom design as one Wix custom element.
// Tag: <lh-ui>. Page code sets view="header|footer|home|shop|builder" and data='{...}' (JSON).
// The element sends a single 'lh' CustomEvent; page code (public/lh-store.js) handles it.

const BRAND = '#A37F2C';
const PINK = '#F8D9E1';
const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap';
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Brand logo (round rose-gold badge) from the site's Media Manager.
const LOGO_ID = '1aafce_2b8bbffafde940b7a4db3990dfe71ff4~mv2.png';
const LOGO_URL = (w) => `https://static.wixstatic.com/media/${LOGO_ID}/v1/crop/x_46,y_43,w_1153,h_1153/fill/w_${w},h_${w},q_95/logo.png`; // cropped to the ring: no white square edge
const LOGO = `<img class="logo" alt="Love Hampers Boutique" width="56" height="56" decoding="async" fetchpriority="high" src="${LOGO_URL(168)}" srcset="${LOGO_URL(120)} 1x, ${LOGO_URL(240)} 2x, ${LOGO_URL(330)} 3x">`;
const gbp = (n) => '£' + Number(n || 0).toFixed(2);
const img = (ref, w, h) => (!ref ? '' : /^https?:/.test(ref) ? ref
  : `https://static.wixstatic.com/media/${ref}/v1/fill/w_${w},h_${h},al_c,q_80,enc_auto/p.jpg`);

const ICON = {
  bag: '<svg class="ico" viewBox="0 0 18 18"><path d="M3 6h12l-1 10.5H4L3 6z"/><path d="M6.5 6V4.5a2.5 2.5 0 015 0V6"/></svg>',
  burger: '<svg class="ico" viewBox="0 0 18 18"><path d="M2 5h14M2 9h14M2 13h14"/></svg>',
  ok: '<svg class="ok" viewBox="0 0 14 14"><path d="M2 7.5l3.2 3L12 3.5"/></svg>',
  arrow: '<svg class="go" viewBox="0 0 22 22"><path d="M3 11h15M13 6l5 5-5 5"/></svg>',
  prev: '<svg viewBox="0 0 18 18"><path d="M11 3L5 9l6 6"/></svg>',
  next: '<svg viewBox="0 0 18 18"><path d="M7 3l6 6-6 6"/></svg>',
  globe: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5"/><path d="M1.5 10h17M10 1.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5M10 1.5C7.6 3.8 6.4 6.6 6.4 10s1.2 6.2 3.6 8.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pause: '<svg viewBox="0 0 18 18"><path d="M6 4v10M12 4v10"/></svg>',
  play: '<svg viewBox="0 0 18 18"><path d="M6 3.5l8 5.5-8 5.5z"/></svg>',
  warn: '<svg viewBox="0 0 24 24"><path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg>',
};

// Store photos used until the live catalogue arrives (so the hero paints instantly).
const DEFAULT_IMG = {
  hero: '1aafce_fc017ecde497418fb7762740a316cee9~mv2.jpeg',
};
// Home slideshow: white-background bouquet photos only, each cropped to the bouquet: [product slug, name, photo, x, y, w, h].
// Photos are pinned here (not read from the catalogue) so a non-white photo can never slip in.
const SHOWCASE = [
  ['heart-of-gold-scented-eternal-50-rose-bouquet', 'Heart of Gold Eternal Roses', '1aafce_0670bec5af1845c8a14f570a4ea2b99c~mv2.png', 3, 42, 1226, 1207],
  ['ruby-red-scented-50-eternal-rose-bouquet', 'Ruby Red Eternal Roses', '1aafce_3d74c1bebe014c078325940f1e918906~mv2.png', 39, 69, 1173, 1142],
  ['pretty-in-pink-chocolate-bouquet', 'Pretty in Pink Chocolate', '1aafce_e7068b8313d44b7d976378078150e472~mv2.png', 14, 136, 1063, 1204],
  ['baby-blue-scented-eternal-rose-bouquet', 'Baby Blue Eternal Roses', '1aafce_f4d28381b0424ad48d96e0932673cb07~mv2.png', 30, 20, 1200, 1210],
  ['pure-royalty-chocolate-bouquet', 'Pure Royalty Chocolate', '1aafce_d573d5eeffdf4dd4a10e5820442a5d34~mv2.jpg', 170, 88, 859, 1023],
  ['pretty-girl-bouquet', 'Pretty Girl', '1aafce_406eadb5232a4e208ed1526a577161a6~mv2.png', 0, 2, 1180, 1313],
  ['valentines-day-chocolate-bouquet', 'Red Roses Chocolate', '1aafce_f66566311a3b41228c6a1b87b283a522~mv2.jpg', 88, 166, 1024, 865],
  ['pretty-in-pink-50-scented-eternal-rose-bouquet', 'Pretty in Pink Eternal Roses', '1aafce_fb910695c4044c4caa8b9e32f4473ba3~mv2.png', 0, 113, 1190, 1041],
  ['101-forever-roses-with-sparkly-crown-luxury-pink-rose-bouquet', '101 Forever Roses', '1aafce_c8ba12b1a1bc45d681f3a2cb61e4d0f9~mv2.jpg', 92, 175, 1018, 852],
  ['pretty-in-pink-scented-eternal-rose-bouquet', 'Pretty in Pink Scented Roses', '1aafce_b57013dec4da42799eb4163dda85483d~mv2.png', 19, 131, 1067, 1188],
  ['pink-rose-fererro-rocher-chocolate-bouquet', 'Heart of Gold Ferrero Rocher', '1aafce_323b1ed2b3d64a7c9e39ecc01fe0d1e3~mv2.jpg', 88, 270, 1024, 661],
];
// Product descriptions come back as HTML; show them as plain text.
const plainText = (html) => {
  const d = document.createElement('div');
  d.innerHTML = String(html || '').replace(/<\/(p|div|li|h\d)>/gi, ' ').replace(/<br\s*\/?>/gi, ' ');
  return (d.textContent || '').replace(/\s+/g, ' ').trim();
};
// Shimmering placeholders shown while live data loads (never an empty or "Loading…" box).
const SKEL_CARDS = Array.from({ length: 10 }, () => '<article class="card sk"><span class="well"></span><div class="body"><i class="skl"></i><i class="skl short"></i><i class="skl btn"></i></div></article>').join('');
const SKEL_PDP = `<div class="view pdp"><div class="wrap"><div class="pg">
  <div class="gallery"><div class="thumbs"></div><div class="stage sk"></div></div>
  <div class="info"><i class="skl short"></i><i class="skl tall"></i><i class="skl"></i><i class="skl"></i><i class="skl short"></i>
  <i class="skl chips"></i><i class="skl chips"></i><i class="skl chips"></i><i class="skl btn wide"></i></div></div></div></div>`;
const isHomePath = () => (location.pathname || '').replace(/\/+$/, '') === '';
const GROUPS = [['bouquets', 'Bouquets'], ['candles', 'Candles'], ['hampers', 'Hampers']];
const DEFAULT_ROUTES = { home: '/', shop: '/shop-1', create: '/create-your-own' };

/* ------------------------------------------------------------------ styles */
const CSS = `
:host{display:block;width:100%;overflow:visible;
  --white:#fff;--brand:${BRAND};--brand-d:#86671f;--pink:${PINK};--pink-d:#f1c3d0;--ink:#1f1a1a;--muted:#6f6767;--line:#ebe6e6;--soft:#faf8f8;--cardbg:#f8f1f2;
  --ease:cubic-bezier(.4,0,.2,1);--ease-out:cubic-bezier(.2,0,.2,1);--ease-in:cubic-bezier(.4,0,1,1);--ease-back:cubic-bezier(.34,1.4,.64,1);
  --d-enter:500ms;--stagger:32ms;--max:1120px;--g:24px;
  font-family:"Poppins","Segoe UI",system-ui,sans-serif;color:var(--ink);font-size:15.5px;line-height:1.6;-webkit-font-smoothing:antialiased}
*,*::before,*::after{box-sizing:border-box}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none;cursor:pointer}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
:focus-visible{outline:2px solid var(--brand);outline-offset:3px}
h1,h2,h3,h4{font-family:inherit;color:var(--ink);font-weight:600}
.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--g)}
.ico{width:20px;height:20px;stroke:currentColor;stroke-width:1.4;fill:none;display:block}
.ul{position:relative;display:inline-block}
.ul::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform 260ms var(--ease)}
.ul:hover::after,.ul:focus-visible::after{transform:scaleX(1);transform-origin:left}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes rise{0%{opacity:0;transform:translate3d(-4px,16px,0)}55%{opacity:1;transform:translate3d(-2px,4px,0)}100%{opacity:1;transform:none}}
[data-r]{opacity:0;transform:translate3d(0,16px,0)}
[data-r].in{animation:rise var(--d-enter) var(--ease-out) both;animation-delay:calc(var(--i,0) * var(--stagger))}

/* buttons */
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 30px;border:1.5px solid var(--brand);background:var(--white);color:var(--ink);font-size:12.5px;letter-spacing:1.6px;text-transform:uppercase;font-weight:500;position:relative;overflow:hidden;isolation:isolate;transition:color 90ms var(--ease),transform 140ms var(--ease)}
.btn::before{content:"";position:absolute;inset:0;background:var(--brand);transform:scaleY(0);transform-origin:bottom;transition:transform 300ms var(--ease);z-index:-1}
.btn:hover{color:var(--white)}.btn:hover::before{transform:scaleY(1)}.btn:active{transform:scale(.97)}
.btn .ok{width:14px;height:14px;stroke:currentColor;stroke-width:1.6;fill:none;display:none}
.btn.done .ok{display:block}.btn.done .ok path{stroke-dasharray:20;stroke-dashoffset:20;animation:draw 420ms var(--ease-out) 80ms forwards}
.btn-solid{background:var(--pink);color:var(--ink);border-color:var(--pink)}.btn-solid::before{background:var(--brand)}.btn-solid:hover{border-color:var(--brand)}
.btn-light{background:var(--white);color:var(--ink);border-color:var(--white)}.btn-light:hover{color:var(--white);border-color:var(--brand)}

/* ---------- header ---------- */
.navwrap{padding:12px var(--g)}
/* Home: the pill floats over the hero (no space reserved in the Wix header) */
.navwrap.overlay{position:fixed;top:0;left:0;right:0;z-index:9999;padding-top:16px;pointer-events:none}
.navwrap.overlay .pill{pointer-events:auto}
.navwrap.overlay:not(.scrolled):not(.menu-open) .pill{background:rgba(255,255,255,.38);border-color:rgba(255,255,255,.55);-webkit-backdrop-filter:blur(10px) saturate(150%);backdrop-filter:blur(10px) saturate(150%)}
.pill{max-width:1180px;margin:0 auto;height:84px;padding:0 14px 0 8px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;position:relative;color:var(--ink);
  background:rgba(255,255,255,.92);border:1px solid var(--line);border-radius:999px;box-shadow:0 8px 30px rgba(0,0,0,0);
  transition:background 450ms var(--ease),border-color 450ms var(--ease),box-shadow 450ms var(--ease),-webkit-backdrop-filter 450ms var(--ease),backdrop-filter 450ms var(--ease)}
.scrolled .pill,.menu-open .pill{background:rgba(255,255,255,.62);border-color:rgba(255,255,255,.7);-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);box-shadow:0 8px 30px rgba(0,0,0,.08)}
.mark{justify-self:start;line-height:0;display:block}
.mark .logo{display:block;width:72px;height:72px;border-radius:50%;object-fit:cover;border:0;box-shadow:0 4px 14px rgba(163,127,44,.18);transition:transform 300ms var(--ease)}
.mark:hover .logo{transform:scale(1.04)}
.navwrap.scrolled .mark .logo{width:60px;height:60px}
.mark .logo{transition:transform 300ms var(--ease),width 300ms var(--ease),height 300ms var(--ease)}
.mark .w1{display:block;font-size:20px;letter-spacing:5px;font-weight:600;color:#000}
.mark .w2{display:block;font-size:8px;letter-spacing:3.2px;margin-top:5px;font-weight:500;color:var(--ink)}
.nav{display:flex;gap:34px;font-size:13px;font-weight:500;justify-self:center}
.tools{display:flex;align-items:center;gap:4px;justify-self:end}
.tools>button{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;transition:background 90ms var(--ease)}
.tools>button:hover{background:rgba(163,127,44,.08)}
.cart{position:relative}
.cart b{position:absolute;top:3px;right:1px;min-width:17px;height:17px;border-radius:9px;background:var(--brand);color:var(--white);font-size:9.5px;line-height:17px;text-align:center;font-weight:600;transform:scale(0);transition:transform 420ms var(--ease-back)}
.cart b.on{transform:scale(1)}
.cart b.pop{animation:pop 480ms var(--ease-back)}
@keyframes pop{40%{transform:scale(1.35)}100%{transform:scale(1)}}
.burger{display:none!important}
:host([view="header"]){position:relative;z-index:60}
:host([view="home"]),:host([view="shop"]),:host([view="builder"]),:host([view="product"]){background:#fff}
:host([view="footer"]){background:linear-gradient(#fff 0 50%,var(--pink) 50%)}
/* fixed, so the Wix header box can't clip it */
.menu{position:fixed;top:82px;left:var(--g);right:var(--g);z-index:9999;box-shadow:0 18px 40px rgba(0,0,0,.12);background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid var(--line);border-radius:28px;padding:20px 26px;display:flex;flex-direction:column;gap:16px;font-size:14.5px;font-weight:500;opacity:0;transform:translate3d(0,-8px,0);visibility:hidden;transition:opacity 260ms var(--ease-in),transform 260ms var(--ease-in),visibility 0s 260ms}
.menu.open{opacity:1;transform:none;visibility:visible;transition:opacity 380ms var(--ease-out),transform 380ms var(--ease-out)}
/* black navbar */
.pill{background:#000;border-color:#000;color:#fff}
.navwrap.overlay:not(.scrolled):not(.menu-open) .pill{background:rgba(0,0,0,.82);border-color:rgba(255,255,255,.12)}
.scrolled .pill,.menu-open .pill{background:rgba(0,0,0,.88);border-color:rgba(255,255,255,.12);box-shadow:0 8px 30px rgba(0,0,0,.25)}
.tools>button:hover{background:rgba(255,255,255,.14)}
.menu{background:rgba(0,0,0,.92);border-color:rgba(255,255,255,.12);color:#fff}

/* ---------- hero ---------- */
.hero{position:relative;height:100vh;height:100svh;min-height:600px;max-height:980px;overflow:hidden;background:#f3ecee}
.hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 4%}
.hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:34%;z-index:1;pointer-events:none;background:linear-gradient(to top,rgba(255,255,255,.85) 0%,rgba(255,255,255,.55) 45%,rgba(255,255,255,0) 100%)}
.hero .copy{position:absolute;left:0;right:0;bottom:clamp(56px,9vh,96px);z-index:2;text-align:center;padding:0 var(--g)}
.hero h1{color:var(--ink);text-shadow:0 1px 18px rgba(255,255,255,.7);font-size:clamp(26px,3.4vw,46px);line-height:1.1;margin:0 0 18px;letter-spacing:-.3px}
.hero h1 .ln{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em}
.hero h1 .ln>span{display:inline-block;transform:translate3d(0,105%,0)}
.ready .hero h1 .ln>span{transform:none;transition:transform 900ms var(--ease-out) 250ms}
.ready .hero h1 .ln:nth-child(2)>span{transition-delay:370ms}
.hero .htag{margin:0 0 22px;font-size:clamp(14px,1.4vw,18px);color:var(--ink);opacity:0;transition:opacity 600ms var(--ease-out) 550ms}
.ready .hero .htag{opacity:1}
.hero .acts{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;opacity:0;transform:translate3d(0,12px,0)}
.ready .hero .acts{opacity:1;transform:none;transition:opacity 600ms var(--ease-out) 650ms,transform 600ms var(--ease-out) 650ms}

/* ---------- bouquet slideshow ---------- */
.mq{--s:clamp(250px,26vw,400px);padding:80px 0 0;background:#fff}
.mq .wrap{max-width:1400px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px}
.mq h2{grid-column:2;text-align:center;font-size:clamp(25px,3.2vw,39.5px);line-height:1.15;margin:0}
.mq-ctl{display:flex;gap:8px;justify-self:end}
.mq-ctl button{width:44px;height:44px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;transition:background 200ms var(--ease),border-color 200ms var(--ease),color 200ms var(--ease)}
.mq-ctl button:hover{background:var(--brand);border-color:var(--brand);color:var(--white)}
.mq-ctl svg{display:block;width:18px;height:18px;stroke:currentColor;stroke-width:1.5;fill:none;stroke-linecap:round;stroke-linejoin:round}
.mq-ctl .i-play,.mq.paused .i-pause{display:none}.mq.paused .i-play{display:block}
.mq-view{overflow:hidden;margin-top:36px;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.mq-view.drag{cursor:grabbing}
.mq-track,.mq-set{display:flex;width:max-content}
.mq-track{will-change:transform}
.mq-item{display:block;width:var(--s);margin-right:clamp(28px,4vw,64px);text-align:center;-webkit-user-drag:none;-webkit-touch-callout:none}
.mq-item:focus-visible{outline-offset:-3px}
.mq-item img{width:100%;height:var(--s);object-fit:contain;object-position:50% 100%;filter:brightness(1.012);pointer-events:none;transition:transform 600ms var(--ease)}
.mq-item span{display:inline-block;margin:22px 0 6px;font-size:15px;font-weight:500;line-height:1.4;border-bottom:1px solid transparent;transition:border-color 260ms var(--ease)}
.mq-item:hover span{border-color:var(--brand)}
@media (hover:hover){.mq-item:hover img{transform:translate3d(0,-6px,0)}.mq-item img{margin-top:8px}}

/* ---------- product grid ---------- */
.coll{padding:96px 0 104px}
.coll .wrap{max-width:1400px}
.coll h2,.shop h1{text-align:center;font-size:clamp(29px,3.6vw,39.5px);margin:0 0 26px}
.tabs{display:flex;justify-content:center;gap:10px;margin:0 0 52px;flex-wrap:wrap}
.tab{font-size:12.5px;letter-spacing:1.4px;text-transform:uppercase;font-weight:500;color:var(--muted);padding:10px 22px;border:1px solid var(--line);border-radius:999px;position:relative;overflow:hidden;isolation:isolate;transition:color 300ms var(--ease),border-color 300ms var(--ease)}
.tab::before{content:"";position:absolute;inset:0;background:var(--brand);border-radius:inherit;transform:scale(.6);opacity:0;transition:transform 400ms var(--ease),opacity 300ms var(--ease);z-index:-1}
.tab:hover{color:var(--ink);border-color:var(--brand)}
.tab[aria-selected="true"]{color:var(--white);border-color:var(--brand)}
.tab[aria-selected="true"]::before{transform:none;opacity:1}
.tab-n{font-size:11px;opacity:.7;margin-left:2px}
.pgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:56px 20px;padding-top:8px;transition:opacity 200ms var(--ease)}
.pgrid.swap{opacity:0}
.card{position:relative;text-align:center;display:flex;flex-direction:column;height:100%}
.card .well{position:relative;z-index:2;display:block;width:78%;margin:0 auto -39%;aspect-ratio:1;border-radius:16px;overflow:hidden;background:#f3ecee;box-shadow:0 22px 34px -18px rgba(0,0,0,.22);transition:transform 450ms var(--ease)}
.card .well img{width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 450ms var(--ease-out)}
.card .well img.ok{opacity:1}
.noimg{display:grid;place-items:center;width:100%;height:100%;background:var(--cardbg);color:var(--ink);font-weight:600;letter-spacing:5px;font-size:16px}
.card:hover .well{transform:translate3d(0,-8px,0)}
.card .body{flex:1;display:flex;flex-direction:column;align-items:center;background:var(--cardbg);border-radius:20px;padding:calc(39% + 20px) 18px 26px;transition:background 400ms var(--ease)}
.card .body>.add,.card .body>.soldout{margin-top:auto}
.card .body>.skl.btn{margin-top:auto}
.qv{position:absolute;left:50%;bottom:12px;transform:translate3d(-50%,6px,0);opacity:0;background:var(--white);color:var(--ink);padding:7px 16px;border-radius:999px;font-size:11px;font-weight:500;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.1);transition:opacity 300ms var(--ease),transform 300ms var(--ease)}
.card:hover .qv,.well:focus-visible .qv{opacity:1;transform:translate3d(-50%,0,0)}
.card h3{color:var(--ink);font-size:14.5px;margin:0 0 6px;line-height:1.35;min-height:2.7em;display:flex;align-items:center;justify-content:center;width:100%;transition:color 400ms var(--ease)}
.card .pr{font-size:18px;color:var(--ink);font-weight:700;margin-bottom:16px;transition:color 400ms var(--ease)}
.card .pr s{font-size:12.5px;font-weight:500;opacity:.6;margin-left:6px}
.card .add{display:inline-flex;align-items:center;gap:8px;padding:10px 24px;border-radius:999px;border:1.5px solid var(--brand);color:var(--ink);font-size:11.5px;font-weight:600;letter-spacing:.4px;transition:background 300ms var(--ease),color 300ms var(--ease),border-color 300ms var(--ease),transform 140ms var(--ease)}
.card .add:active{transform:scale(.96)}
.card .add .ok{width:13px;height:13px;stroke:currentColor;stroke-width:1.8;fill:none;display:none}
.card .add.done .ok{display:block}
.card .add.done .ok path{stroke-dasharray:20;stroke-dashoffset:20;animation:draw 420ms var(--ease-out) 80ms forwards}
.card .add[aria-busy="true"]{opacity:.6;pointer-events:none}
.card:hover .body{background:var(--pink)}
.card:hover h3{color:var(--ink)}
.card:hover .pr{color:var(--ink)}
.card:hover .add{background:var(--white);border-color:var(--white);color:var(--ink)}
.soldout{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--muted)}
.cta{text-align:center;margin-top:60px}
.empty{grid-column:1/-1;text-align:center;color:var(--muted);padding:40px 0}

/* ---------- quick view ---------- */
dialog{border:0;padding:0;background:var(--white);color:var(--ink);max-width:840px;width:calc(100% - 48px);border-radius:10px;overflow:hidden}
dialog::backdrop{background:rgba(0,0,0,.45)}
dialog .in{display:grid;grid-template-columns:1fr 1fr}
dialog .dwell{aspect-ratio:1;background:#f3ecee;border-right:1px solid var(--line)}
dialog .dwell img{width:100%;height:100%;object-fit:cover}
dialog .d{padding:44px 40px;display:flex;flex-direction:column;justify-content:center}
dialog h3{font-size:27px;line-height:1.12;margin:0 0 12px}
dialog .pr{font-size:20px;color:var(--ink);font-weight:600;margin-bottom:28px}
dialog .x{position:absolute;top:14px;right:16px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:20px;line-height:1;transition:background 90ms,color 90ms}
dialog .x:hover{background:var(--brand);color:var(--white)}
dialog .acts{display:flex;flex-direction:column;align-items:flex-start;gap:18px}
dialog .more{font-size:12.5px;letter-spacing:1.2px;text-transform:uppercase;font-weight:500;color:var(--ink)}
dialog[open]{animation:dlgIn 380ms var(--ease-out) both}
dialog.pick{max-width:460px;border-radius:22px;overflow:auto;max-height:calc(100% - 32px)}
.pick .pk{padding:30px 26px 26px}
.pick h3{font-size:19px;line-height:1.25;margin:0 36px 6px 0;color:var(--ink)}
.pick .pr{font-size:17px;font-weight:600;margin:0 0 18px}
.pick .pl{font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted);margin:0 0 10px;font-weight:500}
.pick .pgp{margin-bottom:16px}
.pick .pcs{display:grid;grid-template-columns:1fr;gap:8px}
.pick .pcb{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;padding:13px 16px;border:1px solid var(--line);border-radius:14px;font-size:14px;font-weight:500;background:var(--white);transition:border-color 120ms,background 120ms}
.pick .pcb em{font-style:normal;font-weight:600;white-space:nowrap}
.pick .pcb:hover{border-color:var(--brand)}
.pick .pcb[aria-pressed="true"]{border-color:var(--ink);background:var(--pink)}
.pick .pcb:disabled{opacity:.45;cursor:not-allowed;text-decoration:line-through}
.pick .btn.wide{width:100%;justify-content:center;margin-top:6px}
@media (max-width:520px){dialog.pick{width:calc(100% - 24px)}.pick .pk{padding:24px 18px 18px}}
@keyframes dlgIn{from{opacity:0;transform:translate3d(0,18px,0) scale(.985)}to{opacity:1;transform:none}}

/* ---------- shop ---------- */
.shop{padding:56px 0 104px}
.shop .wrap{max-width:1400px}
.shop h1{text-align:left;color:var(--ink);margin-bottom:28px}
.shop-bar{display:flex;align-items:center;justify-content:space-between;gap:20px 32px;flex-wrap:wrap;margin:0 0 56px;padding-bottom:22px;border-bottom:1px solid var(--line)}
.shop-bar .tabs{margin:0;justify-content:flex-start}
.shop-tools{display:flex;align-items:center;gap:22px}
.shop-n{font-size:13px;color:var(--muted);white-space:nowrap}
.sort{display:flex;align-items:center;gap:10px;font-size:13px}
.sort span{color:var(--muted)}
.sort select{font:inherit;font-size:13px;font-weight:500;color:var(--ink);border:1px solid var(--line);background:var(--white) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M3 4.5l3 3 3-3' fill='none' stroke='%23222' stroke-width='1.4'/%3E%3C/svg%3E") no-repeat right 12px center/12px;padding:10px 38px 10px 14px;border-radius:0;appearance:none;-webkit-appearance:none;cursor:pointer}
.sort select:hover,.sort select:focus{border-color:var(--ink);outline:none}
.shop-cyo{text-align:center;margin-top:88px;padding:56px 24px;background:var(--cardbg)}
.shop-cyo p{margin:0 0 20px;font-size:clamp(18px,2vw,23.5px);font-weight:600;color:var(--ink)}

/* ---------- builder ---------- */
.pdp{padding:40px 0 88px}
.pdp .wrap{max-width:1240px}
.pg{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:56px;align-items:start}
.gallery{display:grid;grid-template-columns:96px 1fr;gap:18px}
.thumbs{display:flex;flex-direction:column;gap:14px}
.thumbs button{display:block;width:96px;aspect-ratio:4/5;overflow:hidden;background:#f3ecee;opacity:.6;outline:1.5px solid transparent;transition:opacity 200ms var(--ease),outline-color 200ms var(--ease)}
.thumbs button:hover{opacity:.9}
.thumbs button[aria-current="true"]{opacity:1;outline-color:var(--ink)}
.thumbs img{width:100%;height:100%;object-fit:cover}
.stage{position:relative;aspect-ratio:4/5;overflow:hidden;background:#f3ecee}
.stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 300ms var(--ease-out)}
.stage img.fade{opacity:0}
.stage .nav-btn{position:absolute;top:50%;width:42px;height:42px;margin-top:-21px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.8);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);opacity:0;transition:opacity 250ms var(--ease)}
.stage:hover .nav-btn,.stage .nav-btn:focus-visible{opacity:1}
.stage .prev{left:14px}.stage .next{right:14px}
.stage .nav-btn svg{width:18px;height:18px;stroke:currentColor;stroke-width:1.6;fill:none}
.info{position:sticky;top:104px}
.info h1{color:var(--ink);font-size:18px;line-height:1.3;letter-spacing:1.2px;text-transform:uppercase;margin:0 0 4px}
.info .sub{color:var(--muted);font-size:14.5px;margin:0 0 14px}
.info .price{font-size:18px;font-weight:600;padding-bottom:18px;border-bottom:1px solid var(--line);margin-bottom:20px}
.step{border:0;margin:0 0 26px;padding:0;min-width:0}
.optl{display:flex;align-items:center;gap:10px;font-size:12px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;margin:0 0 12px;padding:0}
.optl b{width:22px;height:22px;border-radius:50%;background:var(--brand);color:var(--white);font-size:10.5px;letter-spacing:0;display:grid;place-items:center;flex:none}
.optl span{font-weight:400;text-transform:none;letter-spacing:0;color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips button{border:1px solid var(--line);background:var(--white);font-size:13px;font-weight:500;padding:11px 16px;line-height:1.3;transition:border-color 200ms var(--ease),background 200ms var(--ease)}
.chips button:hover{border-color:var(--muted)}
.chips button[aria-pressed="true"]{border-color:var(--ink);box-shadow:inset 0 0 0 .5px var(--ink);background:var(--cardbg)}
.chips button:disabled,.swatches button:disabled{opacity:.35;cursor:not-allowed}
.swatches{display:flex;flex-wrap:wrap;gap:12px}
.swatches button{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;box-shadow:0 0 0 1px var(--line);transition:box-shadow 200ms var(--ease)}
.swatches button i{width:32px;height:32px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}
.swatches button:hover{box-shadow:0 0 0 1px var(--muted)}
.swatches button[aria-pressed="true"]{box-shadow:0 0 0 1.5px var(--ink)}
.area{position:relative}
.area textarea{width:100%;display:block;border:1px solid var(--line);background:var(--white);padding:14px 16px 30px;font:inherit;font-size:14px;color:var(--ink);resize:vertical;min-height:110px;outline:none;border-radius:0}
.area textarea:focus{border-color:var(--ink)}
.area small{position:absolute;right:14px;bottom:10px;font-size:11.5px;color:var(--muted)}
.err{color:var(--ink);font-size:12.5px;margin:8px 0 0}
.err:empty{display:none}
.summary{background:var(--cardbg);padding:16px 18px;margin:0 0 18px}
.summary span{display:block;font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:2px}
.summary p{margin:0;font-size:14px;font-weight:500}
.add-lg{width:100%;height:54px;background:var(--brand);color:var(--white);font-size:12.5px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;display:inline-flex;align-items:center;justify-content:center;gap:12px;margin:6px 0 22px;transition:background 200ms var(--ease),transform 140ms var(--ease)}
.add-lg:hover{background:var(--brand-d)}.add-lg:active{transform:scale(.98)}
.add-lg svg{width:18px;height:18px;stroke:currentColor;stroke-width:1.5;fill:none}
.add-lg .ok{display:none}.add-lg.done .ico{display:none}.add-lg.done .ok{display:block}
.add-lg.done .ok path{stroke-dasharray:20;stroke-dashoffset:20;animation:draw 420ms var(--ease-out) 80ms forwards}
.add-lg[aria-busy="true"]{opacity:.7;pointer-events:none}
.notes{padding-bottom:18px;border-bottom:1px solid var(--line)}
.notes div{display:flex;align-items:center;gap:12px;font-size:13px;margin-bottom:10px}
.notes svg{width:22px;height:22px;flex:none;stroke:var(--ink);stroke-width:1.3;fill:none}
.loading{padding:120px 0;text-align:center;color:var(--muted)}
.scrim{position:fixed;inset:0;z-index:10000;background:rgba(31,26,26,.35);opacity:0;visibility:hidden;transition:opacity 250ms var(--ease),visibility 0s 250ms}
.scrim.on{opacity:1;visibility:visible;transition:opacity 250ms var(--ease)}
.drawer{position:fixed;top:0;right:0;bottom:0;z-index:10001;width:min(420px,100vw);background:#fff;display:flex;flex-direction:column;box-shadow:-20px 0 50px rgba(0,0,0,.15);transform:translate3d(100%,0,0);visibility:hidden;transition:transform 320ms var(--ease),visibility 0s 320ms;font-family:inherit;color:var(--ink)}
.drawer.on{transform:none;visibility:visible;transition:transform 320ms var(--ease)}
.dh{display:flex;align-items:center;justify-content:space-between;padding:22px 24px;border-bottom:1px solid var(--line)}
.dh h2{margin:0;font-size:18px;font-weight:600}
.dx{font-size:27px;line-height:1;width:40px;height:40px;border-radius:50%;color:var(--ink)}
.dx:hover{background:#f6eef0}
.dl{flex:1;overflow:auto;padding:8px 24px}
.li{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;padding:16px 0;border-bottom:1px solid var(--line);transition:opacity 200ms}
.li.busy{opacity:.45;pointer-events:none}
.lim{width:72px;height:72px;border-radius:12px;overflow:hidden;background:#f3ecee}
.lim img{width:100%;height:100%;object-fit:cover}
.lit{min-width:0}
.lit b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12.5px;font-weight:600;line-height:1.35;overflow-wrap:anywhere}
.lit small{display:block;font-size:11px;color:var(--muted);margin-top:4px;line-height:1.4}
.lq{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:12.5px}
.lq button[data-q]{width:28px;height:28px;border:1px solid var(--line);border-radius:50%;font-size:14.5px;line-height:1;color:var(--ink)}
.lq span{min-width:18px;text-align:center}
.lrm{margin-left:8px;font-size:11px;color:var(--muted);text-decoration:underline}
.lp{margin-left:auto;font-size:12.5px;font-weight:600;color:var(--ink);white-space:nowrap}
.df{padding:18px 24px 26px;border-top:1px solid var(--line)}
.df:empty{display:none}
.sub{display:flex;justify-content:space-between;font-size:14.5px;margin-bottom:6px}
.note{font-size:11px;color:var(--muted);margin:0 0 16px}
.btn.wide{display:block;width:100%;text-align:center;padding:16px;border-radius:999px;background:var(--brand);color:#fff;font-weight:600;letter-spacing:.5px;font-size:12.5px}
.btn.wide[aria-busy]{opacity:.7}
.lnk{display:block;margin:14px auto 0;font-size:11.5px;text-decoration:underline;color:var(--ink)}
.dempty{text-align:center;padding:60px 0}
@media (max-width:420px){
  .dh{padding:14px 18px}.dh h2{font-size:16px}
  .dl{padding:0 18px}
  .li{grid-template-columns:56px minmax(0,1fr);gap:12px;padding:12px 0}
  .lim{width:56px;height:56px;border-radius:10px}
  .lit b{font-size:11.5px}
  .lq{gap:6px;margin-top:8px;font-size:11.5px}
  .lq button[data-q]{width:26px;height:26px}
  .lrm{margin-left:4px}
  .lp{font-size:11.5px}
  .df{padding:12px 18px 16px}
  .sub{font-size:13.5px;margin-bottom:2px}.note{margin:0 0 10px}
  .btn.wide{padding:13px}
  .lnk{margin-top:10px}
}
.dempty p{color:var(--muted);margin:0 0 20px}
.dempty .btn{display:inline-block;padding:12px 28px;border-radius:999px;background:var(--brand);color:#fff;font-weight:600;font-size:12.5px}
@keyframes shimmer{from{background-position:120% 0}to{background-position:-20% 0}}
.skl,.sk .well,.stage.sk{display:block;background:#f3ecee linear-gradient(100deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.7) 50%,rgba(255,255,255,0) 70%) no-repeat;background-size:250% 100%;animation:shimmer 1.3s linear infinite}
.skl{height:14px;border-radius:7px;margin:10px auto;width:80%}
.skl.short{width:45%}.skl.tall{height:26px;width:90%}.skl.btn{height:36px;width:60%;border-radius:18px;margin-top:16px}
.skl.chips{height:42px;width:100%;border-radius:0;margin:18px 0}.skl.wide{width:100%;height:54px;border-radius:0}
.info .skl{margin-left:0}
.card.sk .body{background:var(--cardbg)}
.card.sk:hover .body{background:var(--cardbg)}
@media (hover:none){.card.sk .body{background:var(--cardbg)}}
.crumbs{display:flex;flex-wrap:wrap;gap:8px;font-size:12px;color:var(--muted);margin:0 0 18px}
.crumbs a:hover{color:var(--ink)}.crumbs [aria-current]{color:var(--ink)}
.related{padding:72px 0 24px}.related h2{text-align:center;font-size:clamp(23.5px,3vw,32.5px);margin:0 0 48px}

/* ---------- footer ---------- */
.foot{position:relative;color:var(--ink)}
.wave{display:block;width:100%;height:clamp(70px,10vw,160px)}
.fbody{background:var(--pink);padding:40px 0 36px;margin-top:-1px}
.foot .wrap{max-width:1240px}
.fgrid{display:grid;grid-template-columns:1.1fr 1fr 1fr 1fr .9fr 1.7fr;gap:32px;align-items:start}
.foot .mark .logo{width:110px;height:110px;transform:none;border:0;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.foot .mark .w2{color:var(--ink)}
.foot h4{font-size:17px;margin:0 0 22px;color:var(--ink)}
.foot ul{list-style:none;margin:0;padding:0;font-size:14px}
.foot li{margin-bottom:16px}
.foot ul a{color:rgba(31,26,26,.8);transition:color 90ms}
.foot ul a:hover{color:var(--ink)}
.news{display:flex;align-items:flex-end;gap:10px;border-bottom:1px solid rgba(31,26,26,.35);position:relative}
.news.shake{animation:shake 360ms var(--ease) both}
@keyframes shake{16%{transform:translateX(-12px)}33%{transform:translateX(12px)}50%{transform:translateX(-10px)}66%{transform:translateX(10px)}83%{transform:translateX(-4px)}100%{transform:none}}
.field{position:relative;padding-top:18px;flex:1}
.field input{width:100%;border:0;background:transparent;font:inherit;font-size:16px;color:var(--ink);padding:6px 0 9px;outline:none;border-radius:0}
.field label{position:absolute;left:0;top:25px;font-size:15.5px;color:rgba(31,26,26,.6);transition:transform 300ms var(--ease);transform-origin:left top;pointer-events:none}
.field input:focus+label,.field input:not(:placeholder-shown)+label{transform:translate3d(0,-25px,0) scale(.72);letter-spacing:1.4px;text-transform:uppercase;color:var(--ink)}
.send{flex:none;width:42px;height:42px;display:grid;place-items:center;color:var(--ink);margin-bottom:2px;border-radius:50%}
.send:hover{background:rgba(31,26,26,.06)}
.send svg{width:22px;height:22px;stroke:currentColor;stroke-width:1.3;fill:none}
.send .ok{display:none}.send.done .go{display:none}.send.done .ok{display:block}
.msg{min-height:24px;margin-top:12px;font-size:13.5px}
.region{margin-top:28px;display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 20px;border:1px solid rgba(31,26,26,.3);border-radius:999px;font-size:13.5px;font-weight:500;white-space:nowrap}
.region svg{width:20px;height:20px;stroke:currentColor;stroke-width:1.2;fill:none;flex:none}
.copy-r{margin-top:64px;text-align:center;font-size:13px;color:rgba(31,26,26,.7)}

/* ---------- responsive ---------- */
@media (max-width:1099px){.pgrid{grid-template-columns:repeat(4,1fr);gap:64px 22px}}
@media (max-width:880px){
  :host{--g:16px;--d-enter:400ms;--stagger:22ms}
  .nav{display:none}.burger{display:grid!important}
  .pill{padding:0 8px 0 6px;height:68px;display:flex;justify-content:space-between}
  .hero{min-height:560px;height:100svh}
  .hero{background:linear-gradient(#1a110b,#2a1a10)}
  .hero img{object-position:50% 0;top:92px;height:calc(100% - 92px)}
  .hero::before{content:"";position:absolute;left:0;right:0;top:91px;height:48px;z-index:1;pointer-events:none;background:linear-gradient(#1a110b,rgba(26,17,11,0))}
  .hero .copy{bottom:22px}
  .hero .acts{flex-wrap:nowrap;gap:8px}
  .hero .btn{padding:10px 12px;font-size:10.5px;letter-spacing:.08em;flex:0 1 auto;min-width:0;white-space:nowrap}
  .mq{--s:min(66vw,320px);padding-top:52px}
  .mq .wrap{grid-template-columns:1fr;gap:18px}
  .mq h2{grid-column:1;font-size:clamp(20px,6vw,29px)}
  .mq-ctl{justify-self:center}
  .mq-view{margin-top:24px}
  .mq-item span{font-size:14px;margin-top:16px}
  .pgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 12px}
  .pgrid>*{min-width:0}
  .card h3{overflow-wrap:anywhere}
  .card h3 a{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .card h3{min-height:calc(3 * 1.35em)}
  dialog .in{grid-template-columns:1fr}
  dialog .dwell{border-right:0;border-bottom:1px solid var(--line)}
  dialog .d{padding:28px 24px 32px}
  .shop-bar{flex-direction:column;align-items:stretch;margin-bottom:40px}
  .shop-bar>*{min-width:0;max-width:100%}
  .shop-bar .tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0;padding:0 0 2px;gap:8px}
  .shop-bar .tabs::-webkit-scrollbar{display:none}
  .shop-bar .tab{flex:none;padding:8px 14px;font-size:11px;letter-spacing:1px}
  .shop-tools{justify-content:space-between;gap:12px;flex-wrap:wrap}
  .sort{min-width:0;gap:8px}
  .sort select{min-width:0;max-width:100%}
  .pg{grid-template-columns:1fr;gap:28px}
  .gallery{grid-template-columns:1fr}
  .thumbs{flex-direction:row;order:2;overflow-x:auto;gap:10px}
  .thumbs button{width:64px;flex:none}
  .stage .nav-btn{opacity:1}
  .info{position:static}
  .fgrid{grid-template-columns:1fr 1fr;gap:36px 24px}
  .fgrid .fbrand,.fgrid .fnews{grid-column:1/-1}
}
@media (max-width:520px){
  .hero h1{font-size:21px;line-height:1.15;margin-bottom:6px}
  .hero .htag{font-size:12.5px;margin-bottom:14px}
  .coll h2,.shop h1{font-size:25px}
  .card .add{padding:9px 12px}
  .mark .logo{width:58px;height:58px}.navwrap.scrolled .mark .logo{width:52px;height:52px}.foot .mark .logo{width:90px;height:90px;transform:none;border:0}
  .card h3{font-size:12.5px}.card .pr{font-size:15.5px;margin-bottom:12px}
  .card .add{padding:9px 16px;font-size:11px;white-space:nowrap}
  .card .body{padding:calc(39% + 14px) 10px 18px}
  .chips button{padding:10px 8px;font-size:12px}
}
@media (hover:none){
  .card .body{background:var(--pink)}.card h3{color:var(--ink)}.card .pr{color:var(--ink)}
  .card .add{background:var(--white);border-color:var(--white);color:var(--ink)}
}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:180ms!important;transition-delay:0ms!important}
  [data-r]{transform:none}.hero h1 .ln>span,.hero .acts{transform:none!important}
}
`;

/* ------------------------------------------------------------------ element */
class LhUi extends HTMLElement {
  static get observedAttributes() { return ['view', 'data', 'result']; }

  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });
    this.state = {};
    this.pending = new Map();
    this.onScroll = this.onScroll.bind(this);
    this.root.addEventListener('click', (e) => this.onClick(e));
  }

  connectedCallback() {
    if (!document.querySelector(`link[href="${FONT_HREF}"]`)) {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = FONT_HREF; document.head.appendChild(l);
    }
    this.render();
  }

  disconnectedCallback() { this.stopShowcase(); window.removeEventListener('scroll', this.onScroll); }

  attributeChangedCallback(name, oldV, newV) {
    if (oldV === newV) return;
    if (name === 'result') return this.onResult(newV);
    if (name === 'data') {
      try { this.data = JSON.parse(newV || '{}'); } catch (e) { this.data = {}; }
      // header count updates should not rebuild the header
      if (this.view === 'header' && this.built === 'header') return this.paintCount();
      if (this.view === 'home' && this.built === 'home') return this.homeData();
    }
    this.render();
  }

  // The view comes from page code, but we work it out ourselves too so the section paints
  // as soon as this script loads, before page code runs (no flash of the old theme).
  get view() {
    const a = this.getAttribute('view');
    if (a) return a;
    if (this.closest('header, #SITE_HEADER')) return 'header';
    if (this.closest('footer, #SITE_FOOTER')) return 'footer';
    const path = (location.pathname || '').replace(/\/+$/, '');
    if (location.hostname.indexOf('editor.wix') >= 0) return '';
    if (path === '') return 'home';
    if (/\/shop-1$/.test(path)) return 'shop';
    if (/\/create-your-own$/.test(path)) return 'builder';
    if (/\/product-page\//.test(path)) return 'product';
    return '';
  }
  get routes() { return Object.assign({}, DEFAULT_ROUTES, (this.data && this.data.routes) || {}); }

  emit(detail) { this.dispatchEvent(new CustomEvent('lh', { detail, bubbles: false })); }

  token() { return Math.random().toString(36).slice(2); }

  render() {
    const v = this.view;
    if (!this.isConnected || !v) return;
    const d = this.data || {};
    const body = v === 'header' ? this.tHeader(d)
      : v === 'footer' ? this.tFooter(d)
      : v === 'home' ? this.tHome(d)
      : v === 'shop' ? this.tShop(d)
      : v === 'builder' || v === 'product' ? this.tBuilder(d) : '';
    this.root.innerHTML = `<style>${CSS}</style>${body}`;
    this.built = v;
    this.bind(v);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = this.root.querySelector('.view');
      if (el) el.classList.add('ready');
    }));
  }

  /* ---------------- shared bits */
  link(path, label, cls = '') { return `<a class="${cls}" href="${esc(path)}" data-nav="${esc(path)}">${label}</a>`; }

  card(p, i, quick) {
    const wellInner = !p.image ? '<span class="noimg">LOVE</span>' : `<img loading="lazy" decoding="async" alt="${esc(p.name)}" src="${img(p.image, 480, 480)}" srcset="${img(p.image, 300, 300)} 300w, ${img(p.image, 480, 480)} 480w, ${img(p.image, 640, 640)} 640w" sizes="(max-width:880px) 40vw, 250px">`;
    const well = quick
      ? `<button class="well" data-qv="${esc(p.id)}" aria-label="Quick view: ${esc(p.name)}">${wellInner}<span class="qv">Quick view</span></button>`
      : `<a class="well" href="${esc(p.path)}" data-nav="${esc(p.path)}">${wellInner}</a>`;
    const action = !p.inStock ? '<span class="soldout">Out of stock</span>'
      : `<button class="add" data-add="${esc(p.id)}"><span class="t">Add to bag</span>${ICON.ok}</button>`;
    return `<article class="card" data-r style="--i:${i % 10}">${well}<div class="body"><h3>${this.link(p.path, esc(p.name))}</h3>
      <div class="pr">${gbp(p.price)}${p.was ? `<s>${gbp(p.was)}</s>` : ''}</div>${action}</div></article>`;
  }

  /* ---------------- header */
  tHeader(d) {
    const r = this.routes;
    const links = GROUPS.map(([k, n]) => this.link(`${r.shop}?c=${k}`, n, 'ul')).join('') + this.link(r.create, 'Create your own', 'ul');
    const overlay = d.overlay !== undefined ? d.overlay : isHomePath();
    return `<div class="view navwrap${overlay ? ' overlay' : ''}" id="hw"><header class="pill">
      <a class="mark" href="${esc(r.home)}" data-nav="${esc(r.home)}" aria-label="Love Hampers Boutique, home">${LOGO}</a>
      <nav class="nav" aria-label="Main">${links}</nav>
      <div class="tools">
        <button class="cart" id="cartBtn" aria-label="Basket">${ICON.bag}<b id="cartN">0</b></button>
        <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">${ICON.burger}</button>
      </div>
      <div class="menu" id="menu">${links.replace(/class="ul"/g, '')}</div>
    </header></div>
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" role="dialog" aria-label="Your basket" aria-hidden="true">
      <div class="dh"><h2>Your basket</h2><button class="dx" id="dx" aria-label="Close basket">&times;</button></div>
      <div class="dl" id="dl"></div>
      <div class="df" id="df"></div>
    </aside>`;
  }

  paintCount() {
    const hw = this.root.getElementById('hw');
    if (hw) hw.classList.toggle('overlay', !!(this.data && this.data.overlay));
    const b = this.root.getElementById('cartN');
    if (!b) return;
    const n = Number((this.data && this.data.count) || 0);
    const before = Number(b.textContent) || 0;
    b.textContent = n;
    b.classList.toggle('on', n > 0);
    this.root.getElementById('cartBtn').setAttribute('aria-label', `Basket, ${n} item${n === 1 ? '' : 's'}`);
    if (n > before) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
    this.paintCart();
  }

  paintCart() {
    const dl = this.root.getElementById('dl'); const df = this.root.getElementById('df');
    if (!dl) return;
    const c = (this.data && this.data.cart) || null;
    const r = this.routes;
    if (!c) { dl.innerHTML = '<i class="skl"></i><i class="skl short"></i>'; df.innerHTML = ''; return; }
    if (!c.lines.length) {
      dl.innerHTML = `<div class="dempty"><p>Your basket is empty.</p>${this.link(r.shop, 'Shop gifts', 'btn')}</div>`;
      df.innerHTML = ''; return;
    }
    dl.innerHTML = c.lines.map((l) => `<div class="li" data-li="${esc(l.id)}">
      <span class="lim">${l.img ? `<img alt="" src="${img(l.img, 160, 160)}">` : ''}</span>
      <div class="lit"><b>${esc(l.name)}</b>${l.opts ? `<small>${esc(l.opts)}</small>` : ''}
        <div class="lq"><button data-q="-1" aria-label="One less">&minus;</button><span>${l.qty}</span><button data-q="1" aria-label="One more">+</button>
        <button class="lrm" data-rm aria-label="Remove">Remove</button><span class="lp">${esc(l.price)}</span></div></div></div>`).join('');
    df.innerHTML = `<div class="sub"><span>Subtotal</span><b>${esc(c.subtotal)}</b></div>
      <p class="note">Choose Standard or Next Day delivery at checkout.</p>
      <button class="btn wide" id="checkout">Checkout</button>
      <button class="lnk" id="viewcart">View basket</button>`;
  }

  openCart(on = true) {
    const d = this.root.getElementById('drawer'); const s = this.root.getElementById('scrim');
    if (!d) return;
    d.classList.toggle('on', on); s.classList.toggle('on', on);
    d.setAttribute('aria-hidden', on ? 'false' : 'true');
    if (on) { this.toggleMenu(false); this.paintCart(); }
  }

  onScroll() {
    const hw = this.root.getElementById('hw');
    if (hw) hw.classList.toggle('scrolled', window.scrollY > 12);
  }

  /* ---------------- footer */
  tFooter() {
    const r = this.routes;
    const li = (path, label) => `<li>${this.link(path, label)}</li>`;
    const ext = (href, label) => `<li><a href="${esc(href)}" target="_blank" rel="noopener">${label}</a></li>`;
    return `<footer class="view foot">
      <svg class="wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path fill="${PINK}" d="M0,95 C200,55 380,25 560,25 C760,25 900,85 1110,100 C1250,110 1360,95 1440,140 L1440,161 L0,161 Z"/></svg>
      <div class="fbody"><div class="wrap"><div class="fgrid">
        <div class="fbrand"><a class="mark" href="${esc(r.home)}" data-nav="${esc(r.home)}">${LOGO}</a></div>
        <div><h4>Shop</h4><ul>${li(r.shop, 'All gifts')}${GROUPS.map(([k, n]) => li(`${r.shop}?c=${k}`, n)).join('')}${li(r.create, 'Create your own')}</ul></div>
        <div><h4>Help</h4><ul><li><a href="mailto:lovehampersboutique@hotmail.com">Contact us</a></li><li><a href="mailto:lovehampersboutique@hotmail.com?subject=Bespoke%20order">Bespoke orders</a></li></ul></div>
        <div><h4>More</h4><ul>${li(r.terms || '/shop-3', 'Terms &amp; conditions')}</ul></div>
        <div><h4>Social</h4><ul>${ext('https://www.tiktok.com/@lovehampersboutique', 'TikTok')}${ext('https://facebook.com/profile.php?id=100083153177814', 'Facebook')}</ul></div>
        <div class="fnews"><h4>Stay in the know</h4>
          <form class="news" id="news" novalidate>
            <div class="field"><input id="em" type="email" placeholder=" " autocomplete="email"><label for="em">Enter email</label></div>
            <button class="send" type="submit" aria-label="Join the list">${ICON.arrow}${ICON.ok}</button>
          </form>
          <div class="msg" id="msg" role="status" aria-live="polite"></div>
          <div class="region">${ICON.globe}United Kingdom · GBP £</div>
        </div>
      </div><p class="copy-r">© ${new Date().getFullYear()} Love Hampers Boutique</p></div></div></footer>`;
  }

  /* ---------------- home */
  tHome(d) {
    const r = this.routes;
    const ps = d.products || [];
    const bySlug = (s) => ps.find((p) => p.slug === s);
    const pick = (slugs, grp) => slugs.map(bySlug).find(Boolean) || ps.find((p) => p.group === grp) || ps[0] || {};
    // Placeholder photos from the store's own catalogue until a lifestyle shoot is available.
    const hero = d.hero || DEFAULT_IMG.hero;
    this.state.tab = this.state.tab || 'bouquets';
    return `<div class="view">
      <section class="hero" aria-label="Love Hampers Boutique">
        ${hero ? `<img alt="Red rose bouquet by Love Hampers Boutique" fetchpriority="high" src="${img(hero, 1046, 1504)}">` : ''}
        <div class="copy"><h1><span class="ln"><span>Make Every Moment Unforgettable</span></span></h1><p class="htag">Gifts That Speak When Words Aren’t Enough</p>
          <div class="acts"><a class="btn btn-solid" href="#collection" data-tab="bouquets">Shop bouquets</a>${this.link(r.create, 'Create your own', 'btn btn-light')}</div></div>
      </section>
      ${this.tShowcase(ps)}
      <section class="coll" id="collection" aria-labelledby="collH"><div class="wrap">
        <h2 id="collH" data-r>Shop the collection</h2>
        <div class="tabs" role="tablist" data-r style="--i:1">${GROUPS.map(([k, n]) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${k === this.state.tab}">${n}</button>`).join('')}</div>
        <div class="pgrid" id="pgrid" role="tabpanel">${ps.length ? '' : SKEL_CARDS}</div>
        <div class="cta" data-r>${this.link(r.shop, ps.length ? `See all ${ps.length} gifts` : 'See all gifts', 'btn')}</div>
      </div></section>
      ${this.tDialog()}
    </div>`;
  }

  /* ---------------- home: bouquet slideshow */
  tShowcase(ps) {
    const list = SHOWCASE.filter(([slug]) => !ps.length || ps.some((p) => p.slug === slug));
    // The set is drawn twice so the loop has no seam; the copy is hidden from keyboards and screen readers.
    const set = (copy) => `<div class="mq-set"${copy ? ' aria-hidden="true"' : ''}>${list.map(([slug, name, ref, x, y, w, h]) => {
      const src = (n) => `https://static.wixstatic.com/media/${ref}/v1/crop/x_${x},y_${y},w_${w},h_${h}/fit/w_${n},h_${n},q_85,enc_auto/p.jpg`;
      const path = `/product-page/${slug}`;
      return `<a class="mq-item" draggable="false" data-slug="${slug}" href="${path}" data-nav="${path}"${copy ? ' tabindex="-1"' : ''}><img loading="lazy" decoding="async" draggable="false" alt="" src="${src(480)}" srcset="${src(480)} 1x, ${src(840)} 2x"><span>${esc(name)}</span></a>`;
    }).join('')}</div>`;
    return `<section class="mq${RM ? ' paused' : ''}" id="mq" aria-labelledby="mqH"><div class="wrap">
        <h2 id="mqH">Bouquets for every occasion</h2>
        <div class="mq-ctl"><button data-mq="-1" aria-label="Previous bouquet">${ICON.prev}</button>
          <button data-mq="0" aria-label="${RM ? 'Play' : 'Pause'} slideshow"><span class="i-pause">${ICON.pause}</span><span class="i-play">${ICON.play}</span></button>
          <button data-mq="1" aria-label="Next bouquet">${ICON.next}</button></div>
      </div><div class="mq-view"><div class="mq-track">${set(false)}${set(true)}</div></div></section>`;
  }

  // Drifts on its own; pauses on hover, keyboard focus or the pause button; drag, swipe and arrows move it by hand.
  startShowcase() {
    this.stopShowcase();
    const mq = this.root.getElementById('mq');
    if (!mq) return;
    const view = mq.querySelector('.mq-view'); const track = mq.querySelector('.mq-track'); const sets = track.children;
    let x = 0; let glide = 0; let last = 0; let raf = 0; let hover = false; let focus = false; let drag = null; let moved = false;
    const frame = (t) => {
      const dt = Math.min(50, t - (last || t)); last = t;
      if (!drag && !hover && !focus && !mq.classList.contains('paused')) x += dt * 0.045;
      const step = RM ? glide : glide * (1 - Math.exp(-dt / 160));
      x += step; glide -= step;
      const w = sets[1].offsetLeft - sets[0].offsetLeft;
      if (w > 0) x = ((x % w) + w) % w;
      track.style.transform = `translate3d(${-x}px,0,0)`;
      raf = requestAnimationFrame(frame);
    };
    const run = (on) => { cancelAnimationFrame(raf); last = 0; if (on) raf = requestAnimationFrame(frame); };
    const itemW = () => { const i = sets[0].children; return i.length > 1 ? i[1].offsetLeft - i[0].offsetLeft : view.clientWidth; };

    mq.querySelector('.mq-ctl').addEventListener('click', (e) => {
      const b = e.target.closest('[data-mq]'); if (!b) return;
      const n = Number(b.dataset.mq);
      if (n) glide += n * itemW();
      else b.setAttribute('aria-label', `${mq.classList.toggle('paused') ? 'Play' : 'Pause'} slideshow`);
    });
    view.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    view.addEventListener('pointerleave', () => { hover = false; });
    view.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible')) return;
      focus = true; glide = 0; view.scrollLeft = 0; // the browser scrolls clipped boxes to the focused link; move the track instead
      x = e.target.offsetLeft - sets[0].offsetLeft - Math.max(0, (view.clientWidth - e.target.offsetWidth) / 2);
    });
    view.addEventListener('focusout', () => { focus = false; });
    view.addEventListener('scroll', () => { view.scrollLeft = 0; });
    view.addEventListener('pointerdown', (e) => { if (e.button) return; moved = false; glide = 0; drag = { id: e.pointerId, from: e.clientX, at: e.clientX, t: e.timeStamp, v: 0 }; });
    view.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!moved && Math.abs(e.clientX - drag.from) > 6) { moved = true; view.classList.add('drag'); view.setPointerCapture(e.pointerId); }
      const dx = drag.at - e.clientX;
      drag.v = dx / Math.max(1, e.timeStamp - drag.t); drag.at = e.clientX; drag.t = e.timeStamp;
      if (moved) x += dx;
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (moved && e.timeStamp - drag.t < 80) glide = Math.max(-600, Math.min(600, drag.v * 220));
      drag = null; view.classList.remove('drag');
    };
    ['pointerup', 'pointercancel'].forEach((n) => view.addEventListener(n, end));
    // a pointer released outside before a drag began never reaches the strip
    view.addEventListener('pointerleave', (e) => { if (!moved) end(e); });
    view.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

    let io;
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver(([en]) => {
        if (en.isIntersecting) track.querySelectorAll('img').forEach((im) => { im.loading = 'eager'; });
        run(en.isIntersecting);
      }, { rootMargin: '300px 0px' });
      io.observe(mq);
    } else run(true);
    this.stopMq = () => { run(false); if (io) io.disconnect(); };
  }

  stopShowcase() { if (this.stopMq) { this.stopMq(); this.stopMq = null; } }

  homeData() {
    const ps = (this.data && this.data.products) || [];
    // drop slides for products that are no longer in the shop
    if (ps.length) this.root.querySelectorAll('.mq-item').forEach((a) => { if (!ps.some((p) => p.slug === a.dataset.slug)) a.remove(); });
    const cta = this.root.querySelector('.coll .cta a');
    if (cta && ps.length) cta.textContent = `See all ${ps.length} gifts`;
    this.homeGrid();
  }

  homeGrid() {
    const g = this.root.getElementById('pgrid');
    const ps = (this.data && this.data.products) || [];
    if (!g || !ps.length) return;
    const list = ps.filter((p) => p.group === this.state.tab).slice(0, 10);
    g.innerHTML = list.map((p, i) => this.card(p, i, true)).join('') || '<p class="empty">New gifts coming soon.</p>';
    this.prepImages(g); this.reveal(g);
  }

  selectTab(k) {
    if (this.state.tab === k) return;
    this.state.tab = k;
    this.root.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', t.dataset.tab === k));
    const g = this.root.getElementById('pgrid');
    if (this.view === 'home') {
      g.classList.add('swap');
      setTimeout(() => { this.homeGrid(); g.classList.remove('swap'); }, RM ? 0 : 200);
    } else this.shopGrid();
  }

  /* ---------------- quick view */
  tDialog() {
    return `<dialog id="qv" aria-labelledby="qvT"><button class="x" id="qvX" aria-label="Close">×</button>
      <div class="in"><div class="dwell"><img id="qvI" alt=""></div><div class="d"><h3 id="qvT"></h3><div class="pr" id="qvP"></div>
      <div class="acts"><button class="btn btn-solid" id="qvAdd"><span class="t">Add to basket</span>${ICON.ok}</button><a class="ul more" id="qvL">View full details</a></div></div></div></dialog>`;
  }

  openQuick(id) {
    const p = ((this.data && this.data.products) || []).find((x) => x.id === id);
    const dlg = this.root.getElementById('qv');
    if (!p || !dlg) return;
    this.state.qv = p;
    const im = this.root.getElementById('qvI'); im.src = img(p.image, 800, 800); im.alt = p.name;
    this.root.getElementById('qvT').textContent = p.name;
    this.root.getElementById('qvP').textContent = gbp(p.price);
    const l = this.root.getElementById('qvL'); l.href = p.path; l.dataset.nav = p.path;
    const add = this.root.getElementById('qvAdd');
    add.classList.remove('done');
    add.querySelector('.t').textContent = !p.inStock ? 'Out of stock' : 'Add to basket';
    add.disabled = !p.inStock;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  closeQuick() { const dlg = this.root.getElementById('qv'); if (dlg && dlg.open) dlg.close(); }

  /* ---------------- shop */
  tShop(d) {
    const ps = d.products || [];
    const r = this.routes;
    const c = d.c || new URLSearchParams(location.search).get('c');
    if (this.state.tab === undefined) this.state.tab = GROUPS.some(([k]) => k === c) ? c : 'all';
    this.state.sort = this.state.sort || 'featured';
    const count = (k) => (k === 'all' ? ps.length : ps.filter((p) => p.group === k).length);
    const tabs = [['all', 'All'], ...GROUPS].map(([k, n]) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${k === this.state.tab}">${n} <span class="tab-n">${ps.length ? count(k) : ''}</span></button>`).join('');
    return `<section class="view shop"><div class="wrap">
      <h1 data-r>All gifts</h1>
      <div class="shop-bar" data-r style="--i:1"><div class="tabs" role="tablist">${tabs}</div>
        <div class="shop-tools"><span class="shop-n" id="shopN"></span>
          <label class="sort"><span>Sort</span><select id="sort">
            <option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="new">Newest</option>
          </select></label></div></div>
      <div class="pgrid" id="pgrid" role="tabpanel">${ps.length ? '' : SKEL_CARDS}</div>
      <div class="shop-cyo" data-r><p>Can't find quite the right one? Make it yourself.</p>${this.link(r.create, 'Create your own', 'btn')}</div>
    </div></section>`;
  }

  shopGrid() {
    const g = this.root.getElementById('pgrid');
    const ps = (this.data && this.data.products) || [];
    if (!g || !ps.length) return;
    let list = this.state.tab === 'all' ? ps.slice() : ps.filter((p) => p.group === this.state.tab);
    const s = this.state.sort;
    if (s === 'low') list.sort((a, b) => a.price - b.price);
    if (s === 'high') list.sort((a, b) => b.price - a.price);
    if (s === 'new') list.sort((a, b) => b.created - a.created);
    g.innerHTML = list.map((p, i) => this.card(p, i, false)).join('') || '<p class="empty">Nothing here yet.</p>';
    const n = this.root.getElementById('shopN'); if (n) n.textContent = `${list.length} gift${list.length === 1 ? '' : 's'}`;
    this.prepImages(g); this.reveal(g);
  }

  /* ---------------- builder (Create your own) */
  tBuilder(d) {
    const p = d.product;
    const isProduct = this.view === 'product';
    if (!p) return SKEL_PDP;
    const st = this.state;
    if (!st.chosen) {
      st.chosen = {};
      (p.options || []).forEach((o) => { const c = o.choices.find((x) => x.inStock) || o.choices[0]; if (c) st.chosen[o.id] = c.id; });
      st.text = {};
      st.img = 0;
    }
    const imgs = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
    const steps = (p.options || []).map((o, i) => {
      const cur = o.choices.find((c) => c.id === st.chosen[o.id]);
      // a "swatch" option whose colours are all the same (e.g. Size, all #000000) reads better as text chips
      const swatch = o.swatch && new Set(o.choices.map((c) => (c.color || '').toLowerCase())).size > 1;
      const btns = o.choices.map((c) => (swatch && c.color
        ? `<button type="button" data-opt="${esc(o.id)}" data-ch="${esc(c.id)}" aria-pressed="${c.id === st.chosen[o.id]}" aria-label="${esc(c.name)}" title="${esc(c.name)}" style="--c:${esc(c.color)}" ${c.inStock ? '' : 'disabled'}><i></i></button>`
        : `<button type="button" data-opt="${esc(o.id)}" data-ch="${esc(c.id)}" aria-pressed="${c.id === st.chosen[o.id]}" ${c.inStock ? '' : 'disabled'}>${esc(c.name)}</button>`)).join('');
      return `<fieldset class="step" data-r style="--i:${i + 3}"><legend class="optl"><b>${i + 1}</b>${esc(o.name)}: <span data-v="${esc(o.id)}">${esc(cur ? cur.name : '')}</span></legend>
        <div class="${swatch ? 'swatches' : 'chips'}">${btns}</div></fieldset>`;
    }).join('');
    const n0 = (p.options || []).length;
    const mods = (p.modifiers || []).map((m, i) => `<fieldset class="step" data-r style="--i:${n0 + i + 3}"><legend class="optl"><b>${n0 + i + 1}</b><label for="m${i}">Gift message <span>${m.required ? '' : '(optional)'}</span></label></legend>
      <div class="area"><textarea id="m${i}" data-mod="${esc(m.id)}" maxlength="${m.max}" rows="4" placeholder="Happy birthday, Amelia. Love, Sam">${esc(st.text[m.id] || '')}</textarea><small data-cnt="${esc(m.id)}">${(st.text[m.id] || '').length}/${m.max}</small></div>
      <p class="err" data-err="${esc(m.id)}" role="alert"></p></fieldset>`).join('');
    return `<section class="view pdp"><div class="wrap"><div class="pg">
      <div class="gallery" data-r>
        <div class="thumbs" id="thumbs">${imgs.length > 1 ? imgs.map((m, i) => `<button type="button" data-img="${i}" aria-current="${i === st.img}" aria-label="Photo ${i + 1}"><img alt="" loading="lazy" src="${img(m, 200, 250)}"></button>`).join('') : ''}</div>
        <div class="stage"><img id="mainImg" alt="${esc(p.name)}" src="${img(imgs[st.img] || imgs[0], 1000, 1250)}">
          ${imgs.length > 1 ? `<button type="button" class="nav-btn prev" data-step="-1" aria-label="Previous photo">${ICON.prev}</button><button type="button" class="nav-btn next" data-step="1" aria-label="Next photo">${ICON.next}</button>` : ''}</div>
      </div>
      <form class="info" id="builder" novalidate>
        <nav class="crumbs" aria-label="Breadcrumb">${this.link(this.routes.home, 'Home')}<span>/</span>${this.link(this.routes.shop, 'Shop')}<span>/</span><span aria-current="page">${esc(isProduct ? p.name : 'Create your own')}</span></nav>
        <h1 data-r>${esc(isProduct ? p.name : 'Create your own chocolate bouquet')}</h1>
        <p class="sub" data-r style="--i:1">${esc(isProduct ? plainText(p.description).slice(0, 240) : 'Chocolates and roses, tied with a bow, a charm and your gift tag')}</p>
        <div class="price" id="price" data-r style="--i:2">${gbp(p.price)}</div>
        ${steps}${mods}
        ${(p.options || []).length ? `<div class="summary" data-r aria-live="polite"><span>${isProduct ? 'Your choice' : 'Your bouquet'}</span><p id="summary"></p></div>` : ''}
        <button type="submit" class="add-lg" id="addMain" data-r>${ICON.bag}${ICON.ok}<span class="t">Add to bag</span></button>
        <div class="notes" data-r>
          <div>${ICON.clock}<span><b>1 to 2 days to make,</b> then Standard (3 to 5 days) or Next Day delivery.</span></div>
          ${!isProduct || /chocolate|ferrero|lindt|raffael/i.test(p.name) ? `<div>${ICON.warn}<span>Contains nuts.</span></div>` : ''}
        </div>
      </form>
    </div>
    ${(d.related || []).length ? `<section class="related"><h2>You may also like</h2><div class="pgrid">${d.related.slice(0, 5).map((r, i) => this.card(r, i, false)).join('')}</div></section>` : ''}
    </div></section>`;
  }

  builderVariant() {
    const p = this.data.product;
    const vs = p.variants || [];
    if (vs.length <= 1) return vs[0];
    return vs.find((v) => v.choices.every((c) => this.state.chosen[c.optionId] === c.choiceId));
  }

  paintBuilder() {
    const p = this.data && this.data.product;
    if (!p) return;
    const v = this.builderVariant();
    const price = this.root.getElementById('price');
    if (price) price.textContent = gbp(v && v.price ? v.price : p.price);
    const names = (p.options || []).map((o) => { const c = o.choices.find((x) => x.id === this.state.chosen[o.id]); return c ? c.name : ''; }).filter(Boolean);
    const sum = this.root.getElementById('summary');
    if (sum) sum.textContent = names.join(', ') || p.name;
    const add = this.root.getElementById('addMain');
    if (add) {
      const ok = !v || v.inStock !== false;
      add.disabled = !ok;
      add.querySelector('.t').textContent = ok ? 'Add to bag' : 'This combination is sold out';
    }
  }

  showImg(i) {
    const imgs = (this.data.product.images && this.data.product.images.length ? this.data.product.images : [this.data.product.image]).filter(Boolean);
    if (!imgs.length) return;
    this.state.img = (i + imgs.length) % imgs.length;
    const m = this.root.getElementById('mainImg');
    m.classList.add('fade');
    setTimeout(() => { m.src = img(imgs[this.state.img], 1000, 1250); m.onload = () => m.classList.remove('fade'); }, RM ? 0 : 150);
    this.root.querySelectorAll('[data-img]').forEach((b) => b.setAttribute('aria-current', Number(b.dataset.img) === this.state.img));
  }

  /* ---------------- events */
  bind(v) {
    const R = this.root;
    if (v === 'header') {
      window.removeEventListener('scroll', this.onScroll);
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.onScroll(); this.paintCount();
    }
    if (v === 'home') {
      this.homeGrid();
      // Slide the hero up under the (transparent) Wix header strip so it sits behind the pill.
      const hdr = document.querySelector('#SITE_HEADER, header');
      const h = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
      const viewEl = R.querySelector('.view');
      if (viewEl && h > 0 && h < 200) viewEl.style.marginTop = `-${h}px`;
    }
    if (v === 'shop') {
      const sel = R.getElementById('sort');
      sel.value = this.state.sort;
      sel.addEventListener('change', () => { this.state.sort = sel.value; this.shopGrid(); });
      this.shopGrid();
    }
    if (v === 'home') this.startShowcase();
    if (v === 'footer') R.getElementById('news').addEventListener('submit', (e) => this.onSubscribe(e));
    if ((v === 'builder' || v === 'product') && this.data && this.data.product) {
      R.getElementById('builder').addEventListener('submit', (e) => this.onBuild(e));
      R.querySelectorAll('[data-mod]').forEach((t) => t.addEventListener('input', () => {
        this.state.text[t.dataset.mod] = t.value;
        R.querySelector(`[data-cnt="${t.dataset.mod}"]`).textContent = `${t.value.length}/${t.maxLength}`;
        R.querySelector(`[data-err="${t.dataset.mod}"]`).textContent = '';
      }));
      this.paintBuilder();
    }
    const dlg = R.getElementById('qv');
    if (dlg) dlg.addEventListener('click', (e) => { if (e.target === dlg) this.closeQuick(); });
    this.prepImages(R); this.reveal(R);
  }

  onClick(e) {
    const t = e.target;
    const nav = t.closest('[data-nav]');
    if (nav) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      this.closeQuick(); this.closeMenu();
      return this.emit({ type: 'nav', path: nav.dataset.nav });
    }
    const tab = t.closest('[data-tab]');
    if (tab) {
      e.preventDefault();
      this.selectTab(tab.dataset.tab);
      if (tab.tagName === 'A') { const c = this.root.getElementById('collection'); if (c) c.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }
      return;
    }
    if (t.closest('#cartBtn')) { this.openCart(true); return this.emit({ type: 'cart' }); }
    if (t.closest('#dx') || t.closest('#scrim')) return this.openCart(false);
    if (t.closest('#checkout')) { const b = t.closest('#checkout'); b.setAttribute('aria-busy', 'true'); b.textContent = 'Opening checkout…'; return this.emit({ type: 'checkout' }); }
    if (t.closest('#viewcart')) { this.openCart(false); return this.emit({ type: 'viewcart' }); }
    const li = t.closest('[data-li]');
    if (li && (t.closest('[data-q]') || t.closest('[data-rm]'))) {
      const line = ((this.data.cart || {}).lines || []).find((l) => l.id === li.dataset.li);
      if (!line) return;
      const qty = t.closest('[data-rm]') ? 0 : line.qty + Number(t.closest('[data-q]').dataset.q);
      li.classList.add('busy');
      return this.emit({ type: 'qty', id: line.id, qty: Math.max(0, qty) });
    }
    if (t.closest('#burger')) return this.toggleMenu();
    const qv = t.closest('[data-qv]'); if (qv) return this.openQuick(qv.dataset.qv);
    if (t.closest('#qvX')) return this.closeQuick();
    const qa = t.closest('#qvAdd');
    if (qa && this.state.qv) {
      const p = this.state.qv;
      if (!p.simple) { this.closeQuick(); return this.pick(qa, p); }
      return this.add(qa, { productId: p.id, path: p.path });
    }
    if (t.closest('[data-pickx]') || t.id === 'pick') return this.closePick();
    const pc = t.closest('[data-pc]');
    if (pc && !pc.disabled) return this.choosePick(pc.dataset.pk, pc.dataset.pc);
    if (t.closest('#pkAdd')) return this.confirmPick();
    const add = t.closest('[data-add]');
    if (add) {
      const p = ((this.data && this.data.products) || []).find((x) => x.id === add.dataset.add);
      if (p) { if (p.simple) this.add(add, { productId: p.id, path: p.path }); else this.pick(add, p); }
      return;
    }
    const opt = t.closest('[data-opt]');
    if (opt && !opt.disabled) {
      this.state.chosen[opt.dataset.opt] = opt.dataset.ch;
      this.root.querySelectorAll(`[data-opt="${opt.dataset.opt}"]`).forEach((b) => b.setAttribute('aria-pressed', b === opt));
      const lab = this.root.querySelector(`[data-v="${opt.dataset.opt}"]`);
      if (lab) lab.textContent = opt.getAttribute('aria-label') || opt.textContent;
      return this.paintBuilder();
    }
    const im = t.closest('[data-img]'); if (im) return this.showImg(Number(im.dataset.img));
    const stp = t.closest('[data-step]'); if (stp) return this.showImg(this.state.img + Number(stp.dataset.step));
  }

  add(btn, detail) {
    const token = this.token();
    btn.setAttribute('aria-busy', 'true');
    this.pending.set(token, btn);
    this.emit(Object.assign({ type: 'add', token }, detail));
  }

  /* ---------------- size picker (Add to bag on products with options) */
  pick(btn, p) {
    let dlg = this.root.getElementById('pick');
    if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'pick'; dlg.className = 'pick'; this.root.appendChild(dlg); }
    const token = this.token();
    this.state.pick = { btn, p, token, chosen: {}, product: null };
    dlg.innerHTML = `<button class="x" data-pickx aria-label="Close">×</button><div class="pk"><h3>${esc(p.name)}</h3>
      <div class="pr" id="pkP">${gbp(p.price)}</div><p class="pl">Loading options…</p></div>`;
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    this.emit({ type: 'opts', token, productId: p.id });
    clearTimeout(this.pickTimer);
    this.pickTimer = setTimeout(() => { // no answer: fall back to the product page
      const st = this.state.pick;
      if (st && st.token === token && !st.product) { this.closePick(); this.emit({ type: 'nav', path: p.path }); }
    }, 9000);
  }

  fillPick(r) {
    const st = this.state.pick; const dlg = this.root.getElementById('pick');
    if (!st || !dlg || r.token !== st.token) return;
    const prod = r.product;
    if (!prod || !(prod.options || []).length || (prod.modifiers || []).some((m) => m.required)) {
      this.closePick(); return this.emit({ type: 'nav', path: st.p.path }); // needs the full product page
    }
    st.product = prod;
    const prices = (o, c) => {
      if (prod.options.length !== 1) return '';
      const v = (prod.variants || []).find((x) => x.choices.some((y) => y.optionId === o.id && y.choiceId === c.id));
      return v && v.price ? `<em>${gbp(v.price)}</em>` : '';
    };
    const one = prod.options.length === 1;
    dlg.querySelector('.pk').innerHTML = `<h3>${esc(prod.name || st.p.name)}</h3><div class="pr" id="pkP">${gbp(st.p.price)}</div>
      ${prod.options.map((o) => `<div class="pgp"><p class="pl">${one ? `Choose ${esc(o.name.toLowerCase())}` : esc(o.name)}</p><div class="pcs">${o.choices.map((c) =>
        `<button class="pcb" data-pk="${esc(o.id)}" data-pc="${esc(c.id)}" aria-pressed="false" ${c.inStock ? '' : 'disabled'}><span>${esc(c.name)}</span>${prices(o, c)}</button>`).join('')}</div></div>`).join('')}
      ${one ? '' : `<button class="btn btn-solid wide" id="pkAdd" disabled><span class="t">Add to bag</span></button>`}`;
    if (!one) prod.options.forEach((o) => { const ok = o.choices.filter((c) => c.inStock); if (ok.length === 1) this.choosePick(o.id, ok[0].id); }); // only one choice: pick it
  }

  choosePick(optId, choiceId) {
    const st = this.state.pick; if (!st || !st.product) return;
    st.chosen[optId] = choiceId;
    this.root.querySelectorAll(`#pick [data-pk="${optId}"]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.pc === choiceId));
    const opts = st.product.options;
    const v = (st.product.variants || []).find((x) => x.choices.every((y) => st.chosen[y.optionId] === y.choiceId));
    const pr = this.root.getElementById('pkP'); if (pr && v && v.price) pr.textContent = gbp(v.price);
    const done = opts.every((o) => st.chosen[o.id]);
    if (opts.length === 1 && done) return this.confirmPick();
    const b = this.root.getElementById('pkAdd'); if (b) b.disabled = !done || (v && v.inStock === false);
  }

  confirmPick() {
    const st = this.state.pick; if (!st || !st.product) return;
    const chosen = Object.assign({}, st.chosen);
    this.closePick();
    this.add(st.btn, { productId: st.p.id, path: st.p.path, chosen });
  }

  closePick() {
    clearTimeout(this.pickTimer);
    const dlg = this.root.getElementById('pick');
    if (dlg && dlg.open) dlg.close();
    this.state.pick = null;
  }

  onResult(raw) {
    let r; try { r = JSON.parse(raw || '{}'); } catch (e) { return; }
    if (r.type === 'opts') return this.fillPick(r);
    const btn = this.pending.get(r.token);
    if (!btn) {
      if (r.type === 'subscribe') this.onSubscribed(r);
      if (r.type === 'opencart') this.openCart(true);
      if (r.type === 'checkoutfail') { const b = this.root.getElementById('checkout'); if (b) { b.removeAttribute('aria-busy'); b.textContent = 'Checkout'; } }
      return;
    }
    this.pending.delete(r.token);
    btn.removeAttribute('aria-busy');
    if (r.result === 'added') {
      btn.classList.add('done');
      const label = btn.querySelector('.t'); const old = label && label.textContent;
      if (label) label.textContent = 'Added';
      setTimeout(() => { btn.classList.remove('done'); if (label) label.textContent = old; this.closeQuick(); }, 1600);
    }
  }

  toggleMenu(force) {
    const m = this.root.getElementById('menu'); const b = this.root.getElementById('burger'); const hw = this.root.getElementById('hw');
    if (!m) return;
    const open = force !== undefined ? force : !m.classList.contains('open');
    if (open) m.style.top = `${Math.max(8, this.root.querySelector('.pill').getBoundingClientRect().bottom + 10)}px`;
    m.classList.toggle('open', open); hw.classList.toggle('menu-open', open); b.setAttribute('aria-expanded', open);
  }

  closeMenu() { if (this.view === 'header') this.toggleMenu(false); }

  onSubscribe(e) {
    e.preventDefault();
    const em = this.root.getElementById('em'); const msg = this.root.getElementById('msg'); const form = this.root.getElementById('news');
    const v = em.value.trim();
    const err = !v ? 'Type your email address to join.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'That email address looks incomplete.' : '';
    if (err) { msg.textContent = err; form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); em.focus(); return; }
    msg.textContent = 'Joining…';
    this.emit({ type: 'subscribe', email: v });
  }

  onSubscribed(r) {
    const msg = this.root.getElementById('msg'); const send = this.root.querySelector('.send');
    if (!msg) return;
    if (r.ok) { msg.textContent = "You're on the list. Thank you!"; send.classList.add('done'); this.root.getElementById('em').value = ''; }
    else msg.textContent = 'Something went wrong. Please try again.';
  }

  onBuild(e) {
    e.preventDefault();
    const p = this.data.product;
    let bad = false;
    (p.modifiers || []).forEach((m) => {
      if (m.required && !(this.state.text[m.id] || '').trim()) {
        this.root.querySelector(`[data-err="${m.id}"]`).textContent = 'Please add your message.'; bad = true;
      }
    });
    if (bad) return;
    this.add(this.root.getElementById('addMain'), { productId: p.id, path: p.path, chosen: this.state.chosen, text: this.state.text });
  }

  /* ---------------- images + reveal */
  prepImages(scope) {
    scope.querySelectorAll('.well img').forEach((im) => {
      if (im.complete && im.naturalWidth) im.classList.add('ok');
      else { im.addEventListener('load', () => im.classList.add('ok'), { once: true }); im.addEventListener('error', () => im.classList.add('ok'), { once: true }); }
    });
  }

  reveal(scope) {
    const els = scope.querySelectorAll('[data-r]:not(.in)');
    if (RM || typeof IntersectionObserver !== 'function') { els.forEach((el) => el.classList.add('in')); return; }
    if (!this.io) {
      this.io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); this.io.unobserve(en.target); }
      }), { rootMargin: '0px 0px -8% 0px' });
    }
    els.forEach((el) => this.io.observe(el));
    // safety net: never leave content invisible if the observer can't see it (e.g. inside the editor)
    setTimeout(() => scope.querySelectorAll('[data-r]:not(.in)').forEach((el) => el.classList.add('in')), 2500);
  }
}

// The old Wix footer strip / mobile page background are maroon in the Editor; repaint them pink.
(function pinkWix() {
  const fix = () => document.querySelectorAll('#SITE_FOOTER div, [id^="bgLayers_pageBackground"] div').forEach((e) => {
    if (getComputedStyle(e).backgroundColor === 'rgb(167, 10, 63)') e.style.setProperty('background-color', PINK, 'important');
  });
  if (typeof document === 'undefined' || !document.addEventListener) return;
  const st = document.createElement('style');
  st.textContent = '#SITE_FOOTER [data-testid="richTextElement"], #SITE_FOOTER [data-testid="richTextElement"] *{color:#1f1a1a!important}';
  (document.head || document.documentElement).appendChild(st);
  document.addEventListener('DOMContentLoaded', fix); window.addEventListener('load', fix);
  [1500, 4000, 9000].forEach((t) => setTimeout(fix, t));
})();
// Wix animates between pages. Home's navbar floats while scrolled, so the animation drew it twice (old spot and top); switch pages without it.
if (typeof window !== 'undefined' && !window.lhNoVt) {
  window.lhNoVt = true; // this script can load twice (CDN + Velo)
  ['pageswap', 'pagereveal'].forEach((n) => window.addEventListener(n, (e) => { if (e.viewTransition) e.viewTransition.skipTransition(); }));
}
if (!customElements.get('lh-ui')) customElements.define('lh-ui', LhUi);
// The Editor keeps Wix's default tag name unless it's changed there; answer to that name too.
if (!customElements.get('wix-default-custom-element')) {
  customElements.define('wix-default-custom-element', class extends LhUi {});
}
