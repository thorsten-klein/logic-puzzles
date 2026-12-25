// Main page: "Clear saved data" in the settings opens a popup to delete what this browser
// keeps for the site (localStorage). Each kind can be cleared alone, or
// all at once. The page reloads afterwards, so it shows the new state.
// It can also load the newest files of the site past the browser cache.

(() => {
  const $ = (id) => document.getElementById(id);
  // Kinds of saved data: a label and a test for the storage keys.
  const KINDS = [
    { id: 'played', label: '"New" badges (games played)', test: (k) => k === 'logic-puzzles:played' },
    { id: 'favs', label: 'Favourites', test: (k) => k === 'logic-puzzles:favourites' },
    { id: 'games', label: 'Saved games (the open puzzle of each game)', test: (k) => k.endsWith('.savedGame') },
    { id: 'history', label: 'My recent games (list on this page)', test: (k) => k === 'logic-puzzles:history' || k === 'logic-puzzles:last-played' },
    { id: 'collections', label: 'My collections', test: (k) => k === 'logic-puzzles:collections' },
    { id: 'settings', label: 'Game settings (board size and options)', test: (k) => k.endsWith('.settings') },
    { id: 'zoom', label: 'Board zoom', test: (k) => k.startsWith('zoomstep:') || k.startsWith('zoom:') },
    { id: 'hub', label: 'Main page view (view, sort and filters)', test: (k) => k === 'logic-puzzles:hub' },
    { id: 'lang', label: 'Language', test: (k) => k === 'logic-puzzles:lang' },
    { id: 'theme', label: 'Dark mode choice', test: (k) => k === 'logic-puzzles:theme' },
  ];

  const keys = () => { try { return Object.keys(localStorage); } catch { return []; } };
  const keysOf = (kind) => keys().filter((k) => kind.test(k));

  // One checkbox per kind; empty kinds are shown but can not be chosen.
  function fill() {
    $('clear-list').replaceChildren(...KINDS.map((kind) => {
      const n = keysOf(kind).length;
      const row = document.createElement('label');
      row.className = 'toggle' + (n ? '' : ' empty');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.value = kind.id;
      box.disabled = !n;
      box.addEventListener('change', refresh);
      const text = document.createElement('span');
      text.textContent = n ? I18n.t(kind.label) : I18n.t('{label}: nothing saved', { label: I18n.t(kind.label) });
      row.append(box, text);
      return row;
    }));
    refresh();
  }
  function refresh() {
    const chosen = $('clear-list').querySelectorAll('input:checked').length;
    $('btn-clear-selected').disabled = !chosen;
    $('btn-clear-all').disabled = !KINDS.some((kind) => keysOf(kind).length);
  }

  function clear(ids) {
    for (const kind of KINDS.filter((k) => ids.includes(k.id))) {
      for (const k of keysOf(kind)) { try { localStorage.removeItem(k); } catch { /* ignore */ } }
    }
    location.reload();
  }

  // "Full reload of the page": a normal reload takes scripts and styles from
  // the browser cache. Fetch every file of the site again past the cache
  // (that also updates the cache), then reload. Files: this page's, and
  // those of each game page.
  const fresh = (url) => fetch(url, { cache: 'reload' });
  const filesOf = (doc, base) => [...doc.querySelectorAll('script[src], link[rel="stylesheet"][href], img[src]')]
    .map((el) => new URL(el.getAttribute('src') || el.getAttribute('href'), base).href);
  async function loadNewest() {
    const status = $('clear-files-status');
    $('btn-clear-files').disabled = true;
    const pages = GAMES.filter((g) => g.status === 'available')
      .map((g) => new URL(`${g.slug}/index.html`, location.href).href);
    const done = new Set();
    const get = (url) => (done.has(url) ? null : (done.add(url), fresh(url).catch(() => null)));
    let n = 0;
    const page = async (url) => {
      const res = await get(url);
      if (res?.ok) {
        const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
        await Promise.all(filesOf(doc, url).map(get));
      }
      status.textContent = I18n.t('Loading the newest files… {n} of {all} pages', { n: ++n, all: pages.length + 1 });
    };
    await page(location.href.split('#')[0]);
    // A few pages at a time: each worker takes the next page when done.
    const queue = pages.slice();
    const worker = () => (queue.length ? page(queue.shift()).then(worker) : null);
    await Promise.all(Array.from({ length: 6 }, worker));
    location.reload();
  }

  $('btn-clear-files').addEventListener('click', loadNewest);
  // The button is in the settings popup (site.js).
  window.openClearData = () => { fill(); $('modal-clear').hidden = false; };
  $('btn-clear-cancel').addEventListener('click', () => { $('modal-clear').hidden = true; });
  $('modal-clear').addEventListener('click', (ev) => { if (ev.target === $('modal-clear')) $('modal-clear').hidden = true; });
  $('btn-clear-selected').addEventListener('click', () => {
    clear([...$('clear-list').querySelectorAll('input:checked')].map((b) => b.value));
  });
  $('btn-clear-all').addEventListener('click', () => clear(KINDS.map((k) => k.id)));
})();
