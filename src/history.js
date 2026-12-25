// Main page: "My recent games". A popup lists the boards played last
// (saved by the game pages, key logic-puzzles:history): a preview of the
// board, the game name, when it was made, and whether it was solved.
// A click opens the board with its progress; the share button passes on
// the puzzle link. The same rows show the puzzles of a collection
// (window.PuzzleRow, used by collections.js).

(() => {
  const $ = (id) => document.getElementById(id);
  const SHARE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><line x1="8.6" y1="10.6" x2="15.4" y2="7.4"/><line x1="8.6" y1="13.4" x2="15.4" y2="16.6"/></svg>';
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="4 12.5 9.5 18 20 6.5"/></svg>';

  function entries() {
    try {
      const list = JSON.parse(localStorage.getItem('logic-puzzles:history') || '[]');
      return Array.isArray(list) ? list.filter((e) => e && typeof e.g === 'string' && /^[a-z0-9-]+$/.test(e.g) && e.id && e.sid) : [];
    } catch { return []; }
  }

  // Link to a game page; the address of this page is the base.
  const pageUrl = (e, query) => new URL(`${e.g}/index.html?${query}`, location.href).href;

  // One puzzle: e = { g, name, id (puzzle), sid (with the board, or the
  // puzzle), when (ms), state ('Solved', 'In progress' or none), solved }.
  // status: where the share button reports.
  function row(e, status) {
    const li = document.createElement('li');
    li.className = 'history-item';
    const open = document.createElement('a');
    open.className = 'history-open';
    // from=recent: the game then leaves without asking while unchanged.
    open.href = pageUrl(e, `game-id=${e.sid}&from=recent`);
    const preview = document.createElement('span');
    preview.className = 'history-preview';
    const frame = document.createElement('iframe');
    frame.loading = 'lazy';
    frame.tabIndex = -1;
    frame.title = I18n.t('{name} board', e);
    frame.src = pageUrl(e, `preview=${e.sid}`);
    preview.appendChild(frame);
    if (e.solved) {
      const tick = document.createElement('span');
      tick.className = 'history-tick';
      tick.innerHTML = TICK;
      preview.appendChild(tick);
    }
    const text = document.createElement('span');
    text.className = 'history-text';
    const name = document.createElement('b');
    name.textContent = e.name || e.g;
    const when = document.createElement('span');
    when.textContent = new Date(e.when).toLocaleString(I18n.locale, { dateStyle: 'medium', timeStyle: 'short' });
    text.append(name, when);
    // The state in words too, not only the tick.
    if (e.state) {
      const state = document.createElement('span');
      state.className = 'history-state' + (e.solved ? ' solved' : '');
      state.textContent = e.state;
      text.append(state);
    }
    open.append(preview, text);
    const share = document.createElement('button');
    share.type = 'button';
    share.className = 'history-share icon-btn';
    share.title = I18n.t('Share this puzzle');
    share.setAttribute('aria-label', I18n.t('Share this {name} puzzle', e));
    share.innerHTML = SHARE;
    share.addEventListener('click', () => sharePuzzle(e, status));
    li.append(open, share);
    return li;
  }

  // The phone's share sheet where there is one, else copy the link.
  function sharePuzzle(e, status) {
    const url = pageUrl(e, `game-id=${e.id}`);
    if (navigator.share) {
      navigator.share({ title: `${e.name} — ${I18n.t('Logic Puzzles')}`, url }).catch(() => { /* closed */ });
      return;
    }
    const failed = () => { status.textContent = I18n.t('Copy this link: {url}', { url }); };
    if (!navigator.clipboard?.writeText) { failed(); return; }
    navigator.clipboard.writeText(url).then(() => { status.textContent = I18n.t('Link to this {name} puzzle copied.', e); }, failed);
  }

  $('history-btn').addEventListener('click', () => {
    const list = entries();
    const status = $('history-status');
    $('history-list').replaceChildren(...list.map((e) => row(
      { ...e, when: e.created, state: I18n.t(e.solved ? 'Solved' : 'In progress') }, status)));
    $('history-empty').hidden = list.length > 0;
    $('history-status').textContent = '';
    $('modal-history').hidden = false;
  });
  $('btn-history-close').addEventListener('click', () => { $('modal-history').hidden = true; });
  $('modal-history').addEventListener('click', (ev) => { if (ev.target === $('modal-history')) $('modal-history').hidden = true; });
  window.PuzzleRow = row;
})();
