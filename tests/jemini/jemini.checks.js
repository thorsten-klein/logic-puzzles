// Extra checks for Jemini, used by tests/games.spec.js (shared tests: lib/suite.js).

// Each region of the answer holds one letter, no given wall lies inside
// a region, and regions of the same shape have the same letter in the
// same place.

function regionsOf(id) {
  const regions = new Map();
  id.forEach((r, k) => {
    if (!regions.has(r)) regions.set(r, []);
    regions.get(r).push(k);
  });
  return regions;
}

// Shape text and letter text of a region, from the top left of its box.
function shape(p, cells) {
  const { C, clues } = p;
  const top = Math.min(...cells.map((k) => Math.floor(k / C))), left = Math.min(...cells.map((k) => k % C));
  const at = (k) => `${Math.floor(k / C) - top}/${(k % C) - left}`;
  const letter = cells.find((k) => clues[k]);
  return { key: cells.map(at).sort((a, b) => a.localeCompare(b)).join(' '), mark: `${at(letter)}=${clues[letter]}` };
}

// Given walls with both sides in one region.
function brokenWalls(p) {
  const { R, C, given, solution: id } = p, h = R * (C - 1);
  return given.filter((e) => {
    const a = e < h ? Math.floor(e / (C - 1)) * C + (e % (C - 1)) : e - h;
    return id[a] === id[e < h ? a + 1 : a + C];
  });
}

module.exports = {
  answer(p) {
    const out = [], marks = new Map();
    for (const [r, cells] of regionsOf(p.solution)) {
      const n = cells.filter((k) => p.clues[k]).length;
      if (n !== 1) { out.push(`region ${r} has ${n} letters`); continue; }
      const { key, mark } = shape(p, cells);
      if (marks.has(key) && marks.get(key) !== mark) out.push(`shape ${key} has two letter places`);
      marks.set(key, mark);
    }
    for (const e of brokenWalls(p)) out.push(`given wall ${e} is inside a region`);
    return out;
  },
};
