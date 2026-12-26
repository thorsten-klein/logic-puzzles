// Norinori, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMjAyMDIwMjAxMDIwMDAwMDEwMDAwMDAwMTAxMDMwMyJ9fQ',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[14,1],[15,1]] },
    // 2
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[10,2],[13,2]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[11,2]] },
    // 4
    { hint: "Suppose A3 is a white cell.\nThen A2 and A4 are shaded cells, since the room at A2 needs two shaded cells.\nNow A4 can not get a partner. So A3 is a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose B3 is a shaded cell.\nThen A2 and A4 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at A2: This room needs two shaded cells. So B3 is a white cell.",
      set: [[9,2]] },
    // 6
    { hint: "This room needs two shaded cells.",
      set: [[6,1],[7,1]] },
    // 7
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[2,2],[5,2]] },
    // 8
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[3,2]] },
    // 9
    { hint: "This room needs two shaded cells.",
      set: [[0,1],[1,1]] },
    // 10
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[4,2]] },
    // 11
    { hint: "This room needs two shaded cells.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
