// Shared game shell. It builds the menu, game screen and modals.
// It also handles save/resume, share links and hint browsing.
// Each game passes a small config object to PuzzleShell.start().
//
// Config:
//   id            short key, used for storage and page title
//   name          display name
//   rules         short rules text (HTML allowed)
//   size          { min, max, def, label }
//   generate(size)            -> puzzle or null
//   encode(puzzle)            -> plain JSON value
//   decode(value)             -> puzzle (throws on bad input)
//   newState(puzzle)          -> fresh player state
//   saveState(state)          -> JSON value
//   loadState(puzzle, value)  -> state
//   render(puzzle, state, opts) -> element
//       opts.readonly, opts.onChange(), opts.result (show solution),
//       opts.hint (one hint object), opts.mode (id of the chosen mode)
//   check(puzzle, state)      -> true if solved
//   hints(puzzle, state)      -> [{ reason, details?, ... }]
//                             details: a longer text, closed at first.
//                             A hint without one gets a text made of the
//                             board, the step and the rules
//   look(puzzle, state, k)    optional: what cell k shows, in a word or two,
//                             for that text ('' for nothing to say)
//   fixedEdges(puzzle)        optional: lines that belong to the puzzle
//   solvedText                optional success line
//   options                   optional toggles [{ id, label, def, excludes }];
//                             generate gets them as generate(size, opts);
//                             excludes: ids of toggles switched off when
//                             this one goes on;
//                             direct: like below, for boards with this on;
//                             rules: the full rules text with this one on
//                             (in German: '<game>:<option>' in de-rules.js).
//                             Then puzzle[id] must be true on such boards
//   direct                    true: every step is easy (for the human tests):
//                             no trying out, a hint of at most three lines
//   modes                     optional kinds of clicks [{ id, label }]: a
//                             button for each below the board; the first
//                             one is on at the start
//   changeRules(puzzle, opts) optional: the same board and answer with these
//                             options (for the Adapt popup), where more than the
//                             flags puzzle[id] changes
//   fitsRules(puzzle, opts)   optional: does the answer fit these options, as
//                             the only one? For games where decode does not check
//   ruleNotes(puzzle)         optional texts for the special rules the
//                             puzzle uses; shown above the board

