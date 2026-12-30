// Hitori hints. Looks at the player's marks and lists simple forced
// moves, each with a short reason. Wrong marks come first.
// Exposes the global `Hint`.

const Hint = (() => {
  const { UNKNOWN, BLACK, WHITE, neighbours, peers, openConnected } = Rules;

  function cellName(k, n) {
    return `row ${Math.floor(k / n) + 1}, column ${(k % n) + 1}`;
  }

  // --- The long texts ---
  const at = (p, k) => PuzzleShell.cellName(k, p.n);
  const line = (n, a, b) => (Math.floor(a / n) === Math.floor(b / n) ? 'row' : 'column');
  const names = (p, cells) => PuzzleShell.joinList(cells.map((k) => at(p, k)));

  function twinText(p, k) {
    const { n, nums } = p, twins = peers(k, n).filter((j) => nums[j] === nums[k]);
    if (!twins.length) return `${at(p, k)} holds the only ${nums[k]} in its row and in its column. A cell is shaded only if its number repeats.`;
    return `The other ${nums[k]}s in the row and the column of ${at(p, k)} are already shaded: ${names(p, twins)}. So no white ${nums[k]} is left there.`;
  }

  // The white or open cells that can not be reached from the others if
  // the shaded cells of t stay. Empty if all are joined.
  function cutOff(t, n) {
    const seen = new Set(), parts = [];
    for (let k = 0; k < n * n; k++) {
      if (t[k] === BLACK || seen.has(k)) continue;
      const part = [k];
      seen.add(k);
      for (const x of part) for (const j of neighbours(x, n)) if (t[j] !== BLACK && !seen.has(j)) { seen.add(j); part.push(j); }
      parts.push(part);
    }
    if (parts.length < 2) return [];
    parts.sort((a, b) => a.length - b.length);
    return parts[0];
  }

  function cutLine(p, part) {
    const one = part.length === 1;
    const who = part.length > 8 ? `${names(p, part.slice(0, 8))} and more cells` : names(p, part);
    return `${who} ${one ? 'is' : 'are'} cut off from the other white cells.`;
  }

  function cutText(p, state, k) {
    const t = Uint8Array.from(state);
    t[k] = BLACK;
    return `Suppose ${at(p, k)} is shaded.\nThen ${cutLine(p, cutOff(t, p.n))} All white cells must form one area.`;
  }

  // What is broken on board t, or ''.
  function brokenText(p, t) {
    const { n, nums } = p;
    for (let k = 0; k < n * n; k++) {
      if (t[k] === UNKNOWN) continue;
      const two = t[k] === BLACK
        ? neighbours(k, n).find((j) => t[j] === BLACK)
        : peers(k, n).find((j) => t[j] === WHITE && nums[j] === nums[k]);
      if (two === undefined) continue;
      return t[k] === BLACK ? `Now ${names(p, [k, two])} are both shaded and touch.`
        : `Now ${names(p, [k, two])} are both white and hold ${nums[k]}, in the same ${line(n, k, two)}.`;
    }
    const part = cutOff(t, n);
    return part.length ? `Now ${cutLine(p, part)}` : '';
  }

  // Suppose cell k is v: t is the board after the steps that follow.
  function tryText(p, state, t, k, v) {
    const say = { [BLACK]: 'shaded', [WHITE]: 'white' };
    const then = [...t.keys()].filter((j) => j !== k && t[j] !== state[j]);
    const list = [BLACK, WHITE].map((x) => [then.filter((j) => t[j] === x), say[x]]).filter(([c]) => c.length)
      .map(([c, word]) => `${names(p, c)} ${c.length > 1 ? 'are' : 'is'} ${word}`);
    return [
      `Suppose ${at(p, k)} is ${say[v]}.`,
      ...(list.length ? [`Then the rules settle more cells: ${list.join('; ')}.`] : []),
      brokenText(p, t) || 'Then the next cell can be neither white nor shaded.',
    ].join('\n');
  }

  // 1. Mistakes.
  function mistakes(p, state, out, seen) {
    const { n, solution } = p;
    for (let k = 0; k < n * n; k++) {
      const s = state[k];
      if (s === UNKNOWN || (s === BLACK) === (solution[k] === BLACK)) continue;
      out.push({ k, v: solution[k] === BLACK ? BLACK : WHITE, wrong: true,
        reason: `The cell at ${cellName(k, n)} is marked wrong.` });
      seen.add(k);
    }
  }

  // 2. Next to a shaded cell. 3. Twin of a white cell.
  function fromMarks(p, state, add) {
    const { n, nums } = p;
    for (let k = 0; k < n * n; k++) {
      if (state[k] !== BLACK) continue;
      for (const j of neighbours(k, n)) {
        add(j, WHITE, 'Shaded cells may not touch. This cell is next to a shaded cell, so it is white.',
          () => `${at(p, k)} is shaded, and ${at(p, j)} touches it by a side. Two shaded cells may not touch.`);
      }
    }
    for (let k = 0; k < n * n; k++) {
      if (state[k] !== WHITE) continue;
      for (const j of peers(k, n)) {
        if (nums[j] === nums[k]) add(j, BLACK, `A white ${nums[k]} is already in this line. This ${nums[k]} must be shaded.`,
          () => `${at(p, k)} and ${at(p, j)} are in the same ${line(n, k, j)} and both hold ${nums[k]}. ${at(p, k)} is white, and a number may be white only once in a line.`);
      }
    }
  }

  // 5. Pair: a a in a line shades every other a in that line.
  function pairShades(p, add, k, dr, dc) {
    const { n, nums } = p;
    const r = Math.floor(k / n), c = k % n;
    const r1 = r + dr, c1 = c + dc;
    if (r1 >= n || c1 >= n || nums[k] !== nums[r1 * n + c1]) return;
    for (let i = 0; i < n; i++) {
      const j = dr ? i * n + c : r * n + i;
      if (j !== k && j !== r1 * n + c1 && nums[j] === nums[k]) {
        add(j, BLACK, `Two ${nums[k]}s sit side by side here. One of them stays white, so this other ${nums[k]} must be shaded.`,
          () => `${at(p, k)} and ${at(p, r1 * n + c1)} both hold ${nums[k]} and touch, so they can not both be shaded. One of them is white. ${at(p, j)} is in the same ${line(n, k, j)} and holds ${nums[k]} too. A number may be white only once in a line.`);
      }
    }
  }

  // 4. Sandwich: a X a in a line makes X white.
  function patterns(p, add) {
    const { n, nums } = p;
    for (let k = 0; k < n * n; k++) {
      const r = Math.floor(k / n), c = k % n;
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (r2 < n && c2 < n && nums[k] === nums[r2 * n + c2]) {
          add((r + dr) * n + c + dc, WHITE,
            `This cell sits between two ${nums[k]}s. One of them is shaded, so this cell can not be shaded too.`,
            () => `${at(p, k)} and ${at(p, r2 * n + c2)} both hold ${nums[k]} and are in the same ${line(n, k, r2 * n + c2)}, so at least one of them is shaded. ${at(p, (r + dr) * n + c + dc)} touches both, and two shaded cells may not touch.`);
        }
        pairShades(p, add, k, dr, dc);
      }
    }
  }

  // 6. Unique number. 7. Shading this cell would cut the white area.
  function staysWhite(p, state, add) {
    const { n, nums } = p;
    for (let k = 0; k < n * n; k++) {
      if (!peers(k, n).some((j) => state[j] !== BLACK && nums[j] === nums[k])) {
        add(k, WHITE, `This ${nums[k]} has no twin left in its row or column, so it stays white.`, () => twinText(p, k));
      }
    }
    for (let k = 0; k < n * n; k++) {
      if (state[k] === UNKNOWN && !openConnected(state, n, k)) {
        add(k, WHITE, 'Shading this cell would cut the white cells in two. So it stays white.', () => cutText(p, state, k));
      }
    }
  }

  // 8. Look-ahead: if one choice runs into a contradiction, the other is
  // forced. True if a step was found.
  function lookAhead(p, state, add) {
    const { n, nums } = p;
    const total = n * n;
    const nb = [], pr = [];
    for (let k = 0; k < total; k++) { nb.push(neighbours(k, n)); pr.push(peers(k, n)); }
    for (let k = 0; k < total; k++) {
      if (state[k] !== UNKNOWN) continue;
      for (const v of [BLACK, WHITE]) {
        const t = Uint8Array.from(state);
        t[k] = v;
        if (Solver.propagate(nums, n, t, nb, pr)) continue;
        add(k, v === BLACK ? WHITE : BLACK, v === BLACK
          ? 'Shading this cell leads to a dead end a few steps later. So it stays white.'
          : 'Leaving this cell white leads to a dead end a few steps later. So it is shaded.', () => tryText(p, state, t, k, v));
        return true;
      }
    }
    return false;
  }

  function findAll(p, state) {
    const { n, solution } = p;
    const out = [];
    const seen = new Set();
    const add = (k, v, reason, why) => {
      if (seen.has(k) || state[k] !== UNKNOWN) return;
      seen.add(k);
      out.push({ k, v, reason, get details() { return why && `${why()}\nSo ${at(p, k)} is ${v === BLACK ? 'shaded' : 'white'}.`; } });
    };
    mistakes(p, state, out, seen);
    if (out.length) return out;
    fromMarks(p, state, add);
    patterns(p, add);
    staysWhite(p, state, add);
    if (out.length || lookAhead(p, state, add)) return out;
    // 9. Last resort: show one shaded cell of the answer.
    const k = solution.findIndex((v, i) => i < n * n && state[i] === UNKNOWN && v === BLACK);
    if (k >= 0) add(k, BLACK, 'No simple step is left. This cell is shaded.');
    return out;
  }

  return { findAll };
})();
