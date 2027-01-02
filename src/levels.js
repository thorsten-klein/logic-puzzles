// Experience levels: how many extra clues new puzzles get, from 0 (expert)
// to 4 (beginner). The general level is set in the settings popup
// (site.js). Each game can have its own level (setup screen in shell.js).
//
//   Levels.general()              the general level, beginner if none was picked
//   Levels.setGeneral(n)          saves it and tells the page (event experience-level)
//   Levels.extra(level, size)     extra clues for a board of this size
//   Levels.cards(root)            HTML: a button with a picture per level
//   Levels.show(el, n)            marks level n in these buttons
//   Levels.onPick(el, fn)         calls fn(n) on a click

const Levels = (() => {
  const KEY = 'logic-puzzles:level';
  const LIST = [[4, 'Beginner', 'Many extra clues'], [3, 'Casual', 'Some extra clues'], [2, 'Skilled', 'A few extra clues'],
    [1, 'Advanced', 'Hardly any extra clues'], [0, 'Expert', 'No extra clues']];
  // Each level adds a share of the cells, so bigger boards get more.
  const SHARE = [0, 0.04, 0.08, 0.12, 0.2];

  const isLevel = (n) => LIST.some((x) => x[0] === n);
  const nameOf = (n) => LIST.find((x) => x[0] === n)[1];
  const extra = (level, size) => Math.ceil(SHARE[level] * size * size);

  function general() {
    let v = null;
    try { v = localStorage.getItem(KEY); } catch { /* no storage */ }
    return v !== null && isLevel(Number(v)) ? Number(v) : 4;
  }
  function setGeneral(n) {
    try { localStorage.setItem(KEY, String(n)); } catch { /* no storage */ }
    window.dispatchEvent(new Event('experience-level'));
  }

  const cards = (root) => LIST.map(([n, name, text]) => `<button type="button" class="level-btn" data-level="${n}">` +
    `<img src="${root}img/levels/level-${n}.svg" alt="" width="72" height="72"><b>${I18n.t(name)}</b><small>${I18n.t(text)}</small></button>`).join('');
  const buttons = (el) => [...el.querySelectorAll('.level-btn')];
  function show(el, n) {
    for (const b of buttons(el)) b.setAttribute('aria-pressed', String(Number(b.dataset.level) === n));
  }
  function onPick(el, fn) {
    for (const b of buttons(el)) b.addEventListener('click', () => fn(Number(b.dataset.level)));
  }

  return { isLevel, nameOf, extra, general, setGeneral, cards, show, onPick };
})();