const PuzzleShell = (() => {
  // Buttons to pick what a click on the board does.
  const modeButton = (m) => `<button id="mode-${m.id}" class="mode-btn" type="button" aria-pressed="false">${m.label}</button>`;
  const modesHtml = (cfg) => (cfg.modes ? '<div class="actions mode-picker">' + cfg.modes.map(modeButton).join('') + '</div>' : '');

  // Makes those buttons work. st.mode is the chosen one, at first the first.
  function startModes(modes, st, redraw) {
    const button = (m) => document.getElementById(`mode-${m.id}`);
    const pick = (id) => {
      st.mode = id;
      for (const m of modes) button(m).setAttribute('aria-pressed', String(m.id === id));
    };
    for (const m of modes) button(m).addEventListener('click', () => { pick(m.id); redraw(); });
    if (modes.length) pick(modes[0].id);
  }

  const ICONS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="icon-share" viewBox="0 0 24 24"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><line x1="8.6" y1="10.6" x2="15.4" y2="7.4"/><line x1="8.6" y1="13.4" x2="15.4" y2="16.6"/></symbol>
<symbol id="icon-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></symbol>
<symbol id="icon-back" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></symbol>
<symbol id="icon-sliders" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/><circle cx="8" cy="6" r="2.2" fill="var(--bg, #fff)"/><circle cx="16" cy="12" r="2.2" fill="var(--bg, #fff)"/><circle cx="10" cy="18" r="2.2" fill="var(--bg, #fff)"/></symbol>
<symbol id="icon-arrow-left" viewBox="0 0 24 24"><line x1="20" y1="12" x2="4" y2="12"/><polyline points="10 18 4 12 10 6"/></symbol>
<symbol id="icon-play" viewBox="0 0 24 24"><polygon points="7 4.5 19.5 12 7 19.5 7 4.5"/></symbol>
<symbol id="icon-next" viewBox="0 0 24 24"><polygon points="5 5 15 12 5 19 5 5"/><line x1="19" y1="5" x2="19" y2="19"/></symbol>
<symbol id="icon-check" viewBox="0 0 24 24"><polyline points="4 12.5 9.5 18 20 6.5"/></symbol>
<symbol id="icon-reset" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><polyline points="4 4 4 9 9 9"/></symbol>
<symbol id="icon-eye" viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>
<symbol id="icon-undo" viewBox="0 0 24 24"><polyline points="9 14 4 9 9 4"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></symbol>
<symbol id="icon-redo" viewBox="0 0 24 24"><polyline points="15 14 20 9 15 4"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></symbol>
<symbol id="icon-bulb" viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></symbol>
<symbol id="icon-book" viewBox="0 0 24 24"><path d="M2.5 5.5c3-1.3 6.3-1.3 9.5 1 3.2-2.3 6.5-2.3 9.5-1v13c-3-1.3-6.3-1.3-9.5 1-3.2-2.3-6.5-2.3-9.5-1z"/><line x1="12" y1="6.5" x2="12" y2="19.5"/></symbol>
</defs></svg>`;

  function copyField(id, label) {
    return `<label class="share-field"><span>${label}</span><div class="field-with-copy">
      <textarea id="${id}" rows="2" readonly></textarea>
      <button class="copy-btn" type="button" data-copy="${id}" title="Copy">
        <svg class="icon" aria-hidden="true"><use href="#icon-copy"/></svg></button>
      <button class="copy-btn share-btn" type="button" data-share="${id}" title="Share with an app" hidden>
        <svg class="icon" aria-hidden="true"><use href="#icon-share"/></svg></button></div></label>`;
  }

  // "Also known as" note from the hub data (games-data.js), if loaded.
  function akaHtml(cfg) {
    const g = typeof GAMES === 'undefined' ? null : GAMES.find((x) => x.slug === cfg.id);
    if (!g?.aka?.length) return '';
    return `<p class="aka">${I18n.t('This puzzle is also known as {names}.', { names: g.aka.join(', ') })}</p>`;
  }

  // Can the player ask for extra clues? Games without hints can not fill cells.
  const canAdd = (cfg) => Boolean(cfg.hints && cfg.applyHint);

  function pageHtml(cfg) {
    return `${ICONS}
<div id="app">
  <header id="topbar">
    <div id="topbar-left">
      <button id="btn-topbar-back" class="topbar-btn" title="Back to all puzzles">
        <svg class="icon" aria-hidden="true"><use href="#icon-back"/></svg></button>
      <a class="brand" href="../index.html" title="All games">
        <img class="topbar-logo" src="../img/logo.svg" alt="Logic Puzzles">
        <span id="topbar-title">Logic Puzzles</span></a>
    </div>
    <div id="topbar-name"><button id="topbar-game" type="button" title="How to play">${cfg.name}</button>
      <button id="btn-topbar-info" class="topbar-btn" type="button" title="Rules">
        <svg class="icon" aria-hidden="true"><use href="#icon-book"/></svg>Rules</button></div>
    <div id="topbar-actions">
      <button id="btn-topbar-undo" class="topbar-btn" title="Undo (Ctrl+Z)" hidden disabled>
        <svg class="icon" aria-hidden="true"><use href="#icon-undo"/></svg></button>
      <button id="btn-topbar-redo" class="topbar-btn" title="Redo (Ctrl+Y)" hidden disabled>
        <svg class="icon" aria-hidden="true"><use href="#icon-redo"/></svg></button>
      <button id="btn-topbar-hint" class="topbar-btn" title="Hint" hidden>
        <svg class="icon" aria-hidden="true"><use href="#icon-bulb"/></svg></button>
      <button id="btn-topbar-share" class="topbar-btn" title="Share this puzzle" hidden>
        <svg class="icon" aria-hidden="true"><use href="#icon-share"/></svg></button>
    </div>
  </header>
  <div id="screens">
    <div id="menu-screen" class="screen">
      <h1>${cfg.name}</h1>
      <p class="rules game-rules">${I18n.rules(cfg.id, cfg.rules)}</p>
      ${akaHtml(cfg)}
      <div id="menu-example" class="info-example"></div>
      <div id="level-settings">
      <div class="control size-control"><label>${cfg.size.label || 'Board size'}</label>
        <div class="stepper"><button id="size-dec" type="button">−</button>
          <span id="size-val"></span><button id="size-inc" type="button">+</button></div>
        <span class="size-default">${I18n.t('Default: {size}', { size: cfg.size.text ? cfg.size.text(cfg.size.def) : cfg.size.def })}</span>
        <button id="size-reset" class="icon-btn" type="button" title="Back to the default settings"><svg class="icon" aria-hidden="true"><use href="#icon-reset"/></svg>Reset</button></div>
      ${(cfg.options || []).map((o) => `<div class="control rule-control"><label class="toggle">
        <input type="checkbox" id="opt-${o.id}"><span>${o.label}</span></label></div>`).join('')}
      ${canAdd(cfg) ? `<fieldset id="game-level" class="level-pick"><legend>${I18n.t('Your level in this game')}</legend>${Levels.cards('../')}
        <p>${I18n.t('Your choice here is only for this game. To change the level for all games, open the {link}.', { link: `<button id="level-settings-btn" class="text-link" type="button">${I18n.t('general settings')}</button>` })}</p></fieldset>
      <div class="control"><label>Extra clues</label>
        <div class="stepper"><button id="clues-dec" type="button" aria-label="Fewer clues">−</button>
          <span id="clues-val"></span><button id="clues-inc" type="button" aria-label="More clues">+</button></div>
        <span id="clues-default" class="size-default"></span></div>` : ''}
      </div>
      <button id="play-btn" class="success icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-play"/></svg>Play</button>
      <button id="play-shared-btn" type="button">Play shared puzzle…</button>
      <button id="btn-menu-back" class="icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-arrow-left"/></svg>Go back</button>
      <p id="menu-status" class="status"></p>
    </div>
    <div id="game-screen" class="screen" hidden>
      <p id="rule-notes" class="rules rule-notes" hidden></p>
      <div id="board-wrap"></div>
      ${modesHtml(cfg)}
      ${cfg.controls ? `<p class="rules controls-help">${cfg.controls}</p>` : ''}
      <div class="actions">
        <button id="undo-btn" class="icon-btn" type="button" title="Undo (Ctrl+Z)" disabled><svg class="icon" aria-hidden="true"><use href="#icon-undo"/></svg>Undo</button>
        <button id="redo-btn" class="icon-btn" type="button" title="Redo (Ctrl+Y)" disabled><svg class="icon" aria-hidden="true"><use href="#icon-redo"/></svg>Redo</button>
      </div>
      <div class="actions">
        <button id="submit-btn" class="success icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-check"/></svg>Submit</button>
        ${cfg.hints ? '<button id="hint-btn" class="warning icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-bulb"/></svg>Get Hint</button>' : ''}
        <button id="reset-btn" class="icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-reset"/></svg>Reset</button>
        <button id="giveup-btn" class="orange icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-eye"/></svg>Show solution</button>
      </div>
      <div class="actions">
        <button id="btn-adapt" class="icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-sliders"/></svg>Adapt</button>
        <button id="btn-regen-similar" class="regen-btn icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-next"/></svg>Next</button>
      </div>
    </div>
  </div>
</div>
<div id="modal-submit" class="modal" hidden><div class="modal-content">
  <button id="modal-x" class="modal-x" type="button" title="Close" aria-label="Close">×</button>
  <h2 id="modal-title"></h2><p id="modal-subtitle"></p><div id="modal-board"></div>
  <div class="actions"><button id="result-share" class="icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-share"/></svg>Share this puzzle</button></div>
  <details id="submit-boards" class="modal-solution reveal" hidden><summary>Show the solution</summary>
    <p class="diff-text">Green marks your correct cells, red your mistakes, yellow what is still missing.</p>
    <div id="submit-diff"></div><p>Your solution:</p><div id="modal-mine-board"></div><p>Final solution:</p><div id="modal-solution-board"></div></details>
  <div class="actions sticky-actions"><button id="modal-continue" class="success" type="button">Continue</button>
    <button id="modal-replay" class="warning" type="button">Restart</button>
    <button id="modal-close" class="danger" type="button">Quit</button>
    <button id="modal-adapt-btn" class="icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-sliders"/></svg>Adapt</button>
    <button id="modal-regen-similar" class="regen-btn icon-btn" type="button"><svg class="icon" aria-hidden="true"><use href="#icon-next"/></svg>Next</button></div>
</div></div>
<div id="modal-solution" class="modal" hidden><div class="modal-content">
  <button id="solution-x" class="modal-x" type="button" title="Close" aria-label="Close">×</button>
  <h2 id="solution-title"></h2><p id="solution-subtitle"></p>
  <div id="solution-current" class="modal-solution"><p>Your current solution:</p><div id="solution-diff"></div>
    <button id="solution-fix" class="primary" type="button">Remove wrong entries</button></div>
    <details id="solution-fold" class="modal-solution reveal"><summary>Show the final solution</summary>
      <p>Your solution versus the final solution:</p><div id="solution-mine"></div><p>Your solution:</p><div id="solution-plain"></div><p>Final solution:</p><div id="solution-board"></div></details>
  <div class="actions sticky-actions"><button id="solution-continue" class="success" type="button">Continue</button>
    <button id="solution-replay" class="warning" type="button">Restart</button>
    <button id="solution-close" class="danger" type="button">Quit</button></div>
</div></div>
<div id="modal-share" class="modal" hidden><div class="modal-content">
  <h2>Share this puzzle</h2>
  <h3 class="share-section">Share as image</h3>
  <p>The board with a QR code below it: scan it to play.</p>
  <div class="share-image">
    <button id="btn-share-image" type="button">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><polyline points="21 17 15 11 5 20"/></svg>
      Download board as image</button>
    <button id="btn-share-image-send" type="button" hidden>
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><line x1="8.6" y1="10.6" x2="15.4" y2="7.4"/><line x1="8.6" y1="13.4" x2="15.4" y2="16.6"/></svg>
      Share board as image</button>
  </div>
  <h3 class="share-section">Share via link</h3>
  <p>Anyone who opens this link will play the same puzzle.</p>
  <div id="share-qr" class="share-qr" role="button" tabindex="0" title="Copy the link"></div>
  ${copyField('share-url', 'Shareable URL')}
  ${copyField('share-game-id', 'Game ID')}
  ${copyField('share-state-url', 'Current state (link with your filled-in board)')}
  <p id="share-status" class="status"></p>
  <div class="actions sticky-actions">
    <button id="btn-share-collect" type="button">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h6l2 2h8v11H4z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
      Add to collection…</button>
    <button id="btn-share-close" type="button">Close</button>
  </div>
</div></div>
<div id="modal-collect" class="modal" hidden><div class="modal-content">
  <h2>Add to collection</h2><p>Click a collection to add this puzzle to it.</p>
  <ul id="collect-list" class="collect-list"></ul>
  <button id="btn-collect-new" type="button">+ New collection</button>
  <p id="collect-status" class="status"></p>
  <button id="btn-collect-close" type="button">Close</button>
</div></div>
<div id="modal-collect-new" class="modal" hidden><div class="modal-content">
  <h2>New collection</h2>
  <form id="collect-new" class="collect-new">
    <input id="collect-name" type="text" maxlength="60" placeholder="Name" aria-label="Name of the new collection" autocomplete="off">
    <p id="collect-new-status" class="status"></p>
    <div class="actions">
      <button type="submit" class="primary">Create</button>
      <button id="btn-collect-new-cancel" type="button">Cancel</button>
    </div>
  </form>
</div></div>
<div id="modal-hint" class="modal" hidden><div class="modal-content">
  <h2>Next deduction</h2>
  <div class="hint-nav"><button id="btn-hint-prev" type="button" title="Previous deduction">−</button>
    <span id="hint-counter">Hint 1/1</span>
    <button id="btn-hint-next" type="button" title="Next deduction">+</button></div>
  <p id="hint-reason"></p>
  <details id="hint-more" class="coll" hidden><summary>Detailed explanation</summary><p id="hint-details"></p></details>
  <div id="hint-board"></div>
  <div class="actions sticky-actions"><button id="btn-hint-apply" type="button">Apply</button>
    <button id="btn-hint-close" class="primary" type="button">Close</button></div>
</div></div>
<div id="modal-info" class="modal" hidden><div class="modal-content">
  <h2>${I18n.t('How to play {name}', { name: cfg.name })}</h2><p class="rules game-rules">${I18n.rules(cfg.id, cfg.rules)}</p>
  ${cfg.controls ? `<p class="rules">${cfg.controls}</p>` : ''}
  <div id="info-example" class="info-example"></div>
  <div class="actions">
    <button id="btn-regenerate" class="icon-btn" type="button" hidden><svg class="icon" aria-hidden="true"><use href="#icon-sliders"/></svg>${I18n.t('Create a customized {name} game', { name: cfg.name })}</button>
    <button id="btn-info-close" class="primary" type="button">Close</button>
  </div>
</div></div>
<div id="modal-adapt" class="modal" hidden><div class="modal-content">
  <h2>Adapt the level</h2>
  <div id="adapt-settings"></div>
  <p>The puzzle and your entries stay.</p>
  <p class="adapt-note">This is for this puzzle only. Pick your level for this game on its start screen, and for all games in the settings.</p>
  <button id="btn-adapt-general" type="button">Open the settings</button>
  <p id="adapt-status" class="status"></p>
  <div class="actions"><button id="btn-adapt-start" class="success" type="button">Apply</button>
    <button id="btn-adapt-cancel" type="button">Cancel</button></div>
</div></div>
<div id="modal-back-confirm" class="modal" hidden><div class="modal-content">
  <h2>Do you really want to <span class="keep-line">leave the game?</span></h2><p>If you want to continue later, you can find it under “My recent games”.</p>
  <div class="actions"><button id="btn-back-confirm" class="primary" type="button">Leave</button>
    <button id="btn-back-cancel" type="button">Cancel</button></div>
</div></div>
<div id="modal-paste" class="modal" hidden><div class="modal-content">
  <h2>Play a shared puzzle</h2><p>Paste a game ID or a shared URL.</p>
  <textarea id="paste-input" rows="3" placeholder="Paste here…" aria-label="Game ID or shared URL"></textarea>
  <p id="paste-status" class="status"></p>
  <div class="actions"><button id="btn-paste-start" class="primary" type="button">Start</button>
    <button id="btn-paste-cancel" type="button">Cancel</button></div>
</div></div>`;
  }

  // --- share encoding ---
  // UTF-8 text <-> base64url. Broken input throws (fatal decoder).
  function b64urlEncode(str) {
    let bin = '';
    for (const b of new TextEncoder().encode(str)) bin += String.fromCodePoint(b);
    return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replace(/={1,2}$/, '');
  }

  function b64urlDecode(s) {
    s = s.replaceAll('-', '+').replaceAll('_', '/');
    while (s.length % 4) s += '=';
    const bytes = Uint8Array.from(atob(s), (ch) => ch.codePointAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }

  function extractGameId(text) {
    const t = String(text || '').trim();
    if (!t) return null;
    const m = /[?&]game-id=([A-Za-z0-9_-]+)/.exec(t);
    if (m) return m[1];
    if (/^[A-Za-z0-9_-]+$/.test(t)) return t;
    return null;
  }

  // Games with at least one submitted puzzle (game ids), for the "New"
  // badge on the main page (Played in site.js reads the same key).
  function markPlayed(id) {
    try {
      const key = 'logic-puzzles:played';
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(list) && !list.includes(id)) localStorage.setItem(key, JSON.stringify([...list, id]));
    } catch { /* no storage */ }
  }

  // A hint that is too hard for a person: it gives the answer away, leaves
  // steps out, does not say what breaks, or has more than MAX_LINES lines.
  // The tests use the same rule (isHard in tests/lib/games.js).
  const MAX_LINES = 3;
  const VAGUE = [/no (simple|single|one-step) (step|deduction)/i, /\(\d+ (more )?steps/, /leads? to a dead end/i,
    /rules can no longer all be met/, /Now a rule is broken\.$/m, /global combination/];
  const tooHard = (h) => h.reason.split('\n').length > MAX_LINES || VAGUE.some((x) => x.test(h.reason));

  // While a board is made, the solvers may use only steps that a person
  // can do (`easy`). So a clue is dropped only if the board stays easy.
  // more: extra clues of the last board (see giveBack).
  const level = { easy: false, cfg: null, more: [] };
  function makeEasy(cfg, raw, n, opts) {
    Object.assign(level, { easy: true, cfg });
    try { return raw(n, opts); } finally { level.easy = false; }
  }

  // Extra clues: a generator drops all clues it does not need. Then it calls
  // this to say which clues could come back. Nothing changes yet: the player
  // picks how many, also during a game (see adapt). Each group is a list of
  // functions that add one clue to the board. The groups take turns, so every
  // kind gets some. A quarter of each group stays away: the board must not be
  // solved at the start. The last call for a board counts.
  const MAX_EXTRA = 30;
  function giveBack(...groups) {
    spareClues(groups.map((g) => (g === FILLED ? g : shuffle(g.slice()).slice(0, Math.ceil(g.length * 0.75)))));
  }
  function spareClues(groups) {
    level.more = [];
    for (let i = 0; level.more.length < MAX_EXTRA && groups.some((g) => i < g.length); i++) {
      for (const g of groups) if (i < g.length) level.more.push(g[i]);
    }
    level.more.length = Math.min(level.more.length, MAX_EXTRA);
  }

  // A group for games that print clues only outside the grid: some extra
  // clues are cells filled in instead (null, see fillSome).
  const FILLED = new Array(MAX_EXTRA).fill(null);

  // giveBack for clue arrays: addClues(clues, full) takes values from `full`
  // (the clues before any was dropped, or the answer). More pairs are more
  // kinds of clues: addClues(clues, full, given, answer). FILLED may come last.
  function addClues(...pairs) {
    const groups = pairs.length % 2 ? [pairs.pop()] : [];
    for (let i = pairs.length - 2; i >= 0; i -= 2) {
      const [now, full] = [pairs[i], pairs[i + 1]];
      groups.unshift([...now.keys()].filter((k) => now[k] !== full[k]).map((k) => () => { now[k] = full[k]; }));
    }
    giveBack(...groups);
  }

  // giveBack for a list of clues: the items of `full` that are missing.
  const addItems = (list, full) => giveBack(full.filter((x) => !list.includes(x)).map((x) => () => list.push(x)));

  // For games where a dropped clue changes the others: `older` holds the
  // board before each drop. Each extra clue takes back one drop, the last
  // one first. set(board) puts a board in place.
  function goBack(older, set) {
    spareClues([older.slice(Math.floor(older.length / 4)).reverse().map((x) => () => set(x))]);
  }

  // Until when a generator may work: `ms` from now. The try for an easy
  // board gets less time (easyMs), so a second, normal try is not too late.
  // 0: no easy try, for games where it never finds a board.
  const makeUntil = (ms, easyMs = ms / 2) => Date.now() + (level.easy ? easyMs : ms);

  // For generators that drop clues: can a person still solve board p
  // (with p.solution set)? Always true once a harder board is allowed.
  function staysEasy(p) {
    if (!level.easy) return true;
    const r = hardSteps(level.cfg, p, Date.now() + 2000);
    return Boolean(r) && !r.hard.length;
  }

  // Plays a board with the hints alone. Returns { hard, steps, solved }: the
  // hard hints, the number of all hints, and if they solve the board. Null if
  // time ran out first.
  function hardSteps(cfg, p, until) {
    if (!cfg.hints || !cfg.applyHint) return { hard: [], steps: 0, solved: true };
    const s = cfg.newState(p), hard = [];
    let steps = 0;
    for (; steps < 2000 && !cfg.check(p, s); steps++) {
      if (Date.now() > until) return null;
      const h = cfg.hints(p, s)?.[0];
      if (!h) break;
      if (tooHard(h)) hard.push(h);
      cfg.applyHint(p, s, h);
    }
    return { hard, steps, solved: cfg.check(p, s) };
  }

  // Makes boards until every step is easy, or time runs out. Then the
  // board with the fewest hard steps starts with those steps done.
  // Boards that count as solved while still empty are skipped.
  function fairBoard(cfg, raw, n, opts) {
    const until = Date.now() + (cfg.logicTime ?? 3000);
    let p = null;
    // Null: the hard steps alone solved the board. Then another one.
    do p = bestBoard(cfg, raw, n, opts, until); while (!p && Date.now() < until);
    return p;
  }

  function bestBoard(cfg, raw, n, opts, until) {
    let best = null;
    // After a second, a board with few hard steps is good enough.
    const soon = Date.now() + 1000;
    const done = () => Date.now() > until || (best && Date.now() > soon && 10 * best.hard.length <= best.steps);
    for (let i = 0; i < 20 && (i === 0 || !done()); i++) {
      const p = newBoard(cfg, raw, n, opts);
      const r = p && playable(cfg, p, best ? until : Infinity);
      if (!r) continue;
      if (!r.hard.length) return p;
      if (!best || r.hard.length < best.hard.length) best = { p, ...r };
      // Mostly hard steps: another board will not be better.
      if (3 * r.hard.length > r.steps) break;
    }
    return best && startEasy(cfg, best.p, best.hard);
  }

  // One board, with its extra clues noted. If no easy one is found, a
  // harder one: that starts with steps done.
  function newBoard(cfg, raw, n, opts) {
    level.more = [];
    const p = makeEasy(cfg, raw, n, opts) || raw(n, opts);
    if (p) spare.set(p, level.more);
    return p;
  }

  // The extra clues of a board just made: functions (see giveBack).
  const spare = new WeakMap();
  // The same in a form that can be saved: { stages, plan, presets, at }.
  //   stages    share data of the board with 0, 1, 2, ... printed extra clues
  //   plan      kind of each extra clue: c (printed) or f (filled in). After
  //             its end all are filled in
  //   presets   state at the start with 0, 1, 2, ... filled in (null: empty)
  //   at        number of extra clues now
  const extras = new WeakMap();
  const jsonCopy = (x) => JSON.parse(JSON.stringify(x));  // NOSONAR: share data is JSON

  // Share data without the steps done at the start.
  function bare(cfg, p) {
    const d = { ...cfg.encode(p) };
    delete d.preset;
    return jsonCopy(d);
  }
  const noExtras = (cfg, p) => ({ stages: [bare(cfg, p)], plan: '', presets: [p.preset ?? null], at: 0 });

  // Notes the extra clues of new board p. They are put on p one by one to get
  // the stages, so the result is a fresh copy without them.
  function withExtras(cfg, p) {
    const more = spare.get(p) || [], x = noExtras(cfg, p);
    let fresh = p;
    if (more.some(Boolean)) {
      try { fresh = cfg.decode(jsonCopy(cfg.encode(p))); } catch { extras.set(p, x); return p; }
      for (const add of more) if (add) { add(); x.stages.push(bare(cfg, p)); }
    }
    x.plan = more.map((add) => (add ? 'c' : 'f')).join('');
    extras.set(fresh, x);
    return fresh;
  }

  // Board p with n extra clues instead of its number now. Returns the new
  // board, and the player's state on it. It gets fewer than n if more would
  // make a hint too hard, solve the board, or leave less than `least` steps.
  function adapt(cfg, p, n, state = null, least = 1) {
    const now = extras.get(p)?.at ?? 0;
    if (n < now) return withClues(cfg, p, n, state);
    const base = n > now ? hardSteps(cfg, p, Date.now() + 3000) : null;
    for (let k = n; k > now; k -= Math.ceil((k - now) / 4)) {
      const made = withClues(cfg, p, k, state);
      const solved = state && cfg.check(made.puzzle, made.state);
      if (!solved && staysGood(cfg, made.puzzle, base, least)) return made;
    }
    return { puzzle: p, state };
  }

  // Do the hints still solve board p, with no more hard steps than `base`
  // (see hardSteps) and some steps left? Yes if there is no time to tell.
  function staysGood(cfg, p, base, least) {
    const r = hardSteps(cfg, p, Date.now() + 3000);
    if (!r || !base) return true;
    return r.solved && r.hard.length <= base.hard.length && r.steps >= Math.min(least, base.steps);
  }

  // adapt without the checks. Fewer clues: cells that were filled in stay in
  // the state as the player's own.
  function withClues(cfg, p, n, state) {
    const old = extras.get(p) || noExtras(cfg, p);
    const kinds = (k) => old.plan.padEnd(k, 'f').slice(0, k);
    const printed = (k) => kinds(k).replaceAll('f', '').length;
    const filled = n - printed(n);
    const x = { ...old, presets: old.presets.slice(0, filled + 1), at: n };
    const q = cfg.decode(jsonCopy(x.stages[printed(n)]));
    setPreset(q, x.presets.at(-1));
    const s = state && carryOver(cfg, p, q, state);
    x.presets.push(...fillSome(cfg, q, filled + 1 - x.presets.length, s));
    x.at = printed(n) + x.presets.length - 1;
    extras.set(q, x);
    return { puzzle: q, state: s };
  }

  // The same board and answer with other special rules (opts). If the clues
  // are too few for the new rules, it gets some of its extra clues. Null if
  // the answer breaks a rule, or no number of clues (or no time) is enough.
  function changeRules(cfg, p, opts, ms = 3000) {
    const old = extras.get(p) || noExtras(cfg, p), until = Date.now() + ms;
    const flags = Object.fromEntries((cfg.options || []).map((o) => [o.id, Boolean(opts[o.id])]));
    const turned = (stage) => {
      const q = cfg.decode(jsonCopy(stage));
      return bare(cfg, cfg.changeRules ? cfg.changeRules(q, flags) : { ...q, ...flags });
    };
    if (cfg.fitsRules && !cfg.fitsRules(p, flags)) return null;
    // Some stages can be the same now: a clue that is shown anyway.
    const stages = [turned(old.stages[0])];
    let plan = '', at = 0, i = 0;
    [...old.plan.padEnd(old.at, 'f')].forEach((kind, n) => {
      const next = kind === 'c' ? turned(old.stages[++i]) : null;
      if (next && JSON.stringify(next) === JSON.stringify(stages.at(-1))) return;
      if (next) stages.push(next);
      plan += kind;
      if (n < old.at) at++;
    });
    const answer = JSON.stringify(Array.from(p.solution));
    for (let k = plan.slice(0, at).replaceAll('f', '').length; k < stages.length && Date.now() < until; k++) {
      let q = null;
      try { q = cfg.decode(jsonCopy(stages[k])); } catch { continue; }  // more than one answer
      if (JSON.stringify(Array.from(q.solution)) !== answer) return null;
      setPreset(q, old.presets.at(-1));
      const r = hardSteps(cfg, q, until);
      if (!r?.solved || r.hard.length) continue;
      // Count: the printed clues, and the cells filled in so far.
      extras.set(q, { stages, plan: 'c'.repeat(k) + 'f'.repeat(old.presets.length - 1) + 'c'.repeat(stages.length - 1 - k), presets: old.presets, at: k + old.presets.length - 1 });
      return q;
    }
    return null;
  }

  function setPreset(p, v) {
    if (v === null) delete p.preset; else p.preset = v;
  }

  // The player's state for the same board with other clues. What was entered
  // in a cell that is given now goes.
  function carryOver(cfg, p, q, state) {
    const s = cfg.loadState(q, jsonCopy(cfg.saveState(state)));
    const fresh = cfg.newState(q);
    if (q.given && s.length === q.given.length) {
      for (let k = 0; k < s.length; k++) if (q.given[k] && !p.given[k]) s[k] = fresh[k];
    }
    return s;
  }

  // Extra clues that can not be printed: `count` steps are done at the start
  // (p.preset, see startEasy), and in the player's state if there is one.
  // Random steps help most. Where the steps need their order, the first ones
  // are taken. At least half stay for the player. Returns the new presets.
  function fillSome(cfg, p, count, state) {
    if (count <= 0 || !canAdd(cfg)) return [];
    const before = p.preset ?? null, all = allSteps(cfg, p, Date.now() + 3000);
    const open = state ? all.filter((h) => changes(cfg, p, state, h)) : all;
    const n = Math.min(count, Math.floor(open.length / 2));
    const picked = new Set(shuffle([...open.keys()]).slice(0, n));
    for (const list of n ? [open.filter((_, i) => picked.has(i)), open.slice(0, n)] : []) {
      setPreset(p, before);
      const start = cfg.newState(p), presets = [];
      for (const h of list) {
        cfg.applyHint(p, start, h);
        presets.push(jsonCopy(cfg.saveState(start)));
      }
      setPreset(p, presets.at(-1));
      // Good if the rest is easy and gets shorter.
      const r = playable(cfg, p, Date.now() + 3000);
      if (!r || r.hard.length || r.steps >= all.length) continue;
      if (state) for (const h of list) cfg.applyHint(p, state, h);
      return presets;
    }
    setPreset(p, before);
    return [];
  }

  // The steps that solve board p, one hint after the other.
  function allSteps(cfg, p, until) {
    const s = cfg.newState(p), all = [];
    while (all.length < 2000 && !cfg.check(p, s) && Date.now() < until) {
      const h = cfg.hints(p, s)?.[0];
      if (!h) break;
      all.push(h);
      cfg.applyHint(p, s, h);
    }
    return all;
  }

  // Does step h still change the player's state?
  function changes(cfg, p, state, h) {
    const save = (x) => JSON.stringify(cfg.saveState(x));
    const after = cfg.loadState(p, jsonCopy(cfg.saveState(state)));
    cfg.applyHint(p, after, h);
    // A piece: it may be there already, drawn in another order.
    const pieces = Array.isArray(after) ? after.filter(Array.isArray) : [];
    if (new Set(pieces.map((x) => jsonCopy(x).sort().join())).size < pieces.length) return false;
    return save(after) !== save(state);
  }

  // hardSteps of a new board, or null if it can not be used: solved while
  // still empty, no time left, or the hints fail.
  function playable(cfg, p, until) {
    try {
      return cfg.check(p, cfg.newState(p)) ? null : hardSteps(cfg, p, until);
    } catch {
      return null;
    }
  }

  // Does the hard steps of board p in advance: p.preset is the saved state
  // that the player starts with.
  function startEasy(cfg, p, hard) {
    // The state with all steps of the list done.
    const after = (list) => {
      delete p.preset;
      const s = cfg.newState(p);
      for (const h of list) cfg.applyHint(p, s, h);
      return cfg.saveState(s);
    };
    let done = [];
    for (let pass = 0; pass < 30 && hard.length; pass++) {
      done = done.concat(hard);
      p.preset = after(done);
      hard = hardSteps(cfg, p, Infinity).hard;
    }
    // Leave out the steps that are not needed.
    const until = Date.now() + 1500;
    for (const h of shuffle(done.slice())) {
      const fewer = done.filter((x) => x !== h);
      p.preset = after(fewer);
      const r = hardSteps(cfg, p, until);
      if (!r) break;
      if (!r.hard.length) done = fewer;
    }
    p.preset = after(done);
    return cfg.check(p, cfg.newState(p)) ? null : p;
  }

  // Used by start(), and by the tests that load a game's cfg without a
  // page. New boards are fair, and share codes keep the steps done at the
  // start (`preset`).
  function prepare(cfg) {
    if (cfg.generate.prepared) return cfg;
    const { generate, newState, encode, decode } = cfg;
    // Some games call newState in loadState: that call gets the empty board.
    let loading = false;
    cfg.newState = (p) => {
      if (p.preset === undefined || loading) return newState(p);
      loading = true;
      try { return cfg.loadState(p, p.preset); } finally { loading = false; }
    };
    cfg.encode = (p) => (p.preset === undefined ? encode(p) : { ...encode(p), preset: p.preset });
    cfg.decode = (d) => {
      const p = decode(d);
      if (d.preset !== undefined) p.preset = d.preset;
      return p;
    };
    cfg.generate = (n, opts) => {
      const { extraClues = 0, ...rest } = opts || {};
      const p = fairBoard(cfg, generate, n, opts && rest);
      if (!p) return p;
      const q = withExtras(cfg, p);
      return extraClues ? adapt(cfg, q, extraClues, null, 3).puzzle : q;
    };
    cfg.generate.prepared = true;
    if (cfg.hints) {
      const { hints } = cfg;
      cfg.hints = (p, state, ...more) => hints(p, state, ...more)?.map((h) => withDetails(cfg, p, state, h));
    }
    return cfg;
  }

  // Every hint has details: its own, else plainDetails(). They are made
  // when they are read, as they can take a moment.
  function withDetails(cfg, p, state, h) {
    const own = Object.getOwnPropertyDescriptor(h, 'details');
    let text = null;
    return Object.defineProperty(h, 'details', {
      enumerable: true,
      configurable: true,
      get() {
        text ??= (own?.get ? own.get.call(h) : own?.value) || plainDetails(cfg, p, state, h);
        return text;
      },
    });
  }

  // Details for a hint that brings none: the cells it is about, what the
  // board shows there, the hint itself and the rules it rests on.
  function plainDetails(cfg, p, state, h) {
    if (/no (simple|single|one-step) (step|deduction)/i.test(h.reason)) {
      return 'No rule settles a cell at once here. So the hint shows a part of the answer, and there is no step to explain.';
    }
    const at = hintPlace(p, state, h);
    const about = at ? [`This hint is about ${at}.`] : [];
    if (/\bwrong\b|is not empty|stays? (empty|white)\.$|No line goes here|Too many/.test(h.reason) && !h.v) {
      return [...about, 'The puzzle has only one answer, and what is there now does not fit it.', 'Take it away. Then look again at the rules for this place.'].join('\n');
    }
    const rules = [cfg.rules, ...(cfg.ruleNotes?.(p) || [])].join(' ').replaceAll(/<[^<>]*>/g, '');
    return [...about, ...boardLines(cfg, p, state, h), `The step: ${h.reason}`, `The rules behind it: ${rules}`].join('\n');
  }

  // What the board shows at a hint. cfg.look(p, state, k), if there, says
  // in a word or two what cell k shows ('' for nothing to say): then the
  // row, the column and the cells around. Line games: the sides of the cells.
  function boardLines(cfg, p, state, h) {
    const [R, C] = boardSize(p);
    if (h.edges?.length && typeof Loop !== 'undefined' && R && C) {
      const g = Loop.grid(R, C);
      if (state.length !== g.E) return [];
      // cfg.fixedEdges(p): lines that belong to the puzzle.
      const s = Uint8Array.from(state);
      for (const e of cfg.fixedEdges?.(p) || []) s[e] = Loop.LINE;
      return [...new Set(h.edges.slice(0, 2).flatMap((e) => g.ends[e]))].slice(0, 3).map((k) => Loop.sidesText(g, s, k));
    }
    if (!cfg.look || !hintCells(h).length) return [];
    const k = h.mark ?? h.clue ?? hintCells(h)[0], r = Math.floor(k / C), c = k % C;
    const say = (cells) => cells.map((j) => [cellName(j, C), cfg.look(p, state, j)]).filter(([, text]) => text).map((x) => x.join(' ')).join(', ');
    const near = [-1, 0, 1].flatMap((dr) => [-1, 0, 1].map((dc) => [r + dr, c + dc]))
      .filter(([y, x]) => y >= 0 && x >= 0 && y < R && x < C && (y !== r || x !== c)).map(([y, x]) => y * C + x);
    return [
      [`Row ${r + 1} now`, Array.from({ length: C }, (_, i) => r * C + i)],
      [`Column ${colName(c)} now`, Array.from({ length: R }, (_, i) => i * C + c)],
      [`Around ${cellName(k, C)}`, near],
    ].map(([name, cells]) => [name, say(cells)]).filter(([, text]) => text).map((x) => `${x.join(': ')}.`);
  }

  // "C3 and D3" for the cells of a hint, or '' if they have no names.
  function hintPlace(p, state, h) {
    const [R, C] = boardSize(p), cells = hintCells(h);
    // Else the hint counts something else than cells (edges, pieces).
    if (!cells.length || cells.length > 12 || state?.length !== R * C) return '';
    return joinList(cells.map((k) => cellName(k, C)));
  }
  const boardSize = (p) => [p.R || p.rows || p.n || p.size || p.S, p.C || p.cols || p.n || p.size || p.S];
  const hintCells = (h) => h.cells || (h.k === undefined ? [] : [h.k]);

  // "A1, A2 and A3"
  const joinList = (a, word = 'and') => (a.length > 1 ? `${a.slice(0, -1).join(', ')} ${word} ${a.at(-1)}` : String(a[0]));

  // Details for games with candidates (bit masks) per cell: every other
  // value of cell k is tried, and the text tells what goes wrong.
  // o: cand (what the board shows, before any step), step(cand) (the
  // rules, until nothing changes; false if they break), k, v, name(k),
  // say(v). Undefined if a try does not break the rules.
  function tryOthers(o) {
    const texts = new Map();
    for (let x = 0; x < 31; x++) {
      if (x === o.v || !(o.cand[o.k] & (1 << x))) continue;
      const text = tryValue(o, x);
      if (!text) return undefined;
      texts.set(text, [...(texts.get(text) || []), o.say(x)]);
    }
    if (!texts.size) return undefined;
    const lines = [...texts].map(([text, vals]) => `Suppose ${o.name(o.k)} is ${joinList(vals, 'or')}. ${text}`);
    return [...lines, `So ${o.name(o.k)} is ${o.say(o.v)}.`].join('\n');
  }

  function tryValue({ cand, step, k, name, say }, x) {
    const one = (m) => m && !(m & (m - 1)), low = (m) => 31 - Math.clz32(m & -m);
    const c = cand.slice();
    c[k] = 1 << x;
    const groups = typeof Latin === 'undefined' ? null : Latin.failedGroup;
    groups?.(true);
    const ok = step(c) !== false;
    const group = groups?.();
    const empty = c.findIndex((m, j) => !m && cand[j]);
    if (ok && empty < 0) return '';
    const forced = [...c.keys()].filter((j) => j !== k && j !== empty && one(c[j]) && !one(cand[j]));
    const list = forced.map((j) => `${name(j)} is ${say(low(c[j]))}`);
    const then = list.length && list.length <= 4 ? `Then ${joinList(list)}. ` : '';
    const now = then ? 'Now' : 'Then';
    if (empty < 0 && group) return `${then}${now} the cells ${joinList(group.map(name))} can not be filled by the rules any more.`;
    if (empty < 0) return `${then}${now} the rules can not be met any more.`;
    if (empty === k) return `${then}That does not fit the cells around it.`;
    return one(cand[empty]) ? `${then}That does not go with ${name(empty)}, which is ${say(low(cand[empty]))}.` : `${then}${now} nothing fits at ${name(empty)} any more.`;
  }

  // Wrong lines of a result board: wrong lines are not told by their
  // colour alone. Each gets a wide, half see-through red band behind it
  // (70% of a circle's radius) and a small red x (white outline) in its
  // middle. Wrong lines are SVG lines, polylines and
  // straight paths with class "bad".
  function markWrongLines(root) {
    const NS = 'http://www.w3.org/2000/svg';
    // Numbers of a line's ends: x1 y1 x2 y2.
    const ends = (e) => {
      if (e.tagName === 'line') return ['x1', 'y1', 'x2', 'y2'].map((a) => Number(e.getAttribute(a)));
      const attr = e.tagName === 'path' ? 'd' : 'points';
      return (String(e.getAttribute(attr)).match(/-?\d*\.?\d+/g) || []).map(Number);
    };
    const wrong = [...root.querySelectorAll('line.bad, polyline.bad, path.bad')]
      .map((e) => [e, ends(e)]).filter(([, n]) => n.length === 4 && !n.some(Number.isNaN));  // only straight lines
    if (!wrong.length) return;
    // Band width: the radius of the board's circles (not small dots), else
    // a third of a cell (the shortest wrong line: lines run cell to cell).
    const radii = [...root.querySelectorAll('circle')].map((c) => Number(c.getAttribute('r'))).filter((r) => r >= 6).sort((a, b) => a - b);
    const width = radii.length ? radii[radii.length >> 1]
      : Math.min(...wrong.map(([, n]) => Math.hypot(n[2] - n[0], n[3] - n[1]))) / 3;
    const make = (tag, attrs) => {
      const el = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      return el;
    };
    for (const [e, [x1, y1, x2, y2]] of wrong) {
      e.before(make('line', { x1, y1, x2, y2, class: 'wx-band', 'stroke-width': (width * 0.7).toFixed(1) }));
      const x = (x1 + x2) / 2, y = (y1 + y2) / 2, d = 4;
      const g = make('g', { class: 'wrong-x' });
      for (const cls of ['wx-halo', 'wx-mark']) g.appendChild(make('path', { d: `M${x - d} ${y - d}L${x + d} ${y + d}M${x + d} ${y - d}L${x - d} ${y + d}`, class: cls }));
      e.after(g);
    }
  }

  // Board preview for "My recent games" on the main page:
  // ?preview=<game ID with the board>. Only the board, sized to the
  // window (a small frame there). Nothing is saved.
  function showPreview(cfg, id) {
    document.documentElement.classList.add('preview');
    try {
      const payload = JSON.parse(b64urlDecode(id));
      const puzzle = cfg.decode(payload.d);
      const state = payload.s == null ? cfg.newState(puzzle) : cfg.loadState(puzzle, payload.s);
      const board = cfg.render(puzzle, state, { readonly: true });
      document.body.replaceChildren(board);
      // Again when the frame changes size (e.g. it was in a closed box).
      const fit = () => {
        board.style.zoom = 1;
        const r = board.getBoundingClientRect();
        if (r.width && window.innerWidth) board.style.zoom = Math.min(window.innerWidth / r.width, window.innerHeight / r.height);
      };
      fit();
      window.addEventListener('resize', fit);
    } catch { document.body.replaceChildren(); }
  }

  // Board as a picture: a copy of the board with every style written on
  // it (also ::before and ::after, as spans), drawn as an SVG image onto
  // a white canvas (1000 x 1500 px). Below it the QR code of the puzzle link with a
  // short text (left out when the link is too long for a QR code).
  // Returns a promise of a JPG blob.
  // Defaults: a blank element in an empty frame (no site CSS), so styles
  // the site sets on every element (e.g. box-sizing) are written too.
  const styleDefaults = new Map();
  function defaultsOf(el, sandbox) {
    const key = `${el.namespaceURI} ${el.localName}`;
    if (!styleDefaults.has(key)) {
      const blank = sandbox.ownerDocument.createElementNS(el.namespaceURI, el.localName);
      sandbox.appendChild(blank);
      const cs = getComputedStyle(blank), d = {};
      for (const prop of cs) d[prop] = cs.getPropertyValue(prop);
      blank.remove();
      styleDefaults.set(key, d);
    }
    return styleDefaults.get(key);
  }
  // Writes the styles that differ from a blank element of the same kind.
  // Widths always: "border: 0 solid" has the default width 0, but a
  // solid border without a width would be 3px.
  function copyStyle(cs, defaults, target) {
    const out = [];
    for (const prop of cs) {
      const v = cs.getPropertyValue(prop);
      if (v !== defaults[prop] || prop.endsWith('-width')) out.push(`${prop}:${v}`);
    }
    target.setAttribute('style', out.join(';'));
  }
  function pseudo(el, where, sandbox) {
    const cs = getComputedStyle(el, where);
    if (!cs.content || cs.content === 'none' || cs.content === 'normal') return null;
    const span = document.createElement('span');
    copyStyle(cs, defaultsOf(span, sandbox), span);
    const text = /^["'](.*)["']$/.exec(cs.content);
    span.textContent = text ? text[1].replaceAll(/\\([0-9a-f]{1,6}) ?/gi, (_, h) => String.fromCodePoint(Number.parseInt(h, 16))) : '';
    return span;
  }
  function inlineStyles(src, copy, sandbox) {
    if (src.nodeType !== 1) return;
    copyStyle(getComputedStyle(src), defaultsOf(src, sandbox), copy);
    const copies = [...copy.childNodes];
    [...src.childNodes].forEach((k, i) => inlineStyles(k, copies[i], sandbox));
    if (src.namespaceURI !== 'http://www.w3.org/2000/svg') {
      const before = pseudo(src, '::before', sandbox), after = pseudo(src, '::after', sandbox);
      if (before) copy.prepend(before);
      if (after) copy.append(after);
    }
    if (src.tagName === 'INPUT') copy.setAttribute('value', src.value);
  }
  // QR code and its text, centred at the bottom of the canvas.
  const QR_SIZE = 320;
  function drawQr(ctx, grid, width, top, name) {
    const font = getComputedStyle(document.body).fontFamily;  // the site's font
    const lines = [[`bold 46px ${font}`, '#222', name],
      [`30px ${font}`, '#555', I18n.t('Scan to play this puzzle')], [`30px ${font}`, '#555', I18n.t('or to see its solution.')]];
    const textW = Math.max(...lines.map(([font, , t]) => { ctx.font = font; return ctx.measureText(t).width; }));
    const left = Math.round((width - QR_SIZE - 36 - textW) / 2);
    const n = grid.length, at = (i) => Math.round((i * QR_SIZE) / n);
    ctx.fillStyle = '#000';
    grid.forEach((row, y) => row.forEach((dark, x) => {
      if (dark) ctx.fillRect(left + at(x), top + at(y), at(x + 1) - at(x), at(y + 1) - at(y));
    }));
    ctx.textBaseline = 'middle';
    lines.forEach(([font, color, t], i) => {
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.fillText(t, left + QR_SIZE + 36, top + QR_SIZE / 2 + (i - 1) * 56);
    });
  }

  function boardImage(board, { qr = null, name = '', width = 1000, height = 1500, pad = 40 } = {}) {
    // Laid out like on the page: in a box as wide as the board area.
    const box = document.createElement('div');
    box.style.cssText = `position:fixed;left:-20000px;top:0;display:flex;justify-content:center;width:${document.getElementById('board-wrap')?.clientWidth || 800}px;`;
    box.appendChild(board);
    document.body.appendChild(box);
    const frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;left:-20000px;top:0;width:10px;height:10px;';
    document.body.appendChild(frame);
    const sandbox = frame.contentDocument.body;
    try {
      const copy = board.cloneNode(true);
      inlineStyles(board, copy, sandbox);
      copy.style.margin = '0';
      // The wrapper gets the inherited styles of the page around the
      // board, so fonts and colours are as on the page.
      const wrap = document.createElement('div');
      const around = getComputedStyle(box);
      wrap.setAttribute('style', ['font-family', 'font-size', 'font-weight', 'line-height', 'color', 'letter-spacing']
        .map((k) => `${k}:${around.getPropertyValue(k)}`).join(';') + ';display:inline-block');
      wrap.appendChild(copy);
      // Size of the copy as it really lays out (no site CSS, like the image).
      sandbox.appendChild(wrap);
      const r = { width: Math.ceil(Math.max(wrap.scrollWidth, wrap.getBoundingClientRect().width)),
        height: Math.ceil(Math.max(wrap.scrollHeight, wrap.getBoundingClientRect().height)) };
      wrap.remove();
      const xml = new XMLSerializer().serializeToString(wrap);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${r.width}" height="${r.height}" viewBox="0 0 ${r.width} ${r.height}">`
        + `<foreignObject width="100%" height="100%">${xml}</foreignObject></svg>`;
      // Room for the board: above the QR code (and a gap) when there is one.
      const grid = qr && QR.matrix(qr);
      const room = { w: width - 2 * pad, h: height - 2 * pad - (grid ? QR_SIZE + 60 : 0) };
      const scale = Math.min(room.w / r.width, room.h / r.height);
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, width, height);
          const w = r.width * scale, h = r.height * scale;
          ctx.drawImage(img, (width - w) / 2, pad + (room.h - h) / 2, w, h);
          if (grid) drawQr(ctx, grid, width, height - pad - QR_SIZE, name);
          try { canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('no image'))), 'image/jpeg', 0.92); } catch (e) { reject(e); }
        };
        img.onerror = () => reject(new Error('no image'));
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      });
    } finally { box.remove(); frame.remove(); }
  }

  // "Add to collection…" in the share popup (called by start()).
  function addCollectUi({ cfg, st, encodeId, $, showModal, hideModal }) {
    // "Add to collection…": own lists of puzzles (Collections, site.js),
    // shown on the main page under "My collections".
    function showCollections() {
      const id = encodeId(st.puzzle);
      const list = Collections.list();
      const none = document.createElement('li');
      none.className = 'collect-none';
      none.textContent = I18n.t('No collections yet. Make one with "+ New collection".');
      $('collect-list').replaceChildren(...(list.length ? list.map((c) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'collect-pick';
        const name = document.createElement('b');
        name.textContent = c.name;
        const info = document.createElement('span');
        const there = Collections.has(c, cfg.id, id);
        const count = I18n.t(c.items.length === 1 ? '{n} puzzle' : '{n} puzzles', { n: c.items.length });
        info.textContent = there ? I18n.t('✓ Added') : count;
        b.classList.toggle('added', there);
        b.append(name, info);
        b.addEventListener('click', () => {
          const added = Collections.add(c.name, { g: cfg.id, name: cfg.name, id, added: Date.now() });
          $('collect-status').textContent = I18n.t(added ? 'Added to "{name}".' : 'This puzzle is in "{name}" already.', { name: c.name });
          showCollections();
        });
        li.append(b);
        return li;
      }) : [none]));
    }
    $('btn-share-collect').addEventListener('click', () => {
      hideModal('modal-share');
      $('collect-status').textContent = '';
      showCollections();
      showModal('modal-collect');
    });
    // "+ New collection": a popup asks for the name, then back to the list.
    $('btn-collect-new').addEventListener('click', () => {
      $('collect-name').value = '';
      $('collect-new-status').textContent = '';
      hideModal('modal-collect');
      showModal('modal-collect-new');
      $('collect-name').focus();
    });
    const backToList = () => { hideModal('modal-collect-new'); showModal('modal-collect'); };
    $('collect-new').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const err = Collections.create($('collect-name').value);
      if (err) { $('collect-new-status').textContent = err; return; }
      $('collect-status').textContent = I18n.t('"{name}" made. Click it to add this puzzle.', { name: $('collect-name').value.trim() });
      showCollections();
      backToList();
    });
    $('btn-collect-new-cancel').addEventListener('click', backToList);
  }

  // Result boards get marks on wrong lines (markWrongLines).
  function markResults(cfg) {
    const draw = cfg.render;
    cfg.render = (p, s, opts = {}) => {
      const board = draw(p, s, opts);
      if (opts.result && board?.querySelectorAll) markWrongLines(board);
      return board;
    };
  }

  const pageTitle = (cfg) => `${cfg.name} — ${I18n.t('Logic Puzzles')}`;

  function start(cfg) {
    prepare(cfg);
    const previewId = new URLSearchParams(location.search).get('preview');
    if (previewId) { showPreview(cfg, previewId); return; }
    markResults(cfg);
    document.title = pageTitle(cfg);
    document.body.insertAdjacentHTML('afterbegin', pageHtml(cfg));
    I18n.page(document.body);
    watchLabels();
    // Optional picture under the rules (setup screen and info popup).
    const rulesEls = cfg.info ? document.querySelectorAll('#menu-screen > p.rules, #modal-info h2 + p.rules') : [];
    for (const el of rulesEls) el.after(cfg.info());
    const $ = (id) => document.getElementById(id);
    const GAME_KEY = `${cfg.id}.savedGame`;
    const SETTINGS_KEY = `${cfg.id}.settings`;

    // opts: the menu options (cfg.options), passed to cfg.generate.
    // extra: chosen extra clues, null for the default of the experience level.
    // The settings before the Adapt popup opened, null while it is closed.
    let oldLevel = null;
    const st = { size: cfg.size.def, opts: {}, extra: null, level: null, puzzle: null, state: null };
    const defaultOpts = () => Object.fromEntries((cfg.options || []).map((o) => [o.id, o.def]));
    st.opts = defaultOpts();

    // A game ID holds the puzzle, and optionally the player's board (s).
    const encodeId = (p, state) => b64urlEncode(JSON.stringify(
      state == null ? { v: 1, g: cfg.id, d: cfg.encode(p) } : { v: 1, g: cfg.id, d: cfg.encode(p), s: cfg.saveState(state) }));
    function readId(id) {
      const t = String(id || '').trim();
      if (!t) throw new Error('Empty game ID');
      let payload;
      try { payload = JSON.parse(b64urlDecode(t)); } catch { throw new Error('Unreadable game ID'); }
      if (payload?.v !== 1 || payload.g !== cfg.id) throw new Error('Not a game ID for this puzzle');
      return { puzzle: cfg.decode(payload.d), s: payload.s };
    }
    const decodeId = (id) => readId(id).puzzle;
    // Page address without query or hash (works for file:// too).
    const shareUrl = (id) => `${location.href.split(/[?#]/)[0]}?game-id=${id}`;

    // --- storage ---
    const store = {
      get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
      set(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ } },
      del(key) { try { localStorage.removeItem(key); } catch { /* ignore */ } },
    };
    // Undo history: one snapshot per change (from cfg.saveState).
    let history = [], histPos = -1;
    function refreshUndo() {
      for (const id of ['btn-topbar-undo', 'undo-btn']) $(id).disabled = histPos <= 0;
      for (const id of ['btn-topbar-redo', 'redo-btn']) $(id).disabled = histPos >= history.length - 1;
    }
    function record() {
      const snap = JSON.stringify(cfg.saveState(st.state));
      if (snap === history[histPos]) return;
      history = history.slice(0, histPos + 1);
      history.push(snap);
      histPos++;
      refreshUndo();
    }
    function resetHistory() {
      history = [];
      histPos = -1;
      record();
    }
    const saveGame = (keepHistory = false) => {
      if (!st.puzzle) return;
      if (!keepHistory) record();
      store.set(GAME_KEY, { id: encodeId(st.puzzle), s: cfg.saveState(st.state) });
      remember();
    };
    // "My recent games" on the main page: the last boards played, newest
    // first. Entry: game (g), name, puzzle ID (id), ID with the board
    // (sid), created and played (ms), solved (a correct Submit), more (the
    // extra clues it can get, see extras).
    const HISTORY_KEY = 'logic-puzzles:history', LAST_KEY = 'logic-puzzles:last-played';
    function remember(changes = {}) {
      const id = encodeId(st.puzzle);
      const list = store.get(HISTORY_KEY);
      const all = Array.isArray(list) ? list : [];
      const old = all.find((e) => e?.g === cfg.id && e.id === id);
      const entry = { g: cfg.id, name: cfg.name, id, sid: encodeId(st.puzzle, st.state),
        created: old?.created || Date.now(), played: Date.now(), solved: !!old?.solved, more: extras.get(st.puzzle), ...changes };
      // Only the newest ones keep their extra clues: they take space.
      store.set(HISTORY_KEY, [entry, ...all.filter((e) => e !== old)].slice(0, 50).map((e, i) => (i < 10 ? e : { ...e, more: undefined })));
      // Last time each game was played, for "Sort: Last played" (Played in site.js).
      const times = store.get(LAST_KEY);
      store.set(LAST_KEY, { ...(times && typeof times === 'object' && !Array.isArray(times) ? times : {}), [cfg.id]: Date.now() });
    }

    // --- screens and modals ---
    const showScreen = (id) => {
      for (const el of document.querySelectorAll('.screen')) el.hidden = el.id !== id;
    };
    const showModal = (id) => { $(id).hidden = false; $(id).scrollTop = 0; };
    const hideModal = (id) => { $(id).hidden = true; };

    function setTopbar(inGame) {
      // Back: from a game to the setup screen, from there to all puzzles.
      $('btn-topbar-back').title = I18n.t(inGame ? 'Back to new game' : 'Back to all puzzles');
      $('btn-topbar-share').hidden = !inGame;
      $('btn-topbar-hint').hidden = !inGame || !cfg.hints;
      $('btn-topbar-undo').hidden = !inGame;
      $('btn-topbar-redo').hidden = !inGame;
      $('btn-regenerate').hidden = !inGame;  // in the How to play popup
    }

    function clearUrl() {
      const url = new URL(location.href);
      if (!url.searchParams.has('game-id')) return;
      url.searchParams.delete('game-id');
      url.searchParams.delete('from');
      window.history.replaceState({}, '', url.pathname + url.search);
    }

    function goMenu() {
      endAdapt();
      $('play-btn').before($('level-settings'));  // back from the Adapt popup
      showScreen('menu-screen');
      setTopbar(false);
      showRules(st.opts);
      showExample('menu-example');
      st.puzzle = null;
      st.state = null;
      store.del(GAME_KEY);
      clearUrl();
    }

    function renderBoard() {
      const el = cfg.render(st.puzzle, st.state, {
        // onChange(false) saves without a redraw (keeps input focus).
        onChange: (redraw = true) => { saveGame(); if (redraw) renderBoard(); },
        mode: st.mode,
      });
      $('board-wrap').replaceChildren(el);
    }

    startModes(cfg.modes || [], st, renderBoard);

    // A puzzle that was opened again: its extra clues are in the history.
    function findExtras(puzzle) {
      const list = store.get(HISTORY_KEY), id = encodeId(puzzle);
      const more = Array.isArray(list) && list.find((e) => e?.g === cfg.id && e.id === id)?.more;
      if (Array.isArray(more?.stages) && Array.isArray(more.presets) && typeof more.plan === 'string') extras.set(puzzle, more);
    }

    function startGame(puzzle, savedState) {
      st.puzzle = puzzle;
      if (!extras.has(puzzle)) findExtras(puzzle);
      st.state = savedState != null ? cfg.loadState(puzzle, savedState) : cfg.newState(puzzle);
      st.submittedOk = null;
      st.openedAs = null;
      showRules(puzzle);
      // Special rules this puzzle uses (toggles on the setup screen).
      const notes = cfg.ruleNotes ? cfg.ruleNotes(puzzle) : [];
      $('rule-notes').hidden = !notes.length;
      $('rule-notes').textContent = notes.length ? I18n.t('Special rule: {rules}', { rules: notes.map((n) => I18n.t(n)).join(' ') }) : '';
      resetHistory();
      renderBoard();
      saveGame();
      showScreen('game-screen');
      setTopbar(true);
    }

    // --- menu ---
    // Extra clues: the default comes from the level of this game, or else
    // from the general one (see levels.js).
    const levelNow = () => st.level ?? Levels.general();
    const levelExtra = (size = st.size) => Math.min(MAX_EXTRA, Levels.extra(levelNow(), size));
    // The settings popup of site.js.
    const openSettings = () => $('settings-btn')?.click();
    const extraNow = () => st.extra ?? levelExtra();
    function refreshClues() {
      if (!canAdd(cfg)) return;
      $('clues-val').textContent = `+${extraNow()}`;
      $('clues-dec').disabled = extraNow() <= 0;
      $('clues-inc').disabled = extraNow() >= MAX_EXTRA;
      $('clues-default').textContent = I18n.t('Default: {size}', { size: `+${levelExtra()}` });
      Levels.show($('game-level'), levelNow());
    }
    function changeClues(delta) {
      const n = extraNow() + delta;
      st.extra = n === levelExtra() ? null : n;
      refreshStepper();
      saveSettings();
    }
    function watchClues() {
      if (!canAdd(cfg)) return;
      $('clues-dec').addEventListener('click', () => changeClues(-1));
      $('clues-inc').addEventListener('click', () => changeClues(1));
      window.addEventListener('experience-level', () => refreshStepper());
      Levels.onPick($('game-level'), pickLevel);
      $('level-settings-btn').addEventListener('click', openSettings);
    }
    watchClues();
    // The level of this game. Null if it is the general one: then it follows
    // the settings again. It sets the number of extra clues anew.
    function pickLevel(n) {
      Object.assign(st, { level: n === Levels.general() ? null : n, extra: null });
      refreshStepper();
      saveSettings();
    }

    function refreshStepper() {
      // In the Adapt popup the rules stay those of the open puzzle.
      if (!st.puzzle) showRules(st.opts);
      refreshClues();
      $('size-val').textContent = cfg.size.text ? cfg.size.text(st.size) : String(st.size);
      $('size-dec').disabled = st.size <= cfg.size.min;
      $('size-inc').disabled = st.size >= cfg.size.max;
      // Reset is greyed out while size and options are the defaults.
      const defaults = defaultOpts();
      $('size-reset').disabled = st.size === cfg.size.def && st.extra === null && st.level === null && Object.keys(defaults).every((k) => st.opts[k] === defaults[k]);
    }
    function changeSize(delta) {
      st.size = Math.min(cfg.size.max, Math.max(cfg.size.min, st.size + delta));
      refreshStepper();
      saveSettings();
    }
    // Not from the Adapt popup: that is for the open puzzle only.
    function saveSettings() {
      if (!oldLevel) store.set(SETTINGS_KEY, { size: st.size, opts: st.opts, extra: st.extra, level: st.level });
    }
    const menuExample = () => { if (!st.puzzle) showExample('menu-example'); };
    for (const o of cfg.options || []) {
      $(`opt-${o.id}`).addEventListener('change', (ev) => {
        st.opts[o.id] = ev.target.checked;
        // Toggles that do not go together: switching one on clears the others.
        for (const x of ev.target.checked ? o.excludes || [] : []) { st.opts[x] = false; $(`opt-${x}`).checked = false; }
        saveSettings();
        refreshStepper();
        menuExample();
      });
    }
    // Reset: default size and options again.
    $('size-reset').addEventListener('click', () => {
      st.level = null;
      setLevel({ size: cfg.size.def, opts: defaultOpts(), extra: null });
      menuExample();
    });
    function setLevel({ size, opts, extra }) {
      Object.assign(st, { size, opts, extra });
      for (const o of cfg.options || []) $(`opt-${o.id}`).checked = st.opts[o.id];
      refreshStepper();
      saveSettings();
    }
    // A new board with the chosen settings, or null. One more try before
    // giving up: generators have a time limit.
    const makeBoard = () => tryBoard(st.size, st.opts, extraNow());
    function tryBoard(size, opts, extra) {
      let puzzle = null;
      for (let t = 0; t < 2 && !puzzle; t++) {
        try { puzzle = cfg.generate(size, { ...opts, extraClues: canAdd(cfg) ? extra : 0 }); } catch (e) { console.error(e); }
      }
      return puzzle;
    }
    $('size-dec').addEventListener('click', () => changeSize(-1));
    $('size-inc').addEventListener('click', () => changeSize(1));

    $('play-btn').addEventListener('click', () => {
      $('play-btn').disabled = true;
      $('menu-status').textContent = I18n.t('Generating puzzle…');
      setTimeout(() => {
        const puzzle = makeBoard();
        $('play-btn').disabled = false;
        $('menu-status').textContent = puzzle ? '' : I18n.t('Could not generate a puzzle. Try again.');
        if (puzzle) startGame(puzzle);
      }, 30);
    });

    // --- game buttons ---
    // The success lines of the games are English: one line for all in
    // other languages.
    const solvedText = () => (I18n.lang === 'en' && cfg.solvedText) || I18n.t('Puzzle solved — nicely done.');
    // Submit: correct or not, with a button to share.
    function showSubmit(correct) {
      // Title: a painted owl, and the text beside it.
      const face = document.createElement('img');
      face.className = 'title-emoji';
      face.alt = '';
      face.src = `../img/art/owl-${correct ? 'solved' : 'think'}.webp`;
      face.classList.add(correct ? 'happy' : 'sad');
      $('modal-title').replaceChildren(face, I18n.t(correct ? 'Correct!' : 'Not solved yet'));
      $('modal-close').textContent = I18n.t(correct ? 'Exit' : 'Quit');
      $('modal-subtitle').textContent = correct
        ? solvedText()
        : I18n.t('Keep going, or open the solution below.');
      const result = cfg.render(st.puzzle, st.state, { readonly: true, result: true });
      $('modal-board').replaceChildren(correct ? result : '');
      // Not solved: the solution stays folded, so it is no spoiler. Inside:
      // the red/green view, the player's board and the solution.
      $('submit-boards').hidden = correct;
      $('submit-boards').open = false;
      $('submit-diff').replaceChildren(correct ? '' : result);
      $('modal-mine-board').replaceChildren(correct ? '' : cfg.render(st.puzzle, st.state, { readonly: true }));
      $('modal-solution-board').replaceChildren(correct ? '' : cfg.render(st.puzzle, cfg.newState(st.puzzle), { readonly: true, result: true }));
      showModal('modal-submit');
      keepWide();
    }
    // Keep the Submit popup as wide as with the solution open, so it does
    // not jump when the player opens it.
    function keepWide() {
      const box = document.querySelector('#modal-submit .modal-content');
      const fold = $('submit-boards');
      box.style.minWidth = '';
      if (fold.hidden) return;
      fold.open = true;
      box.style.minWidth = box.offsetWidth + 'px';
      fold.open = false;
    }


    // The player's own board with the green and red marks of the result
    // view (`res`): copied cell by cell on grid boards. Drawn boards keep
    // the result view; CSS hides the answer parts not entered yet there.
    function ownMarks(res) {
      const plain = cfg.render(st.puzzle, st.state, { readonly: true });
      const a = [...plain.querySelectorAll('.cell')], b = [...res.querySelectorAll('.cell')];
      if (!a.length || a.length !== b.length) return res;
      a.forEach((el, i) => { for (const c of ['ok', 'bad']) if (b[i].classList.contains(c)) el.classList.add(c); });
      return plain;
    }

    // Number of mistakes in a state. The result board marks wrong ones
    // red ("bad"); a game may count them itself.
    function mistakes(state) {
      if (cfg.mistakes) return cfg.mistakes(st.puzzle, state);
      return cfg.render(st.puzzle, state, { readonly: true, result: true }).querySelectorAll('.bad, .wrong, [class*="-bad"]').length;
    }
    // Clears every wrong entry: each filled entry is set back to its empty
    // value, and stays cleared only if that lowers the mistake count.
    // List states (drawn pieces) lose the entry; from the end, so the
    // positions of the others stay.
    function removeWrong() {
      const empty = cfg.newState(st.puzzle), s = st.state, list = Array.isArray(s);
      let n = mistakes(s);
      for (const k of Object.keys(s).reverse()) {
        if (!n) break;
        if (s[k] === empty[k]) continue;
        const old = s[k], cut = empty[k] === undefined;
        if (cut && list) s.splice(Number(k), 1);
        else if (cut) delete s[k];
        else s[k] = empty[k];
        const m = mistakes(s);
        if (m < n) n = m;
        else if (cut && list) s.splice(Number(k), 0, old);
        else s[k] = old;
      }
    }
    // "numbers", "lines", ... from the game's hint texts ("This number is
    // wrong."); "entries" when there are none.
    function wrongNouns() {
      const plural = (w) => (/^[A-Z]$/.test(w) ? w + 's' : w.replace(/(s|x|ch|sh)$/, '$1e') + 's');
      const nouns = new Set();
      let list = [];
      try { list = cfg.hints ? cfg.hints(st.puzzle, st.state) : []; } catch { /* no hints */ }
      for (const h of list) {
        const m = /^(?:This|These) (.+?) (?:is|are) wrong/.exec(h.reason || '');
        if (m) nouns.add(plural(m[1]));
      }
      return nouns.size ? [...nouns].join(' and ') : 'entries';
    }

    // Show solution: says whether the marks so far are right.
    function showSolution() {
      const diff = cfg.render(st.puzzle, st.state, { readonly: true, result: true });
      const errors = mistakes(st.state);
      if (errors) $('solution-fix').textContent = I18n.lang === 'en' ? `Remove wrong ${wrongNouns()}` : I18n.t('Remove wrong entries');
      $('solution-title').textContent = I18n.t(errors ? 'Your solution contains errors' : 'Everything correct until now');
      $('solution-subtitle').textContent = I18n.t(errors ? 'Green marks your correct cells, red your mistakes.'
        : 'Nothing you entered is wrong.');
      // With mistakes: first the player's board in green and red only. Then
      // the board against the final solution (yellow: still missing).
      $('solution-diff').replaceChildren(errors ? ownMarks(diff) : '');
      $('solution-current').hidden = !errors;
      $('solution-fold').open = false;
      $('solution-mine').replaceChildren(cfg.render(st.puzzle, st.state, { readonly: true, result: true }));
      $('solution-plain').replaceChildren(cfg.render(st.puzzle, st.state, { readonly: true }));
      $('solution-board').replaceChildren(cfg.render(st.puzzle, cfg.newState(st.puzzle), { readonly: true, result: true }));
      showModal('modal-solution');
    }
    // A submitted puzzle (right or not) makes the game "played": no more
    // "New" badge on the main page.
    // The board of the last correct Submit (null after a wrong one).
    function snapshot() { return JSON.stringify(cfg.saveState(st.state)); }
    // Leaving asks first, unless this is a game opened from "My recent
    // games" and the board is still as it was opened.
    const changed = () => snapshot() !== st.openedAs;
    $('submit-btn').addEventListener('click', () => {
      markPlayed(cfg.id);
      const correct = cfg.check(st.puzzle, st.state);
      st.submittedOk = correct ? snapshot() : null;
      if (correct) remember({ solved: true });
      showSubmit(correct);
    });
    $('giveup-btn').addEventListener('click', showSolution);
    // Back to a board without mistakes (one undo step brings them back).
    $('solution-fix').addEventListener('click', () => {
      removeWrong();
      saveGame();
      renderBoard();
      hideModal('modal-solution');
    });
    // "Get Hint" does the same as the light bulb in the topbar.
    if ($('hint-btn')) $('hint-btn').addEventListener('click', () => $('btn-topbar-hint').click());
    $('reset-btn').addEventListener('click', () => {
      st.state = cfg.newState(st.puzzle);
      saveGame();
      renderBoard();
    });
    // Both popups: Restart, Quit; Continue and the X go back to the board.
    for (const [m, pre] of [['modal-submit', 'modal'], ['modal-solution', 'solution']]) {
      $(pre + '-replay').addEventListener('click', () => { hideModal(m); startGame(st.puzzle); });
      $(pre + '-close').addEventListener('click', () => { hideModal(m); goMenu(); });
      for (const id of [pre + '-continue', pre + '-x']) $(id).addEventListener('click', () => hideModal(m));
    }

    function stepHistory(delta) {
      const to = histPos + delta;
      if (!st.puzzle || to < 0 || to >= history.length) return;
      histPos = to;
      st.state = cfg.loadState(st.puzzle, JSON.parse(history[histPos]));
      saveGame(true);
      renderBoard();
      refreshUndo();
    }
    // Undo and Redo: in the top bar and below the board.
    const steps = [['btn-topbar-undo', -1], ['undo-btn', -1], ['btn-topbar-redo', 1], ['redo-btn', 1]];
    for (const [id, step] of steps) $(id).addEventListener('click', () => stepHistory(step));
    document.addEventListener('keydown', (ev) => {
      if (!st.puzzle || !(ev.ctrlKey || ev.metaKey) || document.querySelector('.modal:not([hidden])')) return;
      const k = ev.key.toLowerCase();
      if (k === 'z' && !ev.shiftKey) { ev.preventDefault(); stepHistory(-1); }
      else if (k === 'y' || (k === 'z' && ev.shiftKey)) { ev.preventDefault(); stepHistory(1); }
    });

    // Example for the setup screen and the info popup: one small puzzle
    // and its solution, made once with the game's own generator.
    let example;
    // Options with their own rules text, and which of them is on.
    const ruleOptions = (cfg.options || []).filter((o) => o.rules);
    let rulesOn = '';
    // Shows the rules that fit `from` (the chosen options, or the puzzle
    // being played). New rules need a new example.
    function showRules(from) {
      const o = ruleOptions.find((x) => from[x.id]);
      if ((o?.id || '') === rulesOn) return;
      rulesOn = o?.id || '';
      const text = o ? I18n.rules(`${cfg.id}:${o.id}`, o.rules) : I18n.rules(cfg.id, cfg.rules);
      for (const e of document.querySelectorAll('.game-rules')) e.innerHTML = text;
      example = undefined;
      for (const id of ['menu-example', 'info-example']) delete $(id).dataset.done;
    }
    function getExample() {
      if (example === undefined) {
        const opts = { ...st.opts, ...Object.fromEntries(ruleOptions.map((o) => [o.id, o.id === rulesOn])) };
        try { example = cfg.generate(cfg.size.min, opts) || null; } catch (e) { console.error(e); example = null; }
      }
      return example;
    }
    function showExample(id) {
      const box = $(id);
      if (box.dataset.done) return;
      box.innerHTML = '<p class="status">' + I18n.t('Making an example…') + '</p>';
      setTimeout(() => {
        const p = getExample();
        if (!p) { box.innerHTML = ''; return; }
        box.dataset.done = '1';
        const part = (title, el) => {
          const fig = document.createElement('figure');
          const cap = document.createElement('figcaption');
          cap.textContent = I18n.t(title);
          const zoom = document.createElement('div');
          zoom.className = 'info-zoom';
          zoom.appendChild(el);
          fig.append(cap, zoom);
          return fig;
        };
        box.replaceChildren(
          part('Example', cfg.render(p, cfg.newState(p), { readonly: true })),
          part('Solution', cfg.render(p, cfg.newState(p), { readonly: true, result: true })),
        );
        // Shrink both boards so two fit side by side (up to 230 px each).
        const zooms = [...box.querySelectorAll('.info-zoom')];
        zooms.forEach((z) => { z.style.zoom = 1; });
        const wide = Math.max(...zooms.map((z) => z.firstChild.offsetWidth || 1));
        for (const z of zooms) z.style.zoom = Math.min(0.6, 230 / wide);
      }, 20);
    }
    $('btn-topbar-info').addEventListener('click', () => { showModal('modal-info'); showExample('info-example'); });
    $('btn-info-close').addEventListener('click', () => hideModal('modal-info'));
    // Setup screen: back to the page with all puzzles.
    $('btn-menu-back').addEventListener('click', () => { location.href = '../index.html'; });
    // Same as the back button: asks first, then goes to the new game screen.
    $('btn-regenerate').addEventListener('click', () => { hideModal('modal-info'); $('btn-topbar-back').click(); });
    $('topbar-game').addEventListener('click', () => $('btn-topbar-info').click());

    $('btn-topbar-back').addEventListener('click', () => {
      leaveTo = null;
      if (!st.puzzle) location.href = '../index.html';
      else if (changed()) showModal('modal-back-confirm');
      else goMenu();
    });
    // The logo goes to all puzzles; during a game it asks first.
    let leaveTo = null;
    document.querySelector('#topbar .brand').addEventListener('click', (ev) => {
      if (!st.puzzle || !changed()) return;
      ev.preventDefault();
      leaveTo = ev.currentTarget.href;
      showModal('modal-back-confirm');
    });
    $('btn-back-cancel').addEventListener('click', () => { leaveTo = null; hideModal('modal-back-confirm'); });
    $('btn-back-confirm').addEventListener('click', () => {
      hideModal('modal-back-confirm');
      if (leaveTo === REGEN) { leaveTo = null; regenerate(); } else if (leaveTo) location.href = leaveTo; else goMenu();
    });

    // "Next": a new board with the same size and
    // options, without the setup screen. During a game it asks first.
    const REGEN = {};
    function regenerate() {
      const buttons = ['btn-regen-similar', 'modal-regen-similar'].map($);
      buttons.forEach((b) => { b.disabled = true; });
      setTimeout(() => {
        const puzzle = makeBoard();
        buttons.forEach((b) => { b.disabled = false; });
        if (!puzzle) return;
        for (const m of document.querySelectorAll('.modal')) m.hidden = true;
        clearUrl();
        startGame(puzzle);
      }, 30);
    }
    // No question right after a correct Submit (board not changed since).
    $('btn-regen-similar').addEventListener('click', () => {
      if (st.submittedOk && st.submittedOk === snapshot()) { regenerate(); return; }
      leaveTo = REGEN;
      showModal('modal-back-confirm');
    });
    $('modal-regen-similar').addEventListener('click', regenerate);

    // "Adapt": what can change in the open puzzle: its extra clues, and the
    // special rules that fit its answer. The player's entries stay. New
    // puzzles keep their own settings.
    const cluesNow = (p) => extras.get(p)?.at ?? 0;
    // opts of the open puzzle.
    const rulesOf = (p) => Object.fromEntries((cfg.options || []).map((o) => [o.id, Boolean(p[o.id] ?? o.def)]));
    const setExtra = (n) => { st.extra = n === levelExtra() ? null : n; };
    function openAdapt() {
      oldLevel = { size: st.size, opts: { ...st.opts }, extra: st.extra };
      setExtra(cluesNow(st.puzzle));
      st.opts = rulesOf(st.puzzle);
      for (const o of cfg.options || []) {
        $(`opt-${o.id}`).checked = st.opts[o.id];
        $(`opt-${o.id}`).closest('.control').classList.remove('fits');
      }
      $('adapt-settings').append($('level-settings'));
      $('adapt-status').textContent = '';
      refreshStepper();
      showModal('modal-adapt');
      findRules([...(cfg.options || [])], oldLevel);
    }
    // Shows the special rules that can be switched, one after the other, so
    // the page does not hang. Stops when the popup was closed.
    function findRules(list, opened) {
      const o = list.shift();
      if (!o) return;
      setTimeout(() => {
        if (oldLevel !== opened) return;
        const now = rulesOf(st.puzzle);
        let fits = false;
        try { fits = Boolean(changeRules(cfg, st.puzzle, { ...now, [o.id]: !now[o.id] }, 1500)); } catch { /* does not fit */ }
        $(`opt-${o.id}`).closest('.control').classList.toggle('fits', fits);
        findRules(list, opened);
      }, 20);
    }
    $('btn-adapt').addEventListener('click', openAdapt);
    $('modal-adapt-btn').addEventListener('click', openAdapt);
    $('btn-adapt-general').addEventListener('click', openSettings);
    $('btn-adapt-start').addEventListener('click', adaptPuzzle);
    $('btn-adapt-cancel').addEventListener('click', () => {
      endAdapt();
      hideModal('modal-adapt');
    });
    // The settings for new puzzles are back.
    function endAdapt() {
      const old = oldLevel;
      oldLevel = null;
      if (old) setLevel(old);
    }

    // The open puzzle with the chosen rules and number of extra clues.
    function adaptPuzzle() {
      const had = cluesNow(st.puzzle), want = extraNow(), now = rulesOf(st.puzzle);
      let next = { puzzle: st.puzzle, state: st.state }, problem = '';
      try {
        if (Object.keys(now).some((id) => now[id] !== st.opts[id])) {
          const q = changeRules(cfg, st.puzzle, st.opts);
          if (q) next = { puzzle: q, state: carryOver(cfg, st.puzzle, q, st.state) };
          else problem = 'This puzzle does not fit that rule.';
        }
        // A new rule may need more clues: keep those, unless the player chose.
        if (!problem && want !== had && want !== cluesNow(next.puzzle)) {
          next = adapt(cfg, next.puzzle, want, next.state);
          if (cluesNow(next.puzzle) < want) problem = 'This puzzle can not get more clues.';
        }
      } catch (e) {
        console.error(e);
        problem = 'This puzzle needs these clues.';
      }
      if (next.puzzle !== st.puzzle) putBoard(next);
      setExtra(cluesNow(st.puzzle));
      st.opts = rulesOf(st.puzzle);
      for (const o of cfg.options || []) $(`opt-${o.id}`).checked = st.opts[o.id];
      refreshStepper();
      if (problem) { $('adapt-status').textContent = I18n.t(problem); return; }
      endAdapt();
      for (const m of document.querySelectorAll('.modal')) m.hidden = true;
    }
    // The changed board takes the place of the open one, also under "My
    // recent games".
    function putBoard({ puzzle, state }) {
      const oldId = encodeId(st.puzzle), list = store.get(HISTORY_KEY);
      if (Array.isArray(list)) store.set(HISTORY_KEY, list.filter((e) => e?.g !== cfg.id || e.id !== oldId));
      startGame(puzzle, cfg.saveState(state));
    }

    // --- share + copy ---
    // The result modal opens the share modal (on top of it) too.
    $('result-share').addEventListener('click', () => $('btn-topbar-share').click());
    $('btn-topbar-share').addEventListener('click', () => {
      const id = encodeId(st.puzzle);
      $('share-url').value = shareUrl(id);
      // QR code of the link; hidden when the link is too long for one.
      const qr = QR.svg(shareUrl(id));
      $('share-qr').replaceChildren(qr || '');
      $('share-qr').hidden = !qr;
      $('share-game-id').value = id;
      $('share-state-url').value = shareUrl(encodeId(st.puzzle, st.state));
      $('share-status').textContent = '';
      showModal('modal-share');
      fitShareFields();
    });
    // Share fields grow to show the full text (border-box: add the borders).
    function fitShareFields() {
      if ($('modal-share').hidden) return;
      for (const ta of document.querySelectorAll('#modal-share textarea')) {
        ta.style.height = 'auto';
        ta.style.height = `${ta.scrollHeight + ta.offsetHeight - ta.clientHeight}px`;
      }
    }
    window.addEventListener('resize', fitShareFields);
    $('btn-share-close').addEventListener('click', () => hideModal('modal-share'));
    // Board as an image: as it is now, with a QR code of the puzzle link
    // below it, 1000 x 1500 px JPG. Download, or (phones) share it with
    // an app.
    const makeImage = () => boardImage(cfg.render(st.puzzle, st.state, { readonly: true }),
      { qr: shareUrl(encodeId(st.puzzle)), name: cfg.name });
    const imageFile = (blob) => new File([blob], `${cfg.id}.jpg`, { type: 'image/jpeg' });
    const cantImage = () => { $('share-status').textContent = I18n.t('This browser can not make an image of the board.'); };
    $('btn-share-image-send').hidden = !navigator.canShare?.({ files: [imageFile(new Blob([], { type: 'image/jpeg' }))] });
    $('btn-share-image-send').addEventListener('click', () => {
      makeImage().then((blob) => navigator.share({
        files: [imageFile(blob)], title: pageTitle(cfg),
        text: `${I18n.t('Can you solve this {name} puzzle?', cfg)} ${shareUrl(encodeId(st.puzzle))}`,
      }).catch(() => { /* closed */ }), cantImage);
    });
    $('btn-share-image').addEventListener('click', () => {
      makeImage().then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${cfg.id}.jpg`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        $('share-status').textContent = I18n.t('Image saved.');
      }, cantImage);
    });

    addCollectUi({ cfg, st, encodeId, $, showModal, hideModal });
    $('btn-collect-close').addEventListener('click', () => hideModal('modal-collect'));

    function copy(text, statusEl) {
      const fallback = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); /* NOSONAR */ statusEl.textContent = I18n.t('Copied to clipboard.'); } catch {
          statusEl.textContent = I18n.t('Copy failed — please select and copy manually.');
        }
        ta.remove();
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => { statusEl.textContent = I18n.t('Copied to clipboard.'); })
          .catch(fallback);
      } else fallback();
    }
    // A click on the QR code copies the link.
    const copyQr = () => copy($('share-url').value, $('share-status'));
    $('share-qr').addEventListener('click', copyQr);
    $('share-qr').addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); copyQr(); } });
    for (const btn of document.querySelectorAll('[data-copy]')) {
      btn.addEventListener('click', () => {
        const status = btn.closest('.modal-content').querySelector('.status');
        copy($(btn.dataset.copy).value, status);
      });
    }
    // Share buttons next to the copy buttons (where the browser can share):
    // the phone's share menu with a short text.
    const SHARE_TEXT = {
      'share-url': () => ({ text: I18n.t('Can you solve this {name} puzzle?', cfg), url: $('share-url').value }),
      'share-game-id': () => ({ text: I18n.t('Can you solve this {name} puzzle? Open {site}, click "Play shared puzzle…" and paste this game ID: {id}',
        { name: cfg.name, site: new URL('../', location.href).href, id: $('share-game-id').value }) }),
      'share-state-url': () => ({ text: I18n.t('Here is how far I got with this {name} puzzle:', cfg), url: $('share-state-url').value }),
    };
    for (const btn of document.querySelectorAll('[data-share]')) {
      btn.hidden = !navigator.share;
      btn.addEventListener('click', () => {
        const status = btn.closest('.modal-content').querySelector('.status');
        navigator.share({ title: pageTitle(cfg), ...SHARE_TEXT[btn.dataset.share]() }).catch((err) => {
          if (err?.name !== 'AbortError') status.textContent = I18n.t('Sharing did not work. Copy the text instead.');
        });
      });
    }

    // --- hints ---
    // The board with the hint done, so the marked cells show the new
    // value. Falls back to the board as it is.
    function hintedState(h) {
      if (!cfg.applyHint) return st.state;
      try {
        const copy = cfg.loadState(st.puzzle, cfg.saveState(st.state));
        cfg.applyHint(st.puzzle, copy, h);
        return copy;
      } catch {
        return st.state;
      }
    }
    let hintList = [];
    let hintIndex = 0;
    function renderHint() {
      const none = hintList.length === 0;
      $('btn-hint-apply').hidden = none || !cfg.applyHint;
      if (none) {
        $('hint-counter').textContent = '0/0';
        $('hint-reason').textContent = I18n.t('No simple deduction found from the current board. Check your marks for mistakes.');
        $('hint-board').replaceChildren();
        $('hint-more').hidden = true;
        $('btn-hint-prev').disabled = true;
        $('btn-hint-next').disabled = true;
        return;
      }
      const h = hintList[hintIndex];
      $('hint-counter').textContent = I18n.t('Hint {n}/{all}', { n: hintIndex + 1, all: hintList.length });
      $('hint-reason').replaceChildren(...withCellRefs(h.reason));
      // Several lines: a step-by-step list.
      $('hint-reason').classList.toggle('steps', h.reason.includes('\n'));
      const { details } = h;
      $('hint-more').hidden = !details;
      $('hint-details').replaceChildren(...withCellRefs(details || ''));
      renderHintBoard();
      $('btn-hint-prev').disabled = hintIndex === 0;
      $('btn-hint-next').disabled = hintIndex === hintList.length - 1;
    }
    // The board marks what the player can read: the text above, and the
    // details only while they are open.
    function renderHintBoard() {
      const h = hintList[hintIndex];
      if (!h) return;
      const more = $('hint-more').open && h.details;
      const reason = more ? `${h.reason}\n${more}` : h.reason;
      $('hint-board').replaceChildren(cfg.render(st.puzzle, hintedState(h), { readonly: true, hint: { ...h, reason } }));
      markHint($('hint-board'), reason);
    }
    $('hint-more').addEventListener('toggle', renderHintBoard);
    $('btn-topbar-hint').addEventListener('click', () => {
      hintList = cfg.hints(st.puzzle, st.state);
      hintIndex = 0;
      $('hint-more').open = false;
      renderHint();
      showModal('modal-hint');
    });
    $('btn-hint-prev').addEventListener('click', () => { hintIndex--; renderHint(); });
    $('btn-hint-next').addEventListener('click', () => { hintIndex++; renderHint(); });
    $('btn-hint-apply').addEventListener('click', () => {
      if (!hintList[hintIndex]) return;
      cfg.applyHint(st.puzzle, st.state, hintList[hintIndex]);
      saveGame();
      renderBoard();
      hideModal('modal-hint');
    });
    $('btn-hint-close').addEventListener('click', () => hideModal('modal-hint'));

    // --- paste ---
    $('play-shared-btn').addEventListener('click', () => {
      $('paste-input').value = '';
      $('paste-status').textContent = '';
      showModal('modal-paste');
      setTimeout(() => $('paste-input').focus(), 0);
    });
    $('btn-paste-cancel').addEventListener('click', () => hideModal('modal-paste'));
    $('btn-paste-start').addEventListener('click', () => {
      const id = extractGameId($('paste-input').value);
      if (!id) { $('paste-status').textContent = I18n.t('No game ID found in that text.'); return; }
      try {
        const { puzzle, s } = readId(id);
        hideModal('modal-paste');
        startGame(puzzle, s);
      } catch (e) {
        $('paste-status').textContent = I18n.t('Could not load that puzzle: {error}', { error: I18n.t(e.message) });
      }
    });

    for (const modal of document.querySelectorAll('.modal')) {
      if (modal.id === 'modal-back-confirm') continue;
      modal.addEventListener('click', (ev) => { if (ev.target === modal) hideModal(modal.id); });
    }

    // --- init: settings, then URL game, then saved game ---
    loadSettings();
    window.__puzzleTest = { st, cfg, encodeId, decodeId, boardImage };
    boot();

    // Board size and options from the last visit.
    function loadSettings() {
      const settings = store.get(SETTINGS_KEY);
      const size = settings?.size;
      if (Number.isInteger(size) && size >= cfg.size.min && size <= cfg.size.max) st.size = size;
      const extra = settings?.extra;
      if (Number.isInteger(extra) && extra >= 0 && extra <= MAX_EXTRA) st.extra = extra;
      if (Levels.isLevel(settings?.level)) st.level = settings.level;
      for (const o of cfg.options || []) {
        if (typeof settings?.opts?.[o.id] === 'boolean') st.opts[o.id] = settings.opts[o.id];
        $(`opt-${o.id}`).checked = st.opts[o.id];
      }
      refreshStepper();
    }

    // First screen: a random board (?start=new), a shared link, the
    // saved game, or the setup screen.
    function boot() {
      const here = new URL(location.href);
      if (here.searchParams.get('start') === 'new') {
        here.searchParams.delete('start');
        window.history.replaceState({}, '', here.pathname + here.search);
        startRandom();
        return;
      }
      const urlId = new URLSearchParams(location.search).get('game-id');
      if (urlId && openLink(urlId)) return;
      const saved = store.get(GAME_KEY);
      if (saved?.id) {
        try { startGame(decodeId(saved.id), saved.s); } catch { store.del(GAME_KEY); }
      }
      if (!st.puzzle) showExample('menu-example');
    }

    // "Play random puzzle" on the main page (?start=new): a new board at
    // the default size, without the setup screen.
    function startRandom() {
      $('menu-screen').hidden = true;
      setTimeout(() => {
        const puzzle = tryBoard(cfg.size.def, defaultOpts(), st.extra ?? levelExtra(cfg.size.def));
        if (puzzle) { st.size = cfg.size.def; startGame(puzzle); return; }
        $('menu-screen').hidden = false;
        $('menu-status').textContent = I18n.t('Could not generate a puzzle. Try again.');
        showExample('menu-example');
      }, 30);
    }

    // Open the shared board once. Then drop the ID from the address,
    // so a refresh loads the saved progress, not the link again.
    // Returns false if the link is broken.
    function openLink(urlId) {
      try {
        const { puzzle, s } = readId(urlId);
        startGame(puzzle, s);
        if (new URLSearchParams(location.search).get('from') === 'recent') st.openedAs = snapshot();
        clearUrl();
        return true;
      } catch (e) {
        $('menu-status').textContent = I18n.t('Shared link is invalid: {error}', { error: I18n.t(e.message) });
        clearUrl();
        return false;
      }
    }
  }

  // --- small helpers shared by games ---
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Builds a CSS grid of cells. renderCell(k, el) styles each cell.
  // onCell(k, ev) is called on left click (ev.button 0) and right click (2).
  // Labels (A, B, C… above, 1, 2, 3… left) go on rows and columns that
  // hold real cells; clue rows and sign columns stay unlabeled.
  // labels: false turns them off.
  function gridBoard({ rows, cols, cellPx = 40, className = '', readonly, renderCell, onCell, labels = true }) {
    const board = document.createElement('div');
    board.className = `board ${className}` + (readonly ? ' readonly' : '');
    board.style.gridTemplateColumns = `repeat(${cols}, ${cellPx}px)`;
    board.style.gridTemplateRows = `repeat(${rows}, ${cellPx}px)`;
    board.style.setProperty('--cell', `${cellPx}px`);
    for (let k = 0; k < rows * cols; k++) {
      const el = document.createElement('div');
      el.className = 'cell';
      el.dataset.k = k;
      renderCell(k, el);
      if (!readonly && onCell) {
        el.addEventListener('click', (ev) => onCell(k, ev));
        el.addEventListener('contextmenu', (ev) => { ev.preventDefault(); onCell(k, ev); });
      }
      board.appendChild(el);
    }
    if (labels) markLabels(board, rows, cols);
    return board;
  }

  // A cell name in a hint text.
  const CELL_REF = /\b([A-Z]{1,2}[1-9]\d?)\b/;

  // The [row, column] pairs (from 0) of the cells a hint text names.
  function namedCells(text) {
    return [...new Set(text.split(CELL_REF).filter((_, i) => i % 2))].map((name) => {
      const [, letters, row] = /^([A-Z]+)(\d+)$/.exec(name);
      const col = [...letters].reduce((a, x) => a * 26 + x.codePointAt(0) - 64, 0) - 1;
      return [row - 1, col];
    });
  }

  // Marks the hint board: the hinted cell turns green, the other cells
  // that the text names get a circle.
  function markHint(root, text) {
    const names = namedCells(text);
    root.querySelectorAll('.cell.hint').forEach(fillHint);
    const ringed = new Set(root.querySelectorAll('.hint-clue'));
    for (const board of root.querySelectorAll('[data-labels]')) {
      const { rows, cols, n } = board.lbl;
      for (const [r, c] of names) {
        const el = board.children[rows[r] * n + cols[c]];
        if (el && !el.classList.contains('hint')) ringed.add(el);
      }
    }
    for (const el of ringed) {
      const ring = document.createElement('span');
      ring.className = 'hint-ring';
      el.append(ring);
    }
    for (const svg of root.querySelectorAll('svg')) if (svg.hintGrid) ringSvg(svg, names);
  }

  // Green fill for plain cells. Shaded cells and the like keep their
  // colour, as it shows the new value; they only have the green frame.
  function fillHint(el) {
    const plain = getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)';
    if (plain || el.matches('.slot, .num, .nr-num')) el.classList.add('hint-fill');
  }

  // Circles on an SVG board. svg.hintGrid: { R, C, s, x, y }, with the
  // cell size s and the top left corner x, y of cell A1.
  function ringSvg(svg, names) {
    const { R, C, s, x, y } = svg.hintGrid;
    // Boards with one rect per cell, in order: skip the hinted cells.
    const rects = [...svg.querySelectorAll('rect[class*="-cell"]')];
    const hinted = (k) => rects.length === R * C && rects[k].classList.contains('hint');
    for (const [r, c] of names) {
      if (r >= R || c >= C || hinted(r * C + c)) continue;
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const at = { cx: x + (c + 0.5) * s, cy: y + (r + 0.5) * s, r: s * 0.42, class: 'hint-ring' };
      for (const [a, v] of Object.entries(at)) ring.setAttribute(a, v);
      svg.append(ring);
    }
  }

  // Splits text into text nodes and boxed cell names ("F1", "AB12"),
  // so a cell name in a hint reads as a board cell.
  function withCellRefs(text) {
    return text.split(CELL_REF).map((part, i) => {
      if (i % 2 === 0) return document.createTextNode(part);
      const el = document.createElement('span');
      el.className = 'cell-ref';
      el.textContent = part;
      return el;
    });
  }

  // "1 star", "3 stars": a count with its word, plural when not 1.
  function plural(n, word) {
    return `${n} ${word}${n === 1 ? '' : 's'}`;
  }

  // Class for a cell in the result view: right ('ok'), wrong ('bad'),
  // or not entered yet ('show'). `entered` tells if the player set it.
  function resultClass(mine, answer, entered = Boolean(mine)) {
    if (mine === answer) return 'ok';
    return entered ? 'bad' : 'show';
  }

  // Column name: A..Z, then AA, AB, …
  const colName = (c) => (c >= 26 ? colName(Math.floor(c / 26) - 1) : '') + String.fromCodePoint(65 + (c % 26));
  // Cell name like "D2" for cell k of a grid with C columns.
  const cellName = (k, C) => colName(k % C) + (Math.floor(k / C) + 1);

  // Labels for an SVG grid board (A, B, … on top; 1, 2, … on the left),
  // so hints can name cells like "B2". The board keeps a margin of
  // SVG_LABEL px on the top and left for them. s: cell size in px.
  const SVG_LABEL = 18;
  function svgLabels(svg, R, C, s, pad = 2) {
    svg.hintGrid = { R, C, s, x: SVG_LABEL + pad, y: SVG_LABEL + pad };
    const add = (x, y, text) => {
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      for (const [a, v] of Object.entries({ x, y, class: 'svg-label', 'text-anchor': 'middle' })) t.setAttribute(a, v);
      t.textContent = text;
      svg.appendChild(t);
    };
    for (let c = 0; c < C; c++) add(SVG_LABEL + pad + (c + 0.5) * s, 13, colName(c));
    for (let r = 0; r < R; r++) add(9, SVG_LABEL + pad + (r + 0.5) * s + 4, r + 1);
  }

  // Notes which grid rows and columns hold real cells (class "cell").
  function markLabels(board, rows, cols) {
    const real = (r, c) => board.children[r * cols + c].classList.contains('cell');
    const used = (n, m, at) => Array.from({ length: n }, (_, i) => i)
      .filter((i) => Array.from({ length: m }, (_, j) => j).some((j) => at(i, j)));
    const r = used(rows, cols, real), c = used(cols, rows, (i, j) => real(j, i));
    if (r.length < 2 || c.length < 2) return;
    board.dataset.labels = '';
    board.lbl = { rows: r, cols: c, n: cols };
  }

  // Wraps a marked board and puts the labels outside its frame. Label
  // places come from the cells, so any gap, border or zoom works.
  function addLabels(board) {
    if (!board.lbl || board.lbl.done) return;
    board.lbl.done = true;
    const { rows, cols, n } = board.lbl;
    const wrap = document.createElement('div');
    wrap.className = 'grid-labels';
    board.replaceWith(wrap);
    wrap.append(board);
    const make = (cls, text) => {
      const el = document.createElement('span');
      el.className = cls;
      el.textContent = text;
      wrap.append(el);
      return el;
    };
    const top = cols.map((c, i) => [make('gl gl-col', colName(i)), board.children[rows[0] * n + c]]);
    const left = rows.map((r, i) => [make('gl gl-row', i + 1), board.children[r * n + cols[0]]]);
    // Offset of a cell inside the wrapper.
    const pos = (el) => {
      let x = el.offsetLeft, y = el.offsetTop;
      if (el.offsetParent === board) { x += board.offsetLeft; y += board.offsetTop; }
      return [x, y];
    };
    const place = () => {
      for (const [lab, cell] of top) { lab.style.left = `${pos(cell)[0]}px`; lab.style.width = `${cell.offsetWidth}px`; }
      for (const [lab, cell] of left) { lab.style.top = `${pos(cell)[1]}px`; lab.style.height = `${cell.offsetHeight}px`; }
    };
    new ResizeObserver(place).observe(board);
    place();
  }

  // Labels every marked board once it is on the page.
  function watchLabels() {
    const scan = (node) => {
      if (node.nodeType !== 1) return;
      if (node.lbl) addLabels(node);
      for (const b of node.querySelectorAll('[data-labels]')) addLabels(b);
    };
    new MutationObserver((list) => { for (const m of list) m.addedNodes.forEach(scan); })
      .observe(document.body, { childList: true, subtree: true });
    scan(document.body);
  }

  // The numbers 1..n.
  const oneTo = (n) => Array.from({ length: n }, (_, i) => i + 1);

  // Is the keyboardless mode on? site.js has the switch and reads the same
  // key. It loads after the board of a link is drawn, so read it here too.
  function noKeys() {
    try { return localStorage.getItem('logic-puzzles:keyboardless') !== 'off'; } catch { return true; }
  }

  // Keyboardless mode (settings popup, site.js): a tap on an input opens
  // a popup with its values. `list()` gives them: { text }, or
  // { text, key, value } for a value that is set with a key press.
  function pickInput(input, list) {
    // "none": the phone shows no keyboard. A real one still works.
    const mode = () => {
      input.inputMode = noKeys() ? 'none' : input.dataset.mode;
      input.classList.toggle('no-keys', noKeys());
    };
    input.dataset.mode = input.inputMode || 'text';
    mode();
    // The setting may have changed since the board was drawn.
    input.addEventListener('pointerdown', mode);
    // No focus by a tap: the phone would mark the number as selected text.
    input.addEventListener('mousedown', (ev) => { if (noKeys()) ev.preventDefault(); });
    input.addEventListener('click', () => { if (noKeys()) openPicker(input, list()); });
  }

  function openPicker(input, values) {
    let modal = document.getElementById('modal-pick');
    if (!modal) {
      document.body.insertAdjacentHTML('beforeend', `<div id="modal-pick" class="modal" hidden><div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="pick-title">
  <h2 id="pick-title">${I18n.t('Pick a value')}</h2><div id="pick-values"></div>
  <div class="actions"><button id="pick-clear" class="danger" type="button">${I18n.t('Clear cell')}</button>
    <button id="pick-close" type="button">${I18n.t('Close')}</button></div>
</div></div>`);
      modal = document.getElementById('modal-pick');
      modal.addEventListener('click', (ev) => { if (ev.target === modal) modal.hidden = true; });
      document.getElementById('pick-close').addEventListener('click', () => { modal.hidden = true; });
    }
    const set = ({ text, key }) => {
      modal.hidden = true;
      if (key) { input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })); return; }
      input.value = text;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const box = document.getElementById('pick-values');
    box.style.setProperty('--cols', values.length > 9 ? 5 : 3);
    box.replaceChildren(...values.map((v) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = v.text;
      b.dataset.value = v.value ?? v.text;
      b.setAttribute('aria-pressed', String(v.text === input.value));
      b.addEventListener('click', () => set(v));
      return b;
    }));
    const clear = document.getElementById('pick-clear');
    clear.disabled = !input.value;
    clear.onclick = () => set({ text: '' });
    modal.hidden = false;
  }

  // Text input for one digit (1..max). Arrow keys move between inputs
  // of the same board (inputs carry data-r / data-c). The popup of the
  // keyboardless mode offers 1..max, or only `values`; `extra` adds more
  // (see pickInput).
  function digitInput({ r, c, value, max, onSet, values, extra = [] }) {
    const input = document.createElement('input');
    input.type = 'text';
    input.inputMode = 'numeric';
    input.autocomplete = 'off';
    input.className = 'digit-input';
    input.dataset.r = r;
    input.dataset.c = c;
    input.value = value || '';
    input.addEventListener('input', () => {
      const digits = input.value.replaceAll(/\D/g, '');
      let v = digits ? Number(digits.slice(-1)) : 0;
      if (max >= 10 && digits.length >= 2 && Number(digits.slice(-2)) <= max) v = Number(digits.slice(-2));
      if (v > max) v = 0;
      input.value = v || '';
      onSet(v);
    });
    pickInput(input, () => [...(values || oneTo(max)).map((v) => ({ text: String(v) })), ...extra]);
    // Select the number, to type over it.
    input.addEventListener('focus', () => { if (input.inputMode !== 'none') input.select(); });
    input.addEventListener('keydown', (ev) => {
      const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[ev.key];
      if (!d) return;
      ev.preventDefault();
      const board = input.closest('.board') || document;
      let nr = r, nc = c;
      for (let i = 0; i < 40; i++) {
        nr += d[0]; nc += d[1];
        const next = board.querySelector(`input[data-r="${nr}"][data-c="${nc}"]`);
        if (next) { next.focus(); return; }
      }
    });
    return input;
  }

  // Adds thick border classes where a neighbour is in another region.
  // Use with the "pz-regions" board class.
  function regionBorders(el, k, region, rows, cols) {
    const r = Math.floor(k / cols), c = k % cols;
    const other = (rr, cc) => rr < 0 || cc < 0 || rr >= rows || cc >= cols || region[rr * cols + cc] !== region[k];
    if (other(r - 1, c)) el.classList.add('bt');
    if (other(r + 1, c)) el.classList.add('bb');
    if (other(r, c - 1)) el.classList.add('bl');
    if (other(r, c + 1)) el.classList.add('br');
  }

  // Grows regions over an R x C grid. `groups` is a list of cell lists;
  // each group becomes one region (its cells joined by L-shaped paths),
  // then regions grow at random until the grid is full.
  // Returns region ids, or null if two groups' paths cross.
  // `avoid(k)` marks cells a path may not cross (except its own ends).
  function growRegions(R, C, groups, avoid = () => false) {
    const region = new Int32Array(R * C).fill(-1);
    for (let id = 0; id < groups.length; id++) {
      if (!joinGroup(region, C, groups[id], id, avoid)) return null;
    }
    fillRest(R, C, region);
    return region;
  }

  // Joins the cells of a group to its first cell by random L-shaped
  // paths. Returns false if a path crosses another region or an avoided cell.
  function joinGroup(region, C, group, id, avoid) {
    region[group[0]] = id;
    for (const j of group.slice(1)) {
      for (const cell of pathCells(C, group[0], j)) {
        if (region[cell] >= 0 && region[cell] !== id) return false;
        if (avoid(cell) && !group.includes(cell)) return false;
        region[cell] = id;
      }
    }
    return true;
  }

  // Cells of a random L-shaped path from cell a to cell b (without a).
  // Yields one cell at a time, so the random steps stay in order.
  function* pathCells(C, a, b) {
    let r = Math.floor(a / C), c = a % C;
    const tr = Math.floor(b / C), tc = b % C;
    while (r !== tr || c !== tc) {
      if (c !== tc && (r === tr || Math.random() < 0.5)) c += Math.sign(tc - c);
      else r += Math.sign(tr - r);
      yield r * C + c;
    }
  }

  // Grows the regions at random until every cell has one.
  function fillRest(R, C, region) {
    let open = region.filter((x) => x < 0).length;
    while (open > 0) {
      const front = [];
      for (let k = 0; k < R * C; k++) {
        if (region[k] >= 0) front.push(...openSides(R, C, region, k).map((j) => [j, region[k]]));
      }
      const [cell, g] = front[Math.floor(Math.random() * front.length)];
      region[cell] = g;
      open--;
    }
  }

  // Free cells next to k (up, down, left, right).
  function openSides(R, C, region, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nc >= 0 && nr < R && nc < C && region[nr * C + nc] < 0) out.push(nr * C + nc);
    }
    return out;
  }

  // Generator helper: while `solveAll()` finds a second answer, give the
  // answer at one random cell where that answer differs. `skip(k)` marks
  // cells that never get a given. Stops after `limit` tries or at `until`.
  function addGivens(given, sol, solveAll, { skip = () => false, limit = sol.length, until = Infinity } = {}) {
    for (let t = 0; t < limit && Date.now() < until; t++) {
      const res = solveAll();
      if (res.solutions.length === 1 && !res.capped) return;
      const other = res.solutions.find((x) => x.some((v, k) => !skip(k) && v !== sol[k]));
      const diff = [...sol.keys()].filter((k) => !skip(k) && !given[k] && other?.[k] !== sol[k]);
      if (!diff.length) return;
      const k = diff[Math.floor(Math.random() * diff.length)];
      given[k] = sol[k];
    }
  }

  // Option puzzles: st[i] is 0 (open), 1 (used) or 2 (not used). Each
  // group (a list of option indexes) uses exactly one option.
  // Returns -1 (broken), 0 (no change), 1 (changed) or 2 (logged one
  // pick; entry(open) makes the log entry).
  function pickRound(groups, st, log, entry) {
    let changed = 0;
    for (const list of groups) {
      const used = list.filter((i) => st[i] === 1), open = list.filter((i) => st[i] === 0);
      if (used.length > 1 || (!used.length && !open.length)) return -1;
      if (used.length || open.length !== 1) continue;
      st[open[0]] = 1;
      changed = 1;
      if (log) { log.push(entry(open)); return 2; }
    }
    return changed;
  }

  // Used options rule out the options they clash with (clash(i, j)).
  // Returns -1 if two used options clash, 1 if something changed, else 0.
  function clashRound(st, clash) {
    let changed = 0;
    for (let i = 0; i < st.length; i++) {
      if (st[i] !== 1) continue;
      for (let j = 0; j < st.length; j++) {
        if (j === i || st[j] === 2 || !clash(i, j)) continue;
        if (st[j] === 1) return -1;
        st[j] = 2;
        changed = 1;
      }
    }
    return changed;
  }

  // Forced moves for option puzzles (see pickRound). With a log it stops
  // after the first logged pick. Returns false if broken.
  function settleOptions(groups, st, clash, log, entry) {
    for (let changed = true; changed;) {
      const a = pickRound(groups, st, log, entry);
      if (a < 0) return false;
      if (a === 2) return true;
      const b = clashRound(st, clash);
      if (b < 0) return false;
      changed = a > 0 || b > 0;
    }
    return true;
  }

  // Cells next to k on an R×C board: up, down, left, right (if inside).
  function sides(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    if (r > 0) out.push(k - C);
    if (r < R - 1) out.push(k + C);
    if (c > 0) out.push(k - 1);
    if (c < C - 1) out.push(k + 1);
    return out;
  }

  // The up to eight cells around k on an R×C board, row by row.
  function around(R, C, k) {
    const r = Math.floor(k / C), c = k % C, out = [];
    for (let a = Math.max(0, r - 1); a <= Math.min(R - 1, r + 1); a++) {
      for (let b = Math.max(0, c - 1); b <= Math.min(C - 1, c + 1); b++) if (a !== r || b !== c) out.push(a * C + b);
    }
    return out;
  }

  // Generator helper: drops givens in random order while `unique()`
  // holds. `keep(k)` marks givens that stay. `empty` is the value of a
  // cell without a given. Stops at the time `until`.
  // Splits region `id` in two connected parts. The part around a cell far
  // from the first one gets the number `fresh`. False for a single cell.
  function splitRegion(R, C, region, id, fresh) {
    const cells = [...region.keys()].filter((k) => region[k] === id);
    if (cells.length < 2) return false;
    const inside = new Set(cells);
    const far = (from) => {
      const seen = new Set([from]);
      for (const k of seen) for (const j of sides(R, C, k)) if (inside.has(j)) seen.add(j);
      return [...seen].at(-1);
    };
    const a = far(shuffle(cells.slice())[0]), b = far(a);
    // Both parts grow in turn.
    const parts = [[a], [b]], taken = new Set([a, b]);
    const grow = (part) => {
      const next = shuffle(part.flatMap((k) => sides(R, C, k)).filter((j) => inside.has(j) && !taken.has(j)))[0];
      if (next === undefined) return false;
      taken.add(next);
      part.push(next);
      return true;
    };
    for (let more = true; more;) more = parts.map(grow).some(Boolean);
    for (const k of parts[1]) region[k] = fresh;
    return true;
  }

  // Gives cell k to a region next to it. Returns the new regions, or null
  // if the old region would fall apart.
  function moveCell(R, C, region, k) {
    const id = region[k];
    const to = shuffle(sides(R, C, k).filter((j) => region[j] !== id))[0];
    if (to === undefined) return null;
    const next = region.slice();
    next[k] = region[to];
    const left = [...next.keys()].filter((j) => next[j] === id);
    const seen = new Set(left.slice(0, 1));
    for (const j of seen) for (const i of sides(R, C, j)) if (next[i] === id) seen.add(i);
    return left.length && seen.size === left.length ? next : null;
  }

  // Improves a board by small changes until logic alone solves it.
  // change(x) gives a changed copy or null. open(x) tells how much logic
  // leaves open (Infinity: not allowed). Null if that does not work.
  function climb(x, change, open, { tries, until }) {
    let left = open(x);
    for (let t = 0; t < tries && left && left < Infinity && Date.now() < until; t++) {
      const next = change(x);
      const now = next ? open(next) : Infinity;
      if (now <= left) { x = next; left = now; }
    }
    return left ? null : x;
  }

  function dropGivens(given, unique, { keep = () => false, until = Infinity, empty = 0 } = {}) {
    const full = given.slice();
    for (const k of shuffle([...given.keys()])) {
      if (given[k] === empty || (!empty && !given[k]) || keep(k)) continue;
      const v = given[k];
      given[k] = empty;
      if (!unique()) given[k] = v;
      if (Date.now() > until) break;
    }
    addClues(given, full);
  }

  // Region tints for coloured region boards.
  const TINTS = ['#fde2e4', '#e2ece9', '#fff1e6', '#dfe7fd', '#f0efeb', '#e9edc9', '#fad2e1', '#cddafd',
    '#eae4e9', '#d8e2dc', '#fce1b6', '#d0f4de'];

  // An arrow icon (SVG) turned to direction d: 0 = up, then clockwise
  // in steps of 45 degrees (2 = right, 4 = down, 6 = left).
  function arrowIcon(d) {
    const span = document.createElement('span');
    span.className = 'pz-arrow';
    span.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 L19 11 H14 V21 H10 V11 H5 Z"/></svg>';
    span.style.transform = `rotate(${d * 45}deg)`;
    return span;
  }

  // A figure drawn with CSS: 1 square, 2 circle, 3 triangle.
  function figure(v) {
    const span = document.createElement('span');
    span.className = 'pz-fig pz-fig' + v;
    return span;
  }

  // Small shape pictures for the rules. items: { cells: [[r, c, text?]],
  // caption, bad }; bad pictures are crossed out. note: text below,
  // title: text above.
  function shapeFigures(items, note, title) {
    const wrap = document.createElement('div');
    if (title) {
      const p = document.createElement('p');
      p.className = 'shape-title';
      p.textContent = I18n.t(title);
      wrap.append(p);
    }
    const box = document.createElement('div');
    box.className = 'shape-figs';
    for (const { cells, caption, bad } of items) {
      const R = Math.max(...cells.map(([r]) => r)) + 1, C = Math.max(...cells.map(([, c]) => c)) + 1;
      const grid = document.createElement('div');
      grid.className = 'shape-fig';
      grid.style.gridTemplateColumns = `repeat(${C}, 18px)`;
      for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
          const cell = document.createElement('span');
          const hit = cells.find(([a, b]) => a === r && b === c);
          if (hit) { cell.className = 'on'; cell.textContent = hit[2] || ''; }
          grid.append(cell);
        }
      }
      const fig = document.createElement('figure');
      if (bad) fig.className = 'bad';
      const cap = document.createElement('figcaption');
      cap.textContent = caption;
      fig.append(grid, cap);
      box.append(fig);
    }
    wrap.append(box);
    if (note) {
      const p = document.createElement('p');
      p.className = 'shape-note';
      p.textContent = note;
      wrap.append(p);
    }
    return wrap;
  }

  // Cell size that keeps the board inside narrow screens.
  function fitCell(cols, max = 44, min = 22) {
    const avail = Math.min(window.innerWidth, 900) - 48;
    return Math.max(min, Math.min(max, Math.floor(avail / cols) - 2));
  }

  // Graph connectivity: test if all nodes in graph p are connected
  function graphConnected(p, active) {
    if (!p.isl?.length) return true;
    const seen = new Uint8Array(p.isl.length);
    const stack = [0];
    seen[0] = 1;
    while (stack.length) {
      const i = stack.pop();
      for (const j of p.of[i]) {
        if (!active[j]) continue;
        const o = p.pairs[j].a === i ? p.pairs[j].b : p.pairs[j].a;
        if (!seen[o]) { seen[o] = 1; stack.push(o); }
      }
    }
    return seen.every(Boolean);
  }

  // Island degree propagation step (used by Hashiwokakero, Korekutokonekuto, Ichimaga)
  function updateIslandEdges(p, i, least, most, lo, hi) {
    const js = p.of[i];
    const sumLo = js.reduce((a, j) => a + lo[j], 0), sumHi = js.reduce((a, j) => a + hi[j], 0);
    if (sumLo > most || sumHi < least) return null;
    const changed = [];
    for (const j of js) {
      const minJ = Math.max(lo[j], least - (sumHi - hi[j]));
      const maxJ = Math.min(hi[j], most - (sumLo - lo[j]));
      if (minJ > maxJ) return null;
      if (minJ !== lo[j] || maxJ !== hi[j]) { lo[j] = minJ; hi[j] = maxJ; changed.push(j); }
    }
    return { changed, sumLo, sumHi };
  }

  function islandDegreeStep(p, lo, hi, log, formatReason) {
    for (let i = 0; i < p.isl.length; i++) {
      const n = p.isl[i].n;
      const least = n < 0 ? 1 : n, most = n < 0 ? 99 : n;
      const res = updateIslandEdges(p, i, least, most, lo, hi);
      if (!res) return -1;
      if (res.changed.length) {
        if (log && formatReason) {
          log.push({ pairs: res.changed, island: i, reason: formatReason(n, res.sumLo, res.sumHi) });
        }
        return res.changed.length;
      }
    }
    return 0;
  }

  // Backtracking solver for island graphs
  function solveIslandGraph(p, settleFn, maxCapacity = 2, stopAt = 2, maxNodes = 20000) {
    const solutions = [];
    let nodes = 0;
    (function rec(lo, hi) {
      if (solutions.length >= stopAt || ++nodes > maxNodes) return;
      if (!settleFn(p, lo, hi)) return;
      const j = lo.findIndex((v, i) => v !== hi[i]);
      if (j < 0) {
        if (graphConnected(p, lo)) solutions.push(Int8Array.from(lo));
        return;
      }
      for (let v = hi[j]; v >= lo[j]; v--) {
        const l2 = Int8Array.from(lo), h2 = Int8Array.from(hi);
        l2[j] = v; h2[j] = v;
        rec(l2, h2);
      }
    })(new Int8Array(p.pairs.length), new Int8Array(p.pairs.length).fill(maxCapacity));
    return { solutions, capped: nodes > maxNodes };
  }

  // Grow an island branch (used in Hashiwokakero, Korekutokonekuto)
  function tryAddIslandBranch(R, C, isl, grid, bridges, maxCount) {
    const from = isl[Math.floor(Math.random() * isl.length)];
    const [dr, dc] = [[0, 1], [1, 0], [0, -1], [-1, 0]][Math.floor(Math.random() * 4)];
    const len = 2 + Math.floor(Math.random() * 4);
    const r = Math.floor(from.k / C), c = from.k % C;
    const er = r + dr * len, ec = c + dc * len;
    if (er < 0 || ec < 0 || er >= R || ec >= C) return;
    const path = [];
    for (let i = 1; i < len; i++) path.push((r + dr * i) * C + c + dc * i);
    const end = er * C + ec;
    if (path.some((k) => grid[k] !== -1) || grid[end] === -2) return;
    if (grid[end] === -1) {
      const nr = [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([a, b]) => {
        const x = er + a, y = ec + b;
        return x >= 0 && y >= 0 && x < R && y < C && grid[x * C + y] >= 0 && x * C + y !== path.at(-1);
      });
      if (nr) return;
      grid[end] = isl.length;
      isl.push({ k: end, n: 0 });
    } else if (Math.random() < 0.7) return;
    const a = grid[from.k], b = grid[end];
    if (bridges.some((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a))) return;
    const count = maxCount > 1 && Math.random() < 0.35 ? 2 : 1;
    bridges.push({ a, b, count });
    path.forEach((k) => { grid[k] = -2; });
    isl[a].n += count;
    isl[b].n += count;
  }

  function growIslandNetwork(R, C, maxCount = 2) {
    const grid = new Int32Array(R * C).fill(-1);
    const isl = [];
    const bridges = [];
    const startCell = Math.floor(Math.random() * R * C);
    grid[startCell] = 0;
    isl.push({ k: startCell, n: 0 });
    const target = Math.round(R * C * 0.22);
    for (let tries = 0; tries < 2000 && isl.length < target; tries++) {
      tryAddIslandBranch(R, C, isl, grid, bridges, maxCount);
    }
    if (isl.length < Math.max(4, target * 0.7)) return null;
    return { isl, grid, bridges };
  }

  function buildIslandPairs(p, blockedSet) {
    const { R, C, isl } = p;
    const at = new Map(isl.map((x, i) => [x.k, i]));
    p.pairs = [];
    isl.forEach((x, i) => {
      const r = Math.floor(x.k / C), c = x.k % C;
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const cells = [];
        let nr = r + dr, nc = c + dc;
        while (nr < R && nc < C && !at.has(nr * C + nc) && !blockedSet?.has(nr * C + nc)) {
          cells.push(nr * C + nc); nr += dr; nc += dc;
        }
        if (nr < R && nc < C && at.has(nr * C + nc)) p.pairs.push({ a: i, b: at.get(nr * C + nc), cells, horiz: dr === 0 });
      }
    });
    p.of = isl.map(() => []);
    p.pairs.forEach((q, j) => { p.of[q.a].push(j); p.of[q.b].push(j); });
    p.cross = p.pairs.map(() => []);
    p.pairs.forEach((q, i) => p.pairs.forEach((o, j) => {
      if (i < j && q.horiz !== o.horiz && q.cells.some((k) => o.cells.includes(k))) { p.cross[i].push(j); p.cross[j].push(i); }
    }));
    return p;
  }

  function checkCrossingPairs(p, lo, hi, log, noun = 'Bridges') {
    for (let j = 0; j < p.pairs.length; j++) {
      if (!lo[j]) continue;
      for (const o of p.cross[j]) {
        if (lo[o]) return -1;
        if (hi[o]) {
          hi[o] = 0;
          if (log) log.push({ pairs: [o], reason: `${noun} may not cross. Another already runs across here.` });
          return 1;
        }
      }
    }
    return 0;
  }

  function shapeKey(C, cells) {
    const pts = cells.map((k) => [Math.floor(k / C), k % C]);
    const trans = [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0], [-1, 0, 0, 1], [0, 1, 1, 0], [1, 0, 0, -1], [0, -1, -1, 0]];
    const forms = trans.map(([a, b, c, d]) => {
      const q = pts.map(([r, col]) => [a * r + b * col, c * r + d * col]);
      const minR = Math.min(...q.map((p) => p[0])), minC = Math.min(...q.map((p) => p[1]));
      return q.map(([r, col]) => `${r - minR},${col - minC}`).sort().join(' ');
    });
    forms.sort((x, y) => x.localeCompare(y));
    return forms[0];
  }

  function runIslandStep(p, lo, hi, log, formatReason, checkCrossingsFn) {
    const r = islandDegreeStep(p, lo, hi, log, formatReason);
    if (r !== 0) return r;
    const crossRes = checkCrossingsFn ? checkCrossingsFn(p, lo, hi, log) : 0;
    if (crossRes !== 0) return crossRes;
    return graphConnected(p, hi) ? 0 : -1;
  }

  function settleIslandGraph(p, lo, hi, stepFn) {
    let r = 1;
    while (r > 0) r = stepFn(p, lo, hi);
    return r === 0;
  }

  function graphRegionBorders(g, region) {
    const border = [];
    for (let e = 0; e < g.E; e++) {
      const [a, b] = g.ends[e];
      if (region[a] === region[b]) continue;
      border[region[a]] ??= []; border[region[a]].push(e);
      border[region[b]] ??= []; border[region[b]].push(e);
    }
    return border;
  }

  // Draw region boundary walls on SVG
  function drawRegionWalls(p, svg, k, x, y, s) {
    const { R, C, region } = p;
    const r = Math.floor(k / C), c = k % C;
    const x0 = x - s / 2, y0 = y - s / 2;
    const wall = (x1, y1, x2, y2) => {
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
      l.setAttribute('class', 'lp-wall');
      svg.appendChild(l);
    };
    if (c < C - 1 && region[k + 1] !== region[k]) wall(x0 + s, y0, x0 + s, y0 + s);
    if (r < R - 1 && region[k + C] !== region[k]) wall(x0, y0 + s, x0 + s, y0 + s);
  }

  function encodeRegions(p) {
    return { n: p.R, g: Array.from(p.region, (v) => v.toString(36).padStart(2, '0')).join('') };
  }

  function decodeRegions(d) {
    const n = d?.n;
    if (!Number.isInteger(n) || n < 2 || n > 16) throw new Error('Invalid board size');
    if (typeof d.g !== 'string' || d.g.length !== 2 * n * n) throw new Error('Invalid regions');
    return { R: n, C: n, region: Int32Array.from({ length: n * n }, (_, k) => Number.parseInt(d.g.slice(2 * k, 2 * k + 2), 36)) };
  }

  function findIslandHint(p, state, stepFn, maxCap = 2, defaultReason = 'No simple step is left.') {
    const lo = Int8Array.from(state), hi = new Int8Array(state.length).fill(maxCap);
    const log = [];
    for (let i = 0; i < 50 && !log.some((x) => x.pairs.some((j) => lo[j] > state[j])); i++) {
      if (stepFn(lo, hi, log) <= 0) break;
    }
    const firstUseful = log.find((x) => x.pairs.some((j) => lo[j] > state[j]));
    if (firstUseful) {
      return [{
        pairs: firstUseful.pairs.filter((j) => lo[j] > state[j]),
        island: firstUseful.island,
        set: firstUseful.pairs.map((j) => [j, Math.max(lo[j], state[j])]),
        reason: firstUseful.reason,
      }];
    }
    const j = state.findIndex((v, i) => v < p.solution[i]);
    if (j >= 0) return [{ pairs: [j], set: [[j, p.solution[j]]], reason: defaultReason }];
    return [];
  }

  // --- Hints by units ------------------------------------------------
  // For games where each cell takes one value. A unit is a group of cells
  // (a room, a row) with a rule. Every way to fill a unit from the cells'
  // candidates is tried; a value that no good way uses is struck out. If
  // that is stuck, a value is supposed and followed until a rule breaks.
  //
  // o: cand (array of value lists per cell; a list of one = known),
  //    units [{ name, cells, ok(get, full) }] (get(k): the value of cell k
  //    in the way being tried, else its only candidate, else 0; ok
  //    returns false if the rules break; `full`: all unit cells set;
  //    or ways(cand) instead of ok, for a long unit: returns { seen, any }
  //    like unitWays),
  //    name(k) (cell name), say(v) (value name, "a circle"),
  //    want(k, cand) (true if cell k with these candidates is a step to
  //    show: one value left that the player still has to enter),
  //    maxWays (per unit, default 20000), ms (time limit, default 2000).
  // Returns { k, v, reason, details } or null.
  function unitHint(setup) {
    const o = { ...setup, kept: new Map() };
    const plain = shortUnitHint(o);
    if (plain && !tooHard(plain)) return plain;
    return unitTryHint(o) || plain || deepUnitHint(setup);
  }

  // The cell that needs the fewest unit steps, or null if the units alone
  // settle none.
  function shortUnitHint(o) {
    const cand = o.cand.map((c) => c.slice()), log = [];
    const found = () => [...cand.keys()].filter((k) => o.want(k, cand[k]));
    for (let size = -1; size !== log.length && !found().length;) {
      size = log.length;
      for (const unit of o.units) if (narrowUnit(o, cand, unit, log).bad) return null;
    }
    let best = null;
    for (const k of found().slice(0, 6)) {
      const units = neededUnits(o, log, k);
      if (!best || units.length < best.units.length) best = { k, units };
      if (best.units.length === 1) break;
    }
    if (!best) return null;
    const { k, units } = best, steps = [];
    const v = replay(o, units, steps)[k][0];
    return { k, v, reason: unitReason(o, steps, k, v), details: unitDetails(o, units, k, v) };
  }

  // The long text for a unit hint: per unit, every way that is left to
  // fill it. Undefined if a unit has too many ways to show.
  function unitDetails(o, units, k, v) {
    const cand = o.cand.map((c) => c.slice()), parts = [];
    for (const unit of units) {
      const text = waysText(o, cand, unit) || leftText(o, cand, unit);
      const before = cand.map((c) => c.slice());
      narrowUnit(o, cand, unit, []);
      parts.push([text, ...unit.cells.filter((x) => cand[x].length < before[x].length && !(x === k && cand[x].length === 1)).slice(0, 6).map((x) => `So ${o.name(x)} can only be ${joinList(cand[x].map(o.say), 'or')}.`)].join('\n'));
    }
    const last = `So ${o.name(k)} is ${o.say(v)}.`;
    return [...parts, last].join('\n').split('\n').length > MAX_DETAILS ? shortDetails(o, units, last) : [...parts, last].join('\n');
  }

  // A unit with too many ways to list: what its cells can still be.
  function leftText(o, cand, unit) {
    const open = unit.cells.filter((x) => cand[x].length > 1), known = unit.cells.filter((x) => cand[x].length === 1);
    const list = (xs) => xs.slice(0, 12).map((x) => `${o.name(x)} ${joinList(cand[x].map(o.say), 'or')}`).join('; ');
    return [
      `Look at ${unit.name}. Its ways are not listed one by one here.`,
      known.length && `Known there: ${list(known)}.`,
      open.length && `Still possible there: ${list(open)}${open.length > 12 ? '; and so on' : ''}.`,
    ].filter(Boolean).join('\n');
  }

  // A chain that is too long to write out: only what each unit leaves.
  function shortDetails(o, units, last) {
    const cand = o.cand.map((c) => c.slice()), out = [];
    for (const unit of units) {
      const before = cand.map((c) => c.length);
      narrowUnit(o, cand, unit, []);
      const less = unit.cells.filter((x) => cand[x].length < before[x]).slice(0, 4)
        .map((x) => `${o.name(x)} can only be ${joinList(cand[x].map(o.say), 'or')}`);
      out.push(`Look at ${unit.name}: ${less.join('; ')}.`);
    }
    return [...out.slice(0, MAX_DETAILS - 1), last].join('\n');
  }

  // Longer details help nobody.
  const MAX_WAYS = 8, MAX_DETAILS = 20;

  // "Row 1 can be filled in only these ways (A1, B1, C1):" and the ways,
  // or '' if there are too many.
  function waysText(o, cand, unit) {
    const { cells } = unit;
    if (unit.ways || cells.length > 10) return '';
    const val = new Map();
    const get = (k) => {
      if (val.has(k)) return val.get(k);
      return !cells.includes(k) && cand[k].length === 1 ? cand[k][0] : 0;
    };
    const differ = () => new Set(val.values()).size === val.size;
    const ok = unit.distinct ? differ : (full) => unit.ok(get, full);
    const ways = listWays(cells, (k) => cand[k], val, ok);
    if (!ways) return '';
    const name = unit.name.charAt(0).toUpperCase() + unit.name.slice(1);
    return waysLines(name, cells.map(o.name), ways.map((w) => w.map(o.say)));
  }

  // Every way to give the cells a value, at most MAX_WAYS; null if there
  // are more, or if the search takes too long. val: Map of the values so
  // far; ok(full) checks them.
  function listWays(cells, valuesOf, val, ok) {
    const ways = [];
    let nodes = 0;
    const rec = (i) => {
      if (++nodes > 20000 || ways.length > MAX_WAYS) return;
      if (i === cells.length) {
        if (ok(true)) ways.push(cells.map((k) => val.get(k)));
        return;
      }
      for (const v of valuesOf(cells[i])) {
        val.set(cells[i], v);
        if (ok(false)) rec(i + 1);
      }
      val.delete(cells[i]);
    };
    rec(0);
    return ways.length && ways.length <= MAX_WAYS && nodes <= 20000 ? ways : null;
  }

  function waysLines(name, cellNames, ways) {
    const how = ways.length === 1 ? 'this way' : 'these ways';
    return [`${name} can be filled in only ${how} (${cellNames.join(', ')}):`, ...ways.map((w) => `• ${w.join(', ')}`)].join('\n');
  }

  const MAX_PLACES = 14;
  // Details for a clue that fits in one place only (Rects, Pieces).
  // others: [text of the place, why it fails or ''] of the other places.
  function placeDetails(clue, one, others) {
    if (!others.length) return `By its own rule, the clue at ${clue} has no other place on the board.`;
    return [`The clue at ${clue} has no other place:`, ...others.slice(0, MAX_PLACES).map(([text, why]) => `• ${text}: ${why || 'it does not go with the other clues'}.`),
      ...(others.length > MAX_PLACES ? [`• ${others.length - MAX_PLACES} more places fail too.`] : []), `Only ${one} is left.`].join('\n');
  }

  // Works through these units in order. Returns the candidates left.
  function replay(o, units, log = []) {
    const cand = o.cand.map((c) => c.slice());
    for (const unit of units) narrowUnit(o, cand, unit, log);
    return cand;
  }

  // The units needed to settle cell k, in order.
  function neededUnits(o, log, k) {
    let units = log.map((e) => e.unit).filter((u, i, all) => u && u !== all[i - 1]);
    for (let i = units.length - 1; i >= 0; i--) {
      const fewer = units.filter((_, x) => x !== i);
      if (o.want(k, replay(o, fewer)[k])) units = fewer;
    }
    return units;
  }

  // A cell with two values left, and one of them breaks a unit at once.
  function unitTryHint(o) {
    // The long text also names what the cells of that unit can hold.
    const details = (k, v, other, unit) => {
      const cells = unit.cells.filter((x) => x !== k).slice(0, MAX_DETAILS - 4)
        .map((x) => `${o.name(x)} can only be ${joinList(o.cand[x].map(o.say), 'or')}.`);
      return [`Look at ${unit.name}.`, ...cells, `Suppose ${o.name(k)} is ${o.say(v)}.`, `Now ${unit.name} can not be filled by the rules.`, `So ${o.name(k)} is ${o.say(other)}.`].join('\n');
    };
    for (const [k, list] of o.cand.entries()) {
      if (list.length !== 2) continue;
      for (const [v, other] of [list, [list[1], list[0]]]) {
        const unit = o.want(k, [other]) && breaksUnit(o, k, v);
        const bad = unit && `Now ${unit.name} can not be filled by the rules.`;
        if (bad) return { k, v: other, reason: `Suppose ${o.name(k)} is ${o.say(v)}.\n${bad} So ${o.name(k)} is ${o.say(other)}.`, get details() { return details(k, v, other, unit); } };
      }
    }
    return null;
  }

  // The unit of cell k that breaks if k has value v, or null.
  function breaksUnit(o, k, v) {
    for (const unit of o.units) {
      if (!unit.cells.includes(k)) continue;
      const cand = o.cand.map((c) => c.slice());
      cand[k] = [v];
      if (narrowUnit(o, cand, unit, []).bad) return unit;
    }
    return null;
  }

  // The long way: unit steps and tries that follow a value until a rule
  // breaks. Mostly too hard for a person; used when nothing else is left.
  function deepUnitHint(o) {
    const until = Date.now() + (o.ms || 2000);
    const cand = o.cand.map((c) => c.slice());
    const found = () => cand.findIndex((c, k) => o.want(k, c));
    const log = [];
    if (settleUnits(o, cand, log, () => found() >= 0)) return null;
    for (let round = 0; round < 10 && found() < 0; round++) {
      if (!tryUnitCell(o, cand, log, until) || settleUnits(o, cand, log, () => found() >= 0)) return null;
    }
    const k = found();
    if (k < 0) return null;
    return { k, v: cand[k][0], reason: unitReason(o, log, k, cand[k][0]) };
  }

  // "a, b or c" with o.say for each value.
  const sayOr = (o, vs) => {
    const t = vs.map(o.say);
    return t.length > 1 ? `${t.slice(0, -1).join(', ')} or ${t.at(-1)}` : t[0];
  };

  // Every way to fill the cells of a unit by the rules: per cell, the
  // values some way uses (seen), whether any way works, and whether the
  // search ran over its limit (capped).
  function unitWays(o, cand, unit) {
    const { cells } = unit;
    if (unit.ways) return { capped: false, ...unit.ways(cand) };
    if (unit.distinct) return distinctWays(cand, cells);
    const at = new Map(cells.map((k, i) => [k, i]));
    const val = new Array(cells.length).fill(0);
    const get = (k) => {
      if (at.has(k)) return val[at.get(k)];
      return cand[k].length === 1 ? cand[k][0] : 0;
    };
    const seen = cells.map(() => new Set());
    const max = o.maxWays || 20000;
    let nodes = 0, any = false;
    const rec = (i) => {
      if (++nodes > max) return;
      if (i === cells.length) {
        if (!unit.ok(get, true)) return;
        any = true;
        val.forEach((v, j) => seen[j].add(v));
        return;
      }
      for (const v of cand[cells[i]]) {
        val[i] = v;
        if (unit.ok(get, false)) rec(i + 1);
      }
      val[i] = 0;
    };
    rec(0);
    return { seen, any, capped: nodes > max };
  }

  // unitWays for a unit whose only rule is "all values differ": cell i
  // can hold v if the other cells can still take different values
  // (a matching of cells to values).
  const distinctMemo = new WeakMap();
  function distinctWays(cand, cells) {
    // Same candidates as last time: same answer.
    const key = cells.map((k) => cand[k].join(',')).join('|');
    const memo = distinctMemo.get(cells);
    if (memo?.key === key) return memo.res;
    const match = (skip, used) => {
      const owner = new Map(used);
      const tryCell = (i, seen) => {
        for (const v of cand[cells[i]]) {
          if (seen.has(v)) continue;
          seen.add(v);
          if (!owner.has(v) || tryCell(owner.get(v), seen)) { owner.set(v, i); return true; }
        }
        return false;
      };
      return cells.every((_, i) => i === skip || tryCell(i, new Set(used.keys())));
    };
    const seen = cells.map((k, i) => new Set(cand[k].filter((v) => cand[k].length === 1 || match(i, new Map([[v, i]])))));
    const res = { seen, any: seen.every((x) => x.size) && match(-1, new Map()), capped: false };
    distinctMemo.set(cells, { key, res });
    return res;
  }

  // unitWays, kept for one hint: the search for the shortest hint asks for
  // the same unit with the same candidates many times.
  function waysOnce(o, cand, unit) {
    if (!o.kept) return unitWays(o, cand, unit);
    if (!o.kept.has(unit)) o.kept.set(unit, new Map());
    const known = o.kept.get(unit), key = cand.join('|');
    if (!known.has(key)) known.set(key, unitWays(o, cand, unit));
    return known.get(key);
  }

  // Narrows the candidates of one unit: values no way uses go. Returns
  // { changed } or { bad } when no way works.
  function narrowUnit(o, cand, unit, log) {
    const w = waysOnce(o, cand, unit);
    if (w.capped) return { changed: false };
    if (!w.any) return { bad: `Now ${unit.name} can not be filled by the rules.` };
    let changed = false;
    const Unit = unit.name.charAt(0).toUpperCase() + unit.name.slice(1);
    unit.cells.forEach((k, j) => {
      const out = cand[k].filter((v) => !w.seen[j].has(v));
      if (!out.length) return;
      cand[k] = cand[k].filter((v) => w.seen[j].has(v));
      changed = true;
      const left = cand[k].length === 1 ? `So ${o.name(k)} is ${o.say(cand[k][0])}` : `${o.name(k)} is ${sayOr(o, cand[k])}`;
      log.push({ k, unit, text: `${Unit} can not follow the rules with ${sayOr(o, out)} at ${o.name(k)}. ${left}.` });
    });
    return { changed };
  }

  // Narrows all units until stuck or stop() is true. Returns a reason
  // when the board breaks, else ''.
  function settleUnits(o, cand, log, stop) {
    for (let again = true; again;) {
      again = false;
      for (const unit of o.units) {
        const r = narrowUnit(o, cand, unit, log);
        if (r.bad) return r.bad;
        if (r.changed) { again = true; if (stop()) return ''; }
      }
    }
    return '';
  }

  // Suppose a value in a cell with 2 or 3 left: if the units then break,
  // the value goes (logged). With o.shortTries it looks a little longer
  // for the try with the shortest chain, so a person can follow it.
  // False when no try fails or time is up.
  function tryUnitCell(o, cand, log, until) {
    const best = findTry(o, cand, until);
    if (!best) return false;
    const { k, v, bad } = best;
    const shown = best.lines.map((e) => e.text);
    if (shown.length > 6) shown.splice(0, shown.length - 6, `(${shown.length - 6} steps before)`);
    cand[k] = cand[k].filter((x) => x !== v);
    log.push({ k, text: [`Suppose ${o.name(k)} is ${o.say(v)}. Then:`, ...shown, bad, `So ${o.name(k)} is not ${o.say(v)}.`].join('\n') });
    return true;
  }

  // The try to show: the first that fails, or with o.shortTries the one
  // with the shortest chain. After the first failing try, at most 10
  // more (a count, not a time, so every computer gives the same hint).
  function findTry(o, cand, until) {
    const order = [2, 3].flatMap((n) => [...cand.keys()].filter((k) => cand[k].length === n));
    const st = { best: null, more: 10 };
    for (const k of order) {
      tryValues(o, cand, k, until, st);
      if (st.best && (!o.shortTries || st.best.lines.length <= 3 || st.more < 0)) break;
    }
    return st.best;
  }

  // Tries each value of cell k; keeps the best failing try in st.best.
  function tryValues(o, cand, k, until, st) {
    for (const v of cand[k]) {
      if (Date.now() > until || (st.best && --st.more < 0)) return;
      const copy = cand.map((c) => c.slice());
      copy[k] = [v];
      const lines = [];
      const bad = settleUnits(o, copy, lines, () => false);
      if (bad && (!st.best || lines.length < st.best.lines.length)) st.best = { k, v, lines, bad };
      if (st.best && !o.shortTries) return;
    }
  }

  // The hint text for cell k (value v): every step that it rests on.
  function unitReason(o, log, k, v) {
    // Lines this step rests on: back from the end, the lines about cells
    // of the units that the kept lines used.
    const want = new Set([k]);
    const keep = [];
    for (let t = log.length - 1; t >= 0; t--) {
      const e = log[t];
      if (!want.has(e.k)) continue;
      keep.unshift(e.text);
      if (e.unit) for (const j of e.unit.cells) want.add(j);
    }
    // Nothing is left out: many lines make a hard hint (see tooHard).
    const last = keep.at(-1), shown = keep;
    const end = `So ${o.name(k)} is ${o.say(v)}.`;
    if (!last?.endsWith(end)) shown.push(end);
    return shown.filter(Boolean).join('\n');
  }

  return { start, prepare, level, makeUntil, staysEasy, adapt, changeRules, extrasOf: (p) => extras.get(p), giveBack, addClues, addItems, goBack, FILLED, plural, unitHint, unitWays, tooHard, listWays, waysLines, placeDetails, tryOthers, joinList, svgLabels, SVG_LABEL, resultClass, shuffle, gridBoard, colName, cellName, fitCell, digitInput, pickInput, oneTo, regionBorders, growRegions, splitRegion, moveCell, climb, sides, around, settleOptions, addGivens, dropGivens, TINTS, arrowIcon, figure, shapeFigures, graphConnected, islandDegreeStep, solveIslandGraph, growIslandNetwork, buildIslandPairs, checkCrossingPairs, shapeKey, findIslandHint, runIslandStep, settleIslandGraph, graphRegionBorders, drawRegionWalls, encodeRegions, decodeRegions };
})();
