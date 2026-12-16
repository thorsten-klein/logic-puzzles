// Norinori, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMDAzMDMwMTAwMDEwMTAxMDAwMDAyMDEwMjAyMDIwMiJ9fQ',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[1,1],[2,1]] },
    // 2
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[5,2],[0,2]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[6,2],[3,2]] },
    // 4
    { hint: "This room needs two shaded cells.",
      set: [[7,1],[11,1]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[15,2],[10,2]] },
    // 6
    { hint: "Suppose A3 is a white cell.\nThen A2 and B3 are shaded cells, since the room at A1 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose A4 is a shaded cell.\nThen A2 and B3 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at A1: This room already has its two shaded cells.\nThat is not possible, so A4 must be a white cell.",
      set: [[12,2]] },
    // 8
    { hint: "This room needs two shaded cells.",
      set: [[13,1],[14,1]] },
    // 9
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[9,2]] },
    // 10
    { hint: "This room needs two shaded cells.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
