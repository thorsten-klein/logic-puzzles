// Shared parts of every page: a fullscreen button at the right end of
// the topbar (hidden where the browser has no fullscreen support),
// settings (language, full reload), dark mode, zoom
// buttons for the game board, the author footer with the license link,
// a wake lock that keeps the screen on, and no animations on e-book
// readers.

(() => {
  // E-book readers: html.eink turns all animations off (see CSS). Most
  // of them can only be told by the browser name; PocketBook says that
  // its screen is fast. Kindle Fire is a tablet with a normal screen.
  if (/pocketbook|kindle(?! fire)|kobo|tolino/i.test(navigator.userAgent) || window.matchMedia?.('(update: slow)').matches) {
    document.documentElement.classList.add('eink');
    // The logo has its own animation: use its still version. The CSS of
    // the page does not reach into images.
    for (const img of document.querySelectorAll('img[src$="logo.svg"]')) img.src += '#still';
    for (const link of document.querySelectorAll('link[rel="icon"]')) link.href += '#still';
  }

  // Dark mode: html[data-theme] from the saved choice, else from the
  // system setting. A button in the top bar switches it.
  const THEME = 'logic-puzzles:theme';
  const saved = () => { try { return localStorage.getItem(THEME); } catch { return null; } };
  const systemDark = () => !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const isDark = () => (saved() ? saved() === 'dark' : systemDark());
  const applyTheme = () => { document.documentElement.dataset.theme = isDark() ? 'dark' : 'light'; };
  applyTheme();
  const MOON = '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>';
  const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  let showTheme = () => {};
  // The main page has the button in its HTML; on other
  // pages it is made here, at the end of the top bar.
  function themeButton() {
    let btn = document.getElementById('theme-btn');
    const actions = document.getElementById('topbar-actions');
    if (!btn && !actions) return;
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'theme-btn';
      btn.className = 'topbar-btn';
      btn.type = 'button';
      actions.appendChild(btn);
    }
    const show = showTheme = () => {
      const dark = isDark();
      btn.title = I18n.t(dark ? 'Light mode' : 'Dark mode');
      btn.setAttribute('aria-label', btn.title);
      btn.setAttribute('aria-pressed', String(dark));
      btn.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${dark ? SUN : MOON}</svg>`;
    };
    btn.addEventListener('click', () => {
      try { localStorage.setItem(THEME, isDark() ? 'light' : 'dark'); } catch { /* no storage */ }
      applyTheme();
      show();
    });
    show();
  }
  // "My recent games" in the top bar of the main page, before the dark
  // mode button: opens the list.
  function recentButton() {
    const actions = document.getElementById('topbar-actions');
    const list = document.getElementById('history-btn');
    if (!actions || !list || document.getElementById('btn-topbar-recent')) return;
    const btn = document.createElement('button');
    btn.id = 'btn-topbar-recent';
    btn.className = 'topbar-btn';
    btn.type = 'button';
    btn.title = I18n.t('My recent games');
    btn.setAttribute('aria-label', btn.title);
    btn.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>';
    btn.addEventListener('click', () => list.click());
    const theme = document.getElementById('theme-btn');
    if (theme?.parentNode === actions) theme.before(btn);
    else actions.appendChild(btn);
  }

  // Keyboardless mode: numbers are picked in a popup, not typed (see
  // pickInput in shell.js). On by default.
  const NO_KEYS = 'logic-puzzles:keyboardless';
  const keyboardless = () => {
    let v = null;
    try { v = localStorage.getItem(NO_KEYS); } catch { /* no storage */ }
    return v !== 'off';
  };

  // Settings: a button before the dark mode button opens a popup to pick
  // the language, one flag each, and to switch the keyboardless mode. Drawn flags: Windows has no flag emoji.
  // "Full reload of the page" is there on every page. On the main page it
  // also has "Clear saved data" (clear.js).
  const STRIPES = [0, 2, 4, 6, 8, 10, 12].map((y) => `<rect y="${y}" width="24" height="1"/>`).join('');
  const STARS = [1, 2.5, 4, 5.5].flatMap((y) => [1.5, 3.5, 5.5, 7.5].map((x) => `<circle cx="${x}" cy="${y}" r="0.4"/>`)).join('');
  const FLAGS = [
    { lang: 'en', name: 'English', svg: `<svg viewBox="0 0 24 13" preserveAspectRatio="none" aria-hidden="true"><rect width="24" height="13" fill="#fff"/><g fill="#b22234">${STRIPES}</g><rect width="9.6" height="7" fill="#3c3b6e"/><g fill="#fff">${STARS}</g></svg>` },
    { lang: 'de', name: 'Deutsch', svg: '<svg viewBox="0 0 24 15" preserveAspectRatio="none" aria-hidden="true"><rect width="24" height="5"/><rect y="5" width="24" height="5" fill="#d00"/><rect y="10" width="24" height="5" fill="#ffce00"/></svg>' },
  ];
  const TRASH = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="4 7 20 7"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><line x1="10" y1="11" x2="10" y2="16"/><line x1="14" y1="11" x2="14" y2="16"/></svg>';
  const RELOAD = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><polyline points="20 4 20 9 15 9"/></svg>';

  // "Full reload of the page": a normal reload takes scripts and styles from
  // the browser cache. Fetch every file of the site again past the cache
  // (that also updates the cache), then reload. Files: those of this page,
  // of the main page and of each game page. An open game goes on: its
  // board is saved.
  const ROOT = new URL('../', document.currentScript.src).href;
  const fresh = (url) => fetch(url, { cache: 'reload' });
  const filesOf = (html, base) => [...html.querySelectorAll('script[src], link[rel="stylesheet"][href], img[src]')]
    .map((el) => new URL(el.getAttribute('src') || el.getAttribute('href'), base).href);
  async function loadNewest() {
    const status = document.getElementById('reload-status');
    document.getElementById('reload-btn').disabled = true;
    const games = GAMES.filter((g) => g.status === 'available').map((g) => `${ROOT}${g.slug}/index.html`);
    const here = location.href.split('#')[0];
    const pages = [...new Set([here, `${ROOT}index.html`, ...games])];
    const all = pages.length;
    const done = new Set();
    const get = (url) => (done.has(url) ? null : (done.add(url), fresh(url).catch(() => null)));
    let n = 0;
    const page = async (url) => {
      const res = await get(url);
      if (res?.ok) {
        const html = new DOMParser().parseFromString(await res.text(), 'text/html');
        await Promise.all(filesOf(html, url).map(get));
      }
      status.textContent = I18n.t('Loading the newest files… {n} of {all} pages', { n: ++n, all });
    };
    // This page first. Then a few at a time: each worker takes the next
    // page when done.
    await page(pages.shift());
    const worker = () => (pages.length ? page(pages.shift()).then(worker) : null);
    await Promise.all(Array.from({ length: 6 }, worker));
    location.reload();
  }

  function settingsButton() {
    const theme = document.getElementById('theme-btn');
    if (!theme || document.getElementById('settings-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'settings-btn';
    btn.className = 'topbar-btn';
    btn.type = 'button';
    btn.title = I18n.t('Settings');
    btn.setAttribute('aria-label', btn.title);
    btn.innerHTML = '<svg class="icon" viewBox="0 0 24 26" aria-hidden="true"><path d="M10.3 3h3.4l.5 2.6 1.6.7 2.2-1.5 2.4 2.4-1.5 2.2.7 1.6 2.6.5v3.4l-2.6.5-.7 1.6 1.5 2.2-2.4 2.4-2.2-1.5-1.6.7-.5 2.6h-3.4l-.5-2.6-1.6-.7-2.2 1.5-2.4-2.4 1.5-2.2-.7-1.6L1.8 14.9v-3.4l2.6-.5.7-1.6-1.5-2.2L6 4.8l2.2 1.5 1.6-.7z"/><circle cx="12" cy="13.2" r="3.4"/></svg>';
    theme.before(btn);
    const flag = (f) => `<button type="button" class="lang-btn" data-lang="${f.lang}" lang="${f.lang}" aria-pressed="${f.lang === I18n.lang}">${f.svg}<span>${f.name}</span></button>`;
    document.body.insertAdjacentHTML('beforeend', `<div id="modal-settings" class="modal" hidden><div class="modal-content">
  <h2>${I18n.t('Settings')}</h2>
  <fieldset class="lang-pick"><legend>${I18n.t('Language')}</legend>${FLAGS.map(flag).join('')}</fieldset>
  ${I18n.lang === 'en' ? '' : `<p>${I18n.t('Hints in the games are in English for now.')}</p>`}
  <fieldset class="level-pick"><legend>${I18n.t('Experience level')}</legend>${Levels.cards(ROOT)}
    <p>${I18n.t('New puzzles get extra clues for your level. Each game can have its own level: pick it on its start screen.')}</p></fieldset>
  <button id="keyboardless-btn" class="switch" type="button" role="switch"><span>${I18n.t('Keyboardless mode')}<small>${I18n.t('Tap a cell to pick its value')}</small></span><i aria-hidden="true"></i></button>
  ${window.openClearData ? `<button id="clear-btn" class="icon-btn" type="button">${TRASH}${I18n.t('Clear saved data')}</button>` : ''}
  <div class="reload">
    <p><b>${I18n.t('Page looks out of date?')}</b> ${I18n.t('Load the newest files of the site, then reload.')}</p>
    <button id="reload-btn" class="icon-btn" type="button">${RELOAD}${I18n.t('Full reload of the page')}</button>
    <p id="reload-status" class="status"></p>
  </div>
  <div class="actions"><button id="btn-settings-close" class="primary" type="button">${I18n.t('Close')}</button></div>
</div></div>`);
    const modal = document.getElementById('modal-settings');
    const keys = document.getElementById('keyboardless-btn');
    const showKeys = () => keys.setAttribute('aria-checked', String(keyboardless()));
    keys.addEventListener('click', () => {
      try { localStorage.setItem(NO_KEYS, keyboardless() ? 'off' : 'on'); } catch { /* no storage */ }
      showKeys();
    });
    const showLevel = () => Levels.show(modal, Levels.general());
    Levels.onPick(modal, (n) => { Levels.setGeneral(n); showLevel(); });
    btn.addEventListener('click', () => { showKeys(); showLevel(); modal.hidden = false; });
    showKeys();
    document.getElementById('btn-settings-close').addEventListener('click', () => { modal.hidden = true; });
    document.getElementById('clear-btn')?.addEventListener('click', () => { modal.hidden = true; window.openClearData(); });
    document.getElementById('reload-btn').addEventListener('click', loadNewest);
    modal.addEventListener('click', (ev) => {
      if (ev.target === modal) modal.hidden = true;
      const pick = ev.target.closest('.lang-btn');
      if (pick) I18n.set(pick.dataset.lang);
    });
  }

  // Other tabs and a changed system setting follow along.
  const follow = () => { applyTheme(); showTheme(); };
  window.addEventListener('storage', (e) => { if (e.key === THEME || e.key === null) follow(); });
  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', follow);

  const ENTER = '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>';
  const EXIT = '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>';
  const doc = document;
  // The license sits next to the src folder this script comes from.
  const licenseUrl = new URL('../LICENSE', doc.currentScript.src).href;
  const current = () => doc.fullscreenElement || doc.webkitFullscreenElement;
  const supported = doc.fullscreenEnabled || doc.webkitFullscreenEnabled;

  // Some browsers (PocketBook) say they can do fullscreen, but ignore the
  // request: no change and no error. Then the button goes away for good.
  const NO_FULL = 'logic-puzzles:no-fullscreen';
  const ignored = () => { try { return !!localStorage.getItem(NO_FULL); } catch { return false; } };
  function enterFullscreen(btn) {
    const el = doc.documentElement;
    let answered = false;
    const answer = () => { answered = true; };
    const events = ['fullscreenchange', 'webkitfullscreenchange', 'fullscreenerror', 'webkitfullscreenerror'];
    for (const ev of events) doc.addEventListener(ev, answer, { once: true });
    (el.requestFullscreen || el.webkitRequestFullscreen).call(el)?.then(answer, answer);
    setTimeout(() => {
      for (const ev of events) doc.removeEventListener(ev, answer);
      if (answered || current()) return;
      btn.hidden = true;
      try { localStorage.setItem(NO_FULL, '1'); } catch { /* no storage */ }
    }, 1500);
  }

  function add() {
    const actions = doc.getElementById('topbar-actions');
    if (!actions || doc.getElementById('btn-topbar-fullscreen')) return;
    const btn = doc.createElement('button');
    btn.id = 'btn-topbar-fullscreen';
    btn.className = 'topbar-btn';
    btn.type = 'button';
    btn.hidden = !supported || ignored();
    const show = () => {
      const on = !!current();
      btn.title = I18n.t(on ? 'Leave fullscreen' : 'Fullscreen');
      btn.setAttribute('aria-label', btn.title);
      btn.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${on ? EXIT : ENTER}</svg>`;
    };
    btn.addEventListener('click', () => {
      if (current()) (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
      else enterFullscreen(btn);
    });
    doc.addEventListener('fullscreenchange', show);
    doc.addEventListener('webkitfullscreenchange', show);
    show();
    actions.appendChild(btn);
  }

  // GitHub mark (Octicons "mark-github").
  const GITHUB = 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z';

  function addFooter() {
    if (doc.getElementById('site-footer')) return;
    const foot = doc.createElement('footer');
    foot.id = 'site-footer';
    foot.innerHTML =
      '<a href="https://buymeacoffee.com/thorsten.klein" target="_blank" rel="noopener">Created and designed by Thorsten Klein</a>' +
      '<a class="gh" href="https://github.com/thorsten-klein/logic-puzzles" target="_blank" rel="noopener" title="Logic Puzzles on GitHub" aria-label="Logic Puzzles source code on GitHub">' +
      `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${GITHUB}"/></svg></a>` +
      `<span aria-hidden="true">·</span><a href="${licenseUrl}">MIT License</a>`;
    I18n.page(foot);
    (doc.getElementById('app') || doc.body).appendChild(foot);
  }

  // Zoom buttons (magnifier − and +) in the bottom left corner of the game
  // screen. They scale the board; phones often can not pinch-zoom here.
  // By default the board is as big as possible with the Next button still
  // on the screen. The buttons step from there. The board never grows
  // wider than its space. The step is kept per puzzle. The third button
  // fits the board to the space: as big as the width and the height
  // allow.
  const STEPS = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2, 2.5, 3];
  const LENS = '<circle cx="10" cy="10" r="6.5"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="7" y1="10" x2="13" y2="10"/>';
  function addZoom() {
    const wrap = doc.getElementById('board-wrap');
    if (!wrap || doc.getElementById('zoom-box')) return;
    const key = 'zoomstep:' + location.pathname.split('/').at(-2);
    let i = STEPS.indexOf(1), fit = false;
    try {
      const v = localStorage.getItem(key), z = Number(v);
      if (v === 'fit') fit = true; else if (STEPS.includes(z)) i = STEPS.indexOf(z);
    } catch { /* no storage */ }
    const box = doc.createElement('div');
    box.id = 'zoom-box';
    const button = (id, title, plus) => {
      const b = doc.createElement('button');
      b.id = id;
      b.type = 'button';
      b.title = title;
      b.setAttribute('aria-label', title);
      b.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${LENS}${plus ? '<line x1="10" y1="7" x2="10" y2="13"/>' : ''}</svg>`;
      return b;
    };
    const out = button('btn-zoom-out', I18n.t('Smaller board'), false);
    const inn = button('btn-zoom-in', I18n.t('Bigger board'), true);
    const max = button('btn-zoom-fit', I18n.t('Fit board to screen'), false);
    max.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="14 4 20 4 20 10"/><polyline points="10 20 4 20 4 14"/><line x1="20" y1="4" x2="13.5" y2="10.5"/><line x1="4" y1="20" x2="10.5" y2="13.5"/></svg>';
    // Board size without zoom, or null while it is not shown. The height
    // comes from the wrapper: it includes the margin some boards have.
    const natural = () => {
      const board = wrap.firstElementChild;
      const now = Number(wrap.style.getPropertyValue('--board-zoom')) || 1;
      const r = board ? board.getBoundingClientRect() : null;
      return r?.width && wrap.clientWidth ? { w: r.width / now, h: wrap.getBoundingClientRect().height / now } : null;
    };
    // Height from the top of the board to the sticky footer (8px margin).
    const room = () => window.innerHeight - (wrap.getBoundingClientRect().top + window.scrollY) -
      (doc.getElementById('site-footer')?.offsetHeight || 0) - 8;
    // Height of the text and buttons below the board, down to the Next button.
    const belowHeight = () => {
      const next = doc.getElementById('btn-regen-similar');
      return next?.offsetHeight ? next.getBoundingClientRect().bottom - wrap.getBoundingClientRect().bottom : 0;
    };
    // Fit: as big as the width and the height allow (at least 120px high).
    const fitZoom = (n) => Math.min((wrap.clientWidth + 1) / n.w, Math.max(room(), 120) / n.h);
    // Zoom at step 1: as big as possible with the Next button on the
    // screen. Very low screens have no room for that (board under 200px):
    // there only the board fits.
    const base = (n) => {
      const left = room() - belowHeight();
      return left >= 200 ? Math.min((wrap.clientWidth + 1) / n.w, left / n.h) : fitZoom(n);
    };
    // Largest step at which the board still fits the width.
    const maxStep = (n) => {
      let j = 0;
      // A little slack for sub-pixel sizes. Step 1 always fits.
      while (j < STEPS.length - 1 && base(n) * STEPS[j + 1] * n.w <= (wrap.clientWidth + 1) * 1.01) j++;
      return j;
    };
    // Give the board the size of the current step, or the fit size.
    const setZoom = () => {
      // Never wider than the space, even at the first step.
      // Lines snap to whole pixels, so the size is not exact at once:
      // measure again and correct it.
      for (let pass = 0; pass < 3; pass++) {
        const m = natural();
        const z = fit ? fitZoom(m) : Math.min(base(m) * STEPS[i], (wrap.clientWidth + 1) / m.w);
        wrap.style.setProperty('--board-zoom', z.toFixed(4));
      }
      // Still a bit too wide (the lines snapped up): shrink a little.
      for (let pass = 0; pass < 5; pass++) {
        const now = Number(wrap.style.getPropertyValue('--board-zoom'));
        if (natural().w * now <= wrap.clientWidth + 1.5) break;
        wrap.style.setProperty('--board-zoom', (now * 0.997).toFixed(4));
      }
    };
    const apply = (save) => {
      const n = natural();
      if (!n) return;
      const top = maxStep(n);
      if (i > top) i = top;  // shrink when it does not fit (new board, smaller window)
      setZoom();
      out.disabled = !fit && i === 0;
      inn.disabled = fit || i >= top;
      max.setAttribute('aria-pressed', String(fit));
      if (save) {
        try {
          if (fit) localStorage.setItem(key, 'fit');
          else if (STEPS[i] === 1) localStorage.removeItem(key);
          else localStorage.setItem(key, STEPS[i]);
        } catch { /* no storage */ }
      }
    };
    // Out of fit: the largest step below the fit size.
    const leaveFit = () => {
      const n = natural();
      fit = false;
      if (!n) return;
      const f = fitZoom(n);
      i = 0;
      while (i < STEPS.length - 1 && base(n) * STEPS[i + 1] < f - 0.001) i++;
    };
    out.addEventListener('click', () => {
      if (fit) leaveFit(); else i = Math.max(0, i - 1);
      apply(true);
    });
    inn.addEventListener('click', () => { i += 1; apply(true); });
    // Fit again returns to the step from before.
    let before = i;
    max.addEventListener('click', () => {
      if (fit) { fit = false; i = before; } else { before = i; fit = true; }
      apply(true);
      if (fit) window.scrollTo(0, 0);  // the whole board is in view there
    });
    box.append(out, inn, max);
    // Inside the game screen, so it hides with it.
    (doc.getElementById('game-screen') || wrap.parentElement).appendChild(box);
    new MutationObserver(() => apply(false)).observe(wrap, { childList: true });
    window.addEventListener('resize', () => apply(false));
    apply(false);
  }

  // Favourite games: a list of game slugs, the same on every page.
  const FAV_KEY = 'logic-puzzles:favourites';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 3 14.8 8.9 21.2 9.6 16.4 14 17.8 20.4 12 17.1 6.2 20.4 7.6 14 2.8 9.6 9.2 8.9"/></svg>';
  const Favs = {
    list() { try { const v = JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } },
    has(slug) { return Favs.list().includes(slug); },
    toggle(slug) {
      const now = Favs.list();
      const next = now.includes(slug) ? now.filter((x) => x !== slug) : [...now, slug];
      try { localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* no storage */ }
      // Every star for this game shows the new state.
      for (const b of doc.querySelectorAll(`.fav-star[data-slug="${slug}"]`)) Favs.paint(b);
      doc.dispatchEvent(new CustomEvent('favs-change'));
    },
    paint(b) {
      const on = Favs.has(b.dataset.slug);
      b.setAttribute('aria-pressed', String(on));
      b.title = I18n.t(on ? 'Remove from favourites' : 'Add to favourites');
      b.setAttribute('aria-label', b.title);
    },
    // Star button HTML (for pages that build HTML strings).
    html(slug) {
      const on = Favs.has(slug);
      const t = I18n.t(on ? 'Remove from favourites' : 'Add to favourites');
      return `<button type="button" class="fav-star" data-slug="${slug}" aria-pressed="${on}" title="${t}" aria-label="${t}">${STAR}</button>`;
    },
    button(slug) {
      const tmp = doc.createElement('div');
      tmp.innerHTML = Favs.html(slug);
      const b = tmp.firstChild;
      b.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); Favs.toggle(slug); });
      return b;
    },
  };
  window.Favs = Favs;

  // Games with at least one submitted puzzle (the shell adds them on Submit).
  const Played = {
    list() { try { const v = JSON.parse(localStorage.getItem('logic-puzzles:played') || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } },
    has(slug) { return Played.list().includes(slug); },
    // Time (ms) each game was last played: { slug: ms }.
    times() { try { const v = JSON.parse(localStorage.getItem('logic-puzzles:last-played') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } },
  };
  window.Played = Played;

  // Own collections of puzzles: [{ name, created, items: [{ g, name, id, added }] }].
  // g: game (folder name), id: game ID of the puzzle. Game pages add to
  // them (share popup), the main page lists, downloads and imports them.
  const COLL_KEY = 'logic-puzzles:collections';
  const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const cleanItem = (e) => (e && /^[a-z0-9-]+$/.test(e.g) && /^[\w-]+$/.test(e.id)
    ? { g: e.g, name: text(e.name, 80) || e.g, id: e.id, added: Number(e.added) || Date.now() } : null);
  const cleanColl = (c) => {
    const name = text(c?.name, 60);
    if (!name || !Array.isArray(c.items)) return null;
    return { name, created: Number(c.created) || Date.now(), items: c.items.map(cleanItem).filter(Boolean) };
  };
  const Collections = {
    list() {
      try {
        const v = JSON.parse(localStorage.getItem(COLL_KEY) || '[]');
        return Array.isArray(v) ? v.map(cleanColl).filter(Boolean) : [];
      } catch { return []; }
    },
    save(list) { try { localStorage.setItem(COLL_KEY, JSON.stringify(list)); } catch { /* no storage */ } },
    // A new, empty collection. Returns an error text, or '' when done.
    create(name) {
      const n = text(name, 60);
      if (!n) return I18n.t('Please enter a name.');
      const list = Collections.list();
      if (list.some((c) => c.name.toLowerCase() === n.toLowerCase())) return I18n.t('"{name}" already exists.', { name: n });
      Collections.save([...list, { name: n, created: Date.now(), items: [] }]);
      return '';
    },
    // New name. Returns an error text, or '' when done.
    rename(from, to) {
      const n = text(to, 60);
      if (!n) return I18n.t('Please enter a name.');
      const list = Collections.list();
      if (list.some((c) => c.name !== from && c.name.toLowerCase() === n.toLowerCase())) return I18n.t('"{name}" already exists.', { name: n });
      const c = list.find((x) => x.name === from);
      if (c) c.name = n;
      Collections.save(list);
      return '';
    },
    remove(name) { Collections.save(Collections.list().filter((c) => c.name !== name)); },
    // Takes one puzzle out of a collection.
    removeItem(name, g, id) {
      const list = Collections.list();
      const c = list.find((x) => x.name === name);
      if (c) c.items = c.items.filter((x) => !(x.g === g && x.id === id));
      Collections.save(list);
    },
    // Adds a puzzle; false when it is in the collection already.
    add(name, item) {
      const list = Collections.list();
      const c = list.find((x) => x.name === name);
      const e = cleanItem(item);
      if (!c || !e || c.items.some((x) => x.g === e.g && x.id === e.id)) return false;
      c.items.push(e);
      Collections.save(list);
      return true;
    },
    has(c, g, id) { return c.items.some((x) => x.g === g && x.id === id); },
    // File content for a download.
    json(c) { return JSON.stringify({ type: 'logic-puzzles-collection', v: 1, ...c }, null, 2); },
    // Reads a downloaded file. A collection with the same name gets the
    // new puzzles added. Returns the collection, or null if not readable.
    import(data) {
      let c;
      try { c = cleanColl(JSON.parse(data)); } catch { c = null; }
      if (!c) return null;
      const list = Collections.list();
      const old = list.find((x) => x.name.toLowerCase() === c.name.toLowerCase());
      if (old) old.items.push(...c.items.filter((e) => !Collections.has(old, e.g, e.id)));
      else list.push(c);
      Collections.save(list);
      return old || c;
    },
  };
  window.Collections = Collections;

  // Game pages: a star next to the name in the top bar and on the setup screen.
  function addFavs() {
    const slug = location.pathname.split('/').at(-2);
    const name = doc.getElementById('topbar-name');
    if (name && !name.querySelector('.fav-star')) name.appendChild(Favs.button(slug));
    const h1 = doc.querySelector('#menu-screen h1');
    if (h1 && !h1.querySelector('.fav-star')) h1.appendChild(Favs.button(slug));
  }

  // Popup header: the title in the middle and an X at the right, on one
  // line. It stays at the top while the popup scrolls. Popups without an
  // X get one that clicks their own Close or Cancel button.
  function addModalHeads() {
    for (const box of doc.querySelectorAll('.modal > .modal-content')) {
      if (box.querySelector(':scope > .modal-head')) continue;
      let x = box.querySelector(':scope > .modal-x');
      const close = box.querySelector('[id$="-close"], [id$="-cancel"]');
      if (!x && close) {
        x = doc.createElement('button');
        x.className = 'modal-x';
        x.type = 'button';
        x.title = I18n.t('Close');
        x.setAttribute('aria-label', x.title);
        x.textContent = '×';
        x.addEventListener('click', () => close.click());
      }
      const head = doc.createElement('div');
      head.className = 'modal-head';
      const title = box.querySelector(':scope > h2');
      if (title) head.append(title);
      if (x) head.append(x);
      box.prepend(head);
    }
  }

  // Keep the screen on while the page is shown. The browser drops the
  // lock when the page is hidden, so take it again when it comes back.
  // Some browsers allow it only after a tap, so a tap also tries again.
  function keepAwake() {
    if (!navigator.wakeLock) return;
    let lock = null;
    const take = async () => {
      if (doc.visibilityState !== 'visible' || (lock && !lock.released)) return;
      try { lock = await navigator.wakeLock.request('screen'); } catch { lock = null; }
    };
    doc.addEventListener('visibilitychange', take);
    doc.addEventListener('pointerdown', take);
    void take();  // never rejects: take() catches its own errors
  }

  const init = () => {
    if (doc.documentElement.classList.contains('preview')) return;  // board preview only
    recentButton(); themeButton(); settingsButton(); add(); addFooter(); addZoom(); addFavs(); addModalHeads(); keepAwake();
  };
  // Loaded at the end of <body>, before the page is done.
  doc.addEventListener('DOMContentLoaded', init);
})();
