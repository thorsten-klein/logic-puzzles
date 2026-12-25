// Language of the site: English (the texts in the code) or German
// (de.js, de-rules.js). The choice is saved in this browser and set in
// the settings popup (site.js).
//
//   I18n.t('Hint {n}/{all}', { n: 1, all: 3 })   text in the chosen language
//   I18n.rules(slug, english)                    rules of a game
//   I18n.page(root)                              translates finished HTML
//
// A text without a translation stays English.

const I18n = (() => {
  const KEY = 'logic-puzzles:lang';
  const LANGS = ['en', 'de'];
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const lang = LANGS.includes(saved()) ? saved() : 'en';
  const german = lang === 'de';
  const TEXTS = german ? DE_TEXTS : {};

  function t(text, vars = {}) {
    const found = Object.hasOwn(TEXTS, text) ? TEXTS[text] : text;
    return found.replaceAll(/\{(\w+)\}/g, (all, name) => (Object.hasOwn(vars, name) ? vars[name] : all));
  }

  const rules = (slug, english) => (german && Object.hasOwn(DE_RULES, slug) ? DE_RULES[slug] : english);

  // Text and labels in finished HTML: whole texts only, spaces at the
  // ends stay.
  const ATTRS = ['title', 'aria-label', 'placeholder', 'alt'];
  function page(root) {
    if (!german) return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const node = walk.currentNode, text = node.data.trim();
      if (!text) continue;
      const key = text.replaceAll(/\s+/g, ' ');
      if (Object.hasOwn(TEXTS, key)) node.data = node.data.replace(text, () => TEXTS[key]);
    }
    for (const name of ATTRS) {
      for (const el of root.querySelectorAll(`[${name}]`)) el.setAttribute(name, t(el.getAttribute(name)));
    }
  }

  // Saves the choice and loads the page again in that language. A game
  // goes on where it was: the board is saved.
  function set(next) {
    if (!LANGS.includes(next) || next === lang) return;
    try { localStorage.setItem(KEY, next); } catch { return; }
    location.reload();
  }

  if (german && typeof document !== 'undefined') document.documentElement.lang = lang;

  // locale: for dates (undefined: as the browser is set).
  return { lang, locale: german ? 'de' : undefined, t, rules, page, set };
})();
