/*!
 * FVRD NAV — shared Favor Church Manila navbar + menu template.
 *
 * Single source of truth for every favor.church GitHub Page that uses the
 * favor.church/mnl nav bar: edit this file once, push, and every page that
 * includes it picks the change up (GitHub Pages cache may delay a few
 * minutes on other domains).
 *
 * Usage on any page:
 *   <div data-fvrd-nav data-campus="MNL"></div>
 *   <script src="https://<template-host>/nav/fvrd-nav.js" defer></script>
 *
 * Same-repo pages may use the relative path "nav/fvrd-nav.js".
 * data-campus: MNL (default) | QC | BNE | SEL — sets the pill code and which
 * campus option is marked selected. The logo always loads from this script's
 * own origin, so host pages need no assets of their own.
 */
(() => {
  'use strict';

  const me = document.currentScript;
  if (!me) return; // must be loaded as a <script src> tag
  const BASE = new URL('.', me.src);

  const CAMPUSES = [
    { code: 'MNL', label: 'MANILA', href: 'https://favor.church/mnl' },
    { code: 'QC', label: 'QUEZON CITY', href: 'https://favor.church/qc' },
    { code: 'BNE', label: 'BRISBANE', href: 'https://favor.church/bne/grow' },
    { code: 'SEL', label: 'SEOUL', href: 'https://favor.church/grow/sel' },
  ];

  const MENU = [
    { title: 'ARE YOU NEW?', links: [
      ["I'm new", 'https://favor.church/mnl/vip/'],
      ['Our Sunday Services', 'https://favor.church/checkitout'],
      ['Who we are', 'https://favor.church/mnl/about/'],
      ['Statement of Beliefs', 'https://favor.church/statementofbeliefs'],
    ] },
    { title: 'GIVE', links: [
      ['Tithes', 'https://give.favor.church/mnl#givenow'],
      ['Love Offering', 'https://give.favor.church/mnl/loveoffering'],
      ['Building Fund', 'https://give.favor.church/mnl/buildingfund'],
      ['Legacy Offering', 'https://give.favor.church/legacy'],
    ] },
    { title: 'GET INVOLVED', links: [
      ['Join a Connect Group', 'https://favor.church/mnl/connect'],
      ['Grow at Favor', 'https://favor.church/mnl/grow'],
      ['Sign up to Serve', 'https://favor.church/mnl/volunteer/'],
      ['Conferences', 'https://events.favor.church/'],
      ['Favor College', 'https://favor.church/mnl/college'],
    ] },
    { title: 'SPECIAL SERVICES', links: [
      ['Baptisms', 'https://favor.church/mnl/baptism'],
      ['Weddings', 'https://favor.church/mnl/specialservices?p=1#weddings'],
      ['Funerals & Wakes', 'https://favor.church/mnl/forms?id=6035ec2c1cee3e6173ba8ca8'],
      ['Child Dedications', 'https://favor.church/mnl/specialservices?p=4#childdedications'],
      ['Other Dedications', 'https://favor.church/mnl/specialservices?p=5#dedications'],
      ['Pre-Marital Counseling', 'https://favor.church/mnl/specialservices?p=6#forever'],
    ] },
    { title: 'COMMUNITIES', links: [
      ['Favor Kids', 'https://favor.church/mnl/kids/'],
      ['Favor Youth', 'https://favor.church/mnl/youth'],
      ['Young Adults', 'https://facebook.com/favor.movement'],
      ['Favor Pro / Adults', 'https://favor.church/mnl/favorpro/'],
      ['Favor Girl', 'https://favor.church/mnl/favorgirl/'],
      ['Favor Men', 'https://www.facebook.com/groups/favormen/'],
      ['Seasoned', 'https://favor.church/mnl/seasoned'],
      ['Favor Business', 'https://favor.church/mnl/business'],
    ] },
    { title: 'CONTACT US', links: [
      ['General Inquiry', 'https://favor.church/mnl/forms'],
      ['Feedbacks & Concerns', 'https://favor.church/feedbacks-and-concerns'],
    ] },
  ];

  const SOCIALS = [
    ['Facebook', 'https://www.facebook.com/favor.mnl', 'M12 2C6.48 2 2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 17 22 12c0-5.52-4.48-10-10-10z'],
    ['YouTube', 'https://www.youtube.com/favorchurchtv/', 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z'],
    ['Instagram', 'https://www.instagram.com/favor.mnl', 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.41-11.85a1.44 1.44 0 1 0 1.43 1.44 1.44 1.44 0 0 0-1.43-1.44z'],
    ['TikTok', 'https://www.tiktok.com/@favor.church', 'M19.59 6.69a4.83 4.83 0 0 1-3.17-4.06V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .6.05.88.13V9.4a6.33 6.33 0 0 0-.88-.06A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.48v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z'],
    ['Email', 'mailto:info@favor.church', 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.24-8 5.02-8-5.02V6l8 5 8-5v2.24z'],
  ];

  const CHEV = '<svg class="fvrd-campus__chev" width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  const CHECK = '<svg class="fvrd-campus__check" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  const BURGER = '<svg width="50" height="28" viewBox="0 0 497.4 280.6" fill="#FFFFFF" aria-hidden="true"><path d="M30.5,0.5h436.4c16.6,0,30,13.4,30,30v21.6c0,16.6-13.4,30-30,30H30.5c-16.6,0-30-13.4-30-30V30.5 C0.5,13.9,13.9,0.5,30.5,0.5z"/><path d="M186.8,198.5h280.1c16.6,0,30,13.4,30,30v21.6c0,16.6-13.4,30-30,30H186.8c-16.6,0-30-13.4-30-30v-21.6 C156.8,211.9,170.2,198.5,186.8,198.5z"/></svg>';

  const CSS = `
.fvrd-nav, .fvrd-menu, #fvrd-campus { font-family: "Inter", 'Helvetica Neue', 'Lato', Helvetica, Arial, Sans-serif; }

/* ---------- navbar (favor.church/mnl template #15660) ---------- */
.fvrd-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
  padding: 12px clamp(24px, 3.5vw, 52px) 10px;
}
.fvrd-nav__brand { position: relative; display: flex; align-items: center; }
.fvrd-nav__logo { display: flex; align-items: center; text-decoration: none; }
.fvrd-nav__logo img { height: 50px; width: auto; }
.fvrd-nav__menu-cluster { display: flex; align-items: center; justify-content: flex-end; gap: 18px; }
/* <button> elements: strip browser-default chrome and inherit the page font */
.fvrd-nav__menu-btn {
  background: none;
  border: 0;
  font-family: inherit;
  color: #fff;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3em;
  letter-spacing: -0.8px;
  cursor: pointer;
  user-select: none;
  padding: 0;
}
.fvrd-nav__burger { display: inline-flex; align-items: center; cursor: pointer; padding: 2px 0 0; background: none; border: 0; }
.fvrd-nav__burger svg { display: block; height: 28px; width: auto; }

/* campus dropdown — fvrd-campus styles from favor.church/mnl */
#fvrd-campus{position:relative;display:inline-flex!important;align-items:center;margin-left:16px;padding-left:16px;border-left:1px solid rgba(255,255,255,.28);vertical-align:middle;white-space:nowrap;font-family:inherit}
#fvrd-campus .fvrd-campus__btn{display:inline-flex!important;align-items:center;gap:7px!important;background:none!important;border:0!important;padding:6px 2px!important;cursor:pointer!important;color:#fff!important;font-size:12px!important;font-weight:600!important;letter-spacing:.09em!important;line-height:1!important;text-transform:uppercase!important;font-family:inherit!important;-webkit-tap-highlight-color:transparent}
#fvrd-campus .fvrd-campus__btn:hover .fvrd-campus__code{opacity:.8}
#fvrd-campus .fvrd-campus__chev{width:9px;height:9px;flex:none;color:#fff!important;transition:transform .2s ease;opacity:.9}
#fvrd-campus.is-open .fvrd-campus__chev{transform:rotate(180deg)}
#fvrd-campus .fvrd-campus__menu{position:absolute;top:calc(100% + 10px);left:-8px;min-width:158px;padding:8px;background:#fff!important;border-radius:16px;box-shadow:0 14px 36px rgba(0,0,0,.2),0 3px 10px rgba(0,0,0,.1);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .18s ease,transform .18s ease,visibility .18s;z-index:99999}
#fvrd-campus.is-open .fvrd-campus__menu{opacity:1;visibility:visible;transform:translateY(0)}
#fvrd-campus .fvrd-campus__opt{display:flex!important;align-items:center;justify-content:space-between;gap:16px;padding:11px 13px!important;border-radius:10px;color:#1a1a1a!important;font-size:12px!important;font-weight:600!important;letter-spacing:.09em!important;text-transform:uppercase!important;text-decoration:none!important;font-family:inherit!important;line-height:1!important;background:none!important;transition:background .15s ease}
#fvrd-campus .fvrd-campus__opt:hover{background:#f5f1eb!important}
#fvrd-campus .fvrd-campus__opt.is-selected{background:#fceee3!important}
#fvrd-campus .fvrd-campus__check{width:14px;height:14px;flex:none;color:#f05a28!important;opacity:0}
#fvrd-campus .fvrd-campus__opt.is-selected .fvrd-campus__check{opacity:1}
@media (max-width:767px){
  #fvrd-campus .fvrd-campus__btn{font-size:11px!important;gap:5px!important}
  #fvrd-campus[data-mounted="1"]{position:absolute!important;left:100%;top:50%!important;transform:translateY(-50%)!important;margin-left:10px!important;padding-left:10px!important}
}

/* ---------- menu panel (favor.church/mnl popup #15655) ---------- */
.fvrd-menu {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(420px, 100%);
  background: #0b0b0b;
  color: #fff;
  z-index: 100;
  padding: 22px 26px 40px;
  overflow-y: auto;
  transform: translateX(100%);
  visibility: hidden;
  transition: transform 0.28s ease, visibility 0.28s;
}
.fvrd-menu.is-open { transform: translateX(0); visibility: visible; }
/* close sits top-LEFT, on the opposite side from the right-aligned social
   row — at top-right it landed directly on top of the envelope icon */
.fvrd-menu__close {
  position: absolute;
  top: 29px;
  left: 26px;
  font-family: inherit;
  font-size: 20px;
  cursor: pointer;
  color: #fff;
  line-height: 1;
  padding: 6px;
  background: none;
  border: 0;
}
.fvrd-menu__social { display: flex; justify-content: flex-end; gap: 26px; margin: 12px 0 26px; }
.fvrd-menu__social a { color: #fff; display: inline-flex; }
.fvrd-menu__social svg { width: 22px; height: 22px; }
.fvrd-menu__social a:hover { color: #FF5500; }
.fvrd-menu__cta {
  display: block;
  text-align: center;
  text-decoration: none;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.03em;
  border-radius: 999px;
  padding: 12px;
  margin-bottom: 12px;
}
.fvrd-menu__cta--orange { background: #FF5500; color: #fff; }
.fvrd-menu__cta--ghost { border: 1.5px solid #fff; color: #fff; }
.fvrd-menu__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 14px; margin-top: 22px; }
.fvrd-menu__grid section { background: #161616; border-radius: 10px; padding: 0 14px 12px; overflow: hidden; }
.fvrd-menu__grid h4 {
  background: #fff;
  color: #111;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-align: center;
  border-radius: 999px;
  padding: 7px 8px;
  margin: 0 -14px 10px;
}
.fvrd-menu__grid a {
  display: block;
  color: #fff;
  text-decoration: none;
  font-size: 13.5px;
  line-height: 1.45;
  padding: 3.5px 0;
}
.fvrd-menu__grid a:hover { color: #FF5500; }

@media (max-width: 900px) {
  .fvrd-nav { min-height: 58px; }
  .fvrd-nav__logo img { height: 42px; }
  .fvrd-nav__menu-btn { font-size: 1.125rem; letter-spacing: -0.3px; }
  .fvrd-nav__burger svg { height: 24px; }
  .fvrd-menu__grid { gap: 14px 10px; }
}
`;

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  function buildHeader(campusCode) {
    const current = CAMPUSES.find((c) => c.code === campusCode) || CAMPUSES[0];
    const opts = CAMPUSES.map((c) =>
      `<a class="fvrd-campus__opt${c.code === current.code ? ' is-selected' : ''}" role="option" aria-selected="${c.code === current.code}" href="${c.href}"><span>${c.label}</span>${CHECK}</a>`
    ).join('\n          ');
    return `
<header class="fvrd-nav">
  <div class="fvrd-nav__brand">
    <a class="fvrd-nav__logo" href="${current.href}">
      <img src="${new URL('assets/logo-manila-white.png', BASE)}" alt="Favor ${current.label.charAt(0) + current.label.slice(1).toLowerCase()} web logo" width="989" height="300">
    </a>
    <div id="fvrd-campus" class="fvrd-campus" data-campus="${current.code}" data-mounted="1">
      <button type="button" class="fvrd-campus__btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Select campus — current: ${current.label}">
        <span class="fvrd-campus__code">${current.code}</span>
        ${CHEV}
      </button>
      <div class="fvrd-campus__menu" role="listbox" aria-label="Campus">
        ${opts}
      </div>
    </div>
  </div>
  <div class="fvrd-nav__menu-cluster">
    <button type="button" class="fvrd-nav__menu-btn">MENU</button>
    <button type="button" class="fvrd-nav__burger" aria-label="Open menu" aria-expanded="false">${BURGER}</button>
  </div>
</header>`;
  }

  function buildMenu() {
    const socials = SOCIALS.map(([label, href, path]) =>
      `<a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} aria-label="${label}"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${path}"/></svg></a>`
    ).join('\n      ');
    const cards = MENU.map((sec) =>
      `<section><h4>${sec.title}</h4>${sec.links.map(([t, href]) => `<a href="${esc(href)}"${href.startsWith('http') && !href.includes('favor.church') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`).join('')}</section>`
    ).join('\n      ');
    return `
<div class="fvrd-menu" id="fvrd-menu" aria-label="Menu">
  <button type="button" class="fvrd-menu__close" aria-label="Close menu">&#10005;</button>
  <div class="fvrd-menu__social">
      ${socials}
  </div>
  <a class="fvrd-menu__cta fvrd-menu__cta--orange" href="https://favor.church/manilanews">MANILA EVENTS</a>
  <a class="fvrd-menu__cta fvrd-menu__cta--ghost" href="https://favor.church/mnl/prayer/">NEED PRAYER?</a>
  <div class="fvrd-menu__grid">
      ${cards}
  </div>
</div>`;
  }

  function init() {
    const mount = document.querySelector('[data-fvrd-nav]') || document.body;
    const campus = (mount.getAttribute('data-campus') || 'MNL').toUpperCase();

    // fonts: only inject if the host page doesn't already load Inter
    if (!document.querySelector('link[href*="family=Inter"]')) {
      const font = document.createElement('link');
      font.rel = 'stylesheet';
      font.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap';
      document.head.appendChild(font);
    }

    const style = document.createElement('style');
    style.id = 'fvrd-nav-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    if (mount !== document.body) {
      mount.outerHTML = buildHeader(campus);
    } else {
      document.body.insertAdjacentHTML('afterbegin', buildHeader(campus));
    }
    document.body.insertAdjacentHTML('beforeend', buildMenu());

    // campus dropdown
    const campusEl = document.getElementById('fvrd-campus');
    const campusBtn = campusEl.querySelector('.fvrd-campus__btn');
    const closeCampus = () => { campusEl.classList.remove('is-open'); campusBtn.setAttribute('aria-expanded', 'false'); };
    campusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = campusEl.classList.toggle('is-open');
      campusBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => { if (!campusEl.contains(e.target)) closeCampus(); });

    // menu panel
    const menu = document.getElementById('fvrd-menu');
    const menuBtns = document.querySelectorAll('.fvrd-nav__menu-btn, .fvrd-nav__burger');
    const setMenu = (open) => {
      menu.classList.toggle('is-open', open);
      menuBtns.forEach((b) => b.setAttribute('aria-expanded', open ? 'true' : 'false'));
    };
    menuBtns.forEach((b) => b.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))));
    menu.querySelector('.fvrd-menu__close').addEventListener('click', () => setMenu(false));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeCampus(); setMenu(false); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.FvrdNav = { version: '1.0.0' };
})();
