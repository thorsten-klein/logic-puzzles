// Extra checks for Kaero, used by tests/games.spec.js (shared tests: lib/suite.js).

// Each letter moves in one straight line (its number, if any, is the
// distance). Tracks share no cell. Every room ends with letters of one
// kind, and all letters of a kind end in one room.

// Cells of the straight track from a to b, or null if not straight.
function trackCells(C, a, b) {
  const ra = Math.floor(a / C), rb = Math.floor(b / C);
  if (ra !== rb && a % C !== b % C) return null;
  const step = Math.sign(rb - ra) * C + Math.sign((b % C) - (a % C)), out = [a];
  for (let k = a; k !== b;) { k += step; out.push(k); }
  return out;
}

function trackProblems(p) {
  const out = [], used = new Map();
  p.pieces.forEach((q, i) => {
    const cells = trackCells(p.C, q.k, p.solution[i]);
    if (!cells) { out.push(`letter ${i} does not move straight`); return; }
    if (q.num >= 0 && cells.length - 1 !== q.num) out.push(`letter ${i} moves the wrong distance`);
    for (const k of cells) {
      if (used.has(k)) out.push(`tracks ${used.get(k)} and ${i} meet at ${k}`);
      used.set(k, i);
    }
  });
  return out;
}

module.exports = {
  answer(p) {
    const out = trackProblems(p), kindIn = new Map(), roomOf = new Map();
    p.pieces.forEach((q, i) => {
      const g = p.room[p.solution[i]];
      if (kindIn.has(g) && kindIn.get(g) !== q.label) out.push(`room ${g} has two kinds`);
      if (roomOf.has(q.label) && roomOf.get(q.label) !== g) out.push(`kind ${q.label} in two rooms`);
      kindIn.set(g, q.label);
      roomOf.set(q.label, g);
    });
    if (kindIn.size !== p.rooms) out.push('a room has no letters');
    return out;
  },
};
