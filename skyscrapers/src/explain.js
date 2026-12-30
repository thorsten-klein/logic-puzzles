// The "Detailed explanation" of a Skyscrapers hint. Exposes `Explain`.
//
// One step per number that drops out: suppose it is there, look where the
// tallest building can go, and count what you see in each case.

const Explain = (() => {
  // Longer texts get one short step per cell and clue.
  const MAX_LINES = 44;
  const join = Latin.joinNames;
  const values = Latin.values;
  const uniq = (list) => [...new Set(list)].sort((a, b) => a - b);
  const isAre = (list) => (list.length > 1 ? 'are' : 'is');

  // p: the board. cand: what each cell can hold by row and column alone.
  // spots: the [cell, value] pairs to rule out. at: the cell of the hint.
  // views: { clue, side, line, want, cells, narrow } of each clue to use.
  function text(p, cand, spots, at, views) {
    const [view] = views;
    // Clue 1: the first building hides all the others.
    if (!p.sum && views.length === 1 && view.want === 1 && view.cells[0] === at && spots.every(([k]) => k === at)) {
      return [`The clue for ${view.line} (${view.side} 1) says that you see only 1 building.`,
        `${PuzzleShell.cellName(at, p.n)} is the first building from the ${view.side}. It must hide all the others.`,
        `Only the ${p.n} can do that.`].join('\n');
    }
    const steps = stepsOf(cand, spots, views);
    const ctx = { p, n: p.n, name: (k) => PuzzleShell.cellName(k, p.n), start: cand, steps };
    const long = write(ctx, spots, at, body);
    return long.split('\n').length <= MAX_LINES ? long : write(ctx, spots, at, shortBody);
  }

  function write(ctx, spots, at, bodyOf) {
    const { name } = ctx, steps = bodyOf === shortBody ? merged(ctx) : ctx.steps;
    const out = steps.map((st, i) => {
      const { k, vs = [st.v], view } = st;
      const head = `${steps.length > 1 ? `Step ${i + 1}: ` : ''}${name(k)} is not ${join(vs, 'or')} (${view.line}, ${view.side} ${view.want})`;
      const lines = bodyOf(ctx, st, i);
      // The last step of a cell that a later step needs: what is left there.
      const last = !steps.slice(i + 1).some((x) => x.k === k);
      if (last && k !== at && !spots.some(([a]) => a === k)) lines.push(leftText(ctx, k));
      return [head, ...lines.map((x) => `- ${x}`), ''].join('\n');
    });
    // Why the cell of the hint can not hold the other numbers.
    const also = spots[0][0] === at ? alsoNot(ctx, at) : '';
    return [...out, ...(also ? [also] : [])].join('\n');
  }

  // Steps with the same cell, clue and short text as one.
  function merged(ctx) {
    const out = new Map();
    for (const st of ctx.steps) {
      const key = [st.k, st.view.clue, ...shortBody(ctx, st)].join();
      if (out.has(key)) out.get(key).vs.push(st.v);
      else out.set(key, { ...st, vs: [st.v] });
    }
    return [...out.values()];
  }

  // The numbers that drop out, in order: { k, v, view, left }. `left` is
  // what the cells can hold before the clue is used. Only what is needed.
  function stepsOf(cand, spots, views) {
    const skip = new Set();
    // Only numbers to rule out, or cells that a later clue looks at.
    const matters = (i, k, v) => spots.some(([a, b]) => a === k && b === v) || views.slice(i + 1).some((x) => x.cells.includes(k));
    const run = () => {
      const steps = [];
      let left = Int32Array.from(cand);
      for (const [i, view] of views.entries()) {
        const next = Int32Array.from(left), after = Int32Array.from(left);
        view.narrow(next);
        for (const k of view.cells) {
          for (const v of values(left[k] & ~next[k])) {
            if (!matters(i, k, v) || skip.has(`${i} ${k} ${v}`)) continue;
            after[k] &= ~(1 << v);
            steps.push({ k, v, view, left, id: `${i} ${k} ${v}` });
          }
        }
        left = after;
      }
      return { steps, done: spots.every(([k, v]) => !(left[k] & (1 << v))) };
    };
    // Leave out what is not needed: whole cells first, then single numbers.
    const drop = (ids) => {
      for (const id of ids) skip.add(id);
      const works = run().done;
      if (!works) for (const id of ids) skip.delete(id);
      return works;
    };
    const isSpot = (x) => spots.some(([a, b]) => a === x.k && b === x.v);
    const cells = new Map();
    for (const x of run().steps.filter((y) => views.length > 1 && !isSpot(y))) {
      const key = `${x.view.clue} ${x.k}`;
      cells.set(key, [...(cells.get(key) || []), x.id]);
    }
    for (const ids of cells.values()) {
      if (!drop(ids) && ids.length > 1) for (const id of ids) drop([id]);
    }
    return run().steps;
  }

  // "C3 is also not 3, because C5 is 3.", or ''.
  function alsoNot({ n, name, start }, k) {
    const cells = [...start.keys()].filter((j) => j !== k && (j % n === k % n || Math.floor(j / n) === Math.floor(k / n)));
    const seen = new Map();
    for (const j of cells) {
      const [v, more] = values(start[j]);
      if (!more && !seen.has(v)) seen.set(v, j);
    }
    const nums = uniq(seen.keys());
    return nums.length ? `${name(k)} is also not ${join(nums, 'or')}, because ${join(nums.map((v) => `${name(seen.get(v))} is ${v}`))}.` : '';
  }

  function leftText(ctx, k) {
    const gone = ctx.steps.filter((x) => x.k === k).map((x) => x.v);
    const left = values(ctx.start[k]).filter((v) => !gone.includes(v));
    return `${alsoNot(ctx, k)} So ${ctx.name(k)} is ${join(left, 'or')}.`.trim();
  }

  // All ways to fill the line with v in cell k, in viewing order.
  function fillings({ view, left, k, v }) {
    let ways = [[]];
    for (const c of view.cells) {
      const vals = c === k ? [v] : values(left[c]);
      ways = ways.flatMap((w) => vals.filter((x) => !w.includes(x)).map((x) => [...w, x]));
    }
    return ways;
  }

  const endText = ({ name }, { k, v, view }) => `The clue says ${view.want}. So ${name(k)} can not be ${v}.`;
  const noWay = (view) => `Then ${view.line} can not hold every height once.`;

  function shortBody(ctx, st) {
    const ways = fillings(st);
    if (!ways.length) return [noWay(st.view)];
    return [`From the ${st.view.side} you then see ${amount(ctx.p, st.view, ways)}, but the clue says ${st.view.want}.`];
  }

  function body(ctx, st, i) {
    const { n, name } = ctx, { view, left, k, v } = st, { cells, side } = view;
    const ways = fillings(st);
    const out = [`Suppose ${name(k)} is ${v}.`];
    if (!ways.length) return [...out, noWay(view)];
    const open = cells.filter((c) => c !== k && values(left[c]).length > 1);
    if (ways.length === 1 && open.length < 3) {
      // The line as it is on the board, not as it is seen.
      const board = side === 'bottom' || side === 'right' ? [...ways[0]].reverse() : ways[0];
      out.push(`Then ${view.line} is ${board.join(' ')}.`, `From the ${side} you see ${seenText(ctx, view, ways)}`);
      return [...out, endText(ctx, st)];
    }
    const tops = [...cells.keys()].filter((j) => ways.some((w) => w[j] === n)).sort((a, b) => cells[a] - cells[b]);
    if (v !== n) out.push(topText(ctx, st, tops, i));
    for (const top of tops) {
      const list = ways.filter((w) => w[top] === n);
      const facts = factsText(ctx, st, top, list);
      const see = seenText(ctx, view, list);
      if (tops.length > 1) out.push(`${n} at ${name(cells[top])}: ${facts ? `${facts} ` : ''}You see ${see}`);
      else out.push(...(facts ? [facts] : []), `From the ${side} you see ${see}`);
    }
    return [...out, endText(ctx, st)];
  }

  // Where the tallest building of the line can be, and why not elsewhere.
  function topText({ n, name, start, steps }, { view, left, k }, tops, i) {
    const { cells, line } = view;
    const fixed = cells.find((c) => values(left[c]).length === 1 && left[c] === 1 << n);
    if (fixed !== undefined) return `The ${n} of ${line} is already at ${name(fixed)}.`;
    const across = [], other = [], full = [];
    for (const [j, c] of cells.entries()) {
      if (c === k || tops.includes(j) || values(start[c]).length === 1) continue;
      const step = steps.findIndex((x, s) => s < i && x.k === c && x.v === n);
      if (!(start[c] & (1 << n))) across.push(c);
      else if (step >= 0 && !(left[c] & (1 << n))) other.push(`${name(c)} is not ${n} (step ${step + 1}).`);
      else full.push(c);
    }
    if (full.length) other.push(`With ${n} at ${join(uniq(full).map(name), 'or')}, ${line} can not hold every height once.`);
    const row = line.startsWith('row');
    const names = uniq(across).map((c) => (row ? PuzzleShell.colName(c % n) : Math.floor(c / n) + 1));
    const why = names.length ? [`${row ? 'Column' : 'Row'}${names.length > 1 ? 's' : ''} ${join(names)} already ${names.length > 1 ? 'have' : 'has'} a ${n}.`] : [];
    const where = `${n} of ${line} ${tops.length > 1 ? 'is' : 'must be'} at ${join(tops.map((j) => name(cells[j])), 'or')}.`;
    const all = [...why, ...other];
    return [...all, `${all.length ? 'So the' : 'The'} ${where}`].join(' ');
  }

  const isSeen = (w, j) => w.slice(0, j).every((x) => x < w[j]);

  // What the cells before the tallest building (at place `top`) can hold,
  // and which of them hide others.
  function factsText({ n, name }, { view, left, k, v }, top, ways) {
    const { cells } = view;
    const front = Array.from({ length: top }, (_, j) => j);
    const at = (list) => join(list.map((j) => name(cells[j])));
    const groups = new Map();
    for (const j of [...front].sort((a, b) => cells[a] - cells[b])) {
      if (cells[j] === k || values(left[cells[j]]).length === 1) continue;
      const vals = uniq(ways.map((w) => w[j])), key = vals.join();
      groups.set(key, { vals, list: [...(groups.get(key)?.list || []), j] });
    }
    const facts = [...groups.values()].sort((a, b) => a.vals.length - b.vals.length).map(({ vals, list }) => {
      if (vals.length > 1) return `${at(list)} ${isAre(list)} then ${join(vals, vals.length === list.length ? 'and' : 'or')}.`;
      const used = values(left[cells[list[0]]]).filter((x) => x !== vals[0]);
      const why = used.includes(v) && used.every((x) => x === v || x === n) ? `, as the ${v} is used` : '';
      return `${at(list)} must be ${vals[0]}${why}.`;
    });
    const hidden = new Map();
    for (const j of front) {
      const by = front.slice(0, j).find((a) => ways.every((w) => w[a] > w[j]));
      if (by !== undefined) hidden.set(by, [...(hidden.get(by) || []), j]);
    }
    const hides = [...hidden].map(([a, list]) => `${at([a])} hides ${at(list)}`);
    return [...facts, ...(hides.length ? [`${join(hides)}.`] : [])].join(' ');
  }

  // "only A3 and the 5. That is 2 buildings."
  function seenText({ p, n, name }, view, ways) {
    const places = [...view.cells.keys()];
    const always = places.filter((j) => ways.every((w) => isSeen(w, j)));
    const never = places.filter((j) => !ways.some((w) => isSeen(w, j)));
    const nums = ways.map((w) => Rules.visible(w, p.sum));
    const names = join(always.map((j) => (ways.every((w) => w[j] === n) ? `the ${n}` : name(view.cells[j]))));
    const how = amount(p, view, ways);
    if (always.length + never.length === places.length) {
      return `${Math.max(...nums) < view.want ? 'only ' : ''}${names}. That is ${how}.`;
    }
    const enough = !p.sum && Math.min(...nums) > view.want && always.length === Math.min(...nums);
    return enough ? `${names}. That is ${how}.` : `${how}.`;
  }

  // How many buildings you see over all the ways, or their sum.
  function amount(p, { want }, ways) {
    const nums = ways.map((w) => Rules.visible(w, p.sum));
    const low = Math.min(...nums), high = Math.max(...nums);
    const unit = (x) => (p.sum ? `a sum of ${x}` : PuzzleShell.plural(x, 'building'));
    if (low === high) return unit(low);
    if (high < want) return `at most ${unit(high)}`;
    if (low > want) return `at least ${unit(low)}`;
    return `${join(uniq(nums), 'or')}${p.sum ? ' as the sum' : ' buildings'}`;
  }

  return { text };
})();
