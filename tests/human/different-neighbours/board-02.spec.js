// Different Neighbours, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('different-neighbours', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZGlmZmVyZW50LW5laWdoYm91cnMiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNTAxMDEwMTAxMDEwNTA1MDMwMzAyMDIwNzAzMDMwMzAyMDIwODAzMDMwNDA0MDIwODAwMDAwNDA0MDYwMDAwMDAwMDA2MDYiLCJ2IjoiMjQzMDAzMDQwIn19',
  steps: [
    // 1
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[3,1]] },
    // 2
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[4,4]] },
    // 3
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[6,1]] },
    // 4
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[8,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
