// Different Neighbours, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('different-neighbours', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZGlmZmVyZW50LW5laWdoYm91cnMiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNDA0MDAwMDA1MDUwNDA2MDAwMzA1MDUwNzA2MDAwMzAzMDMwNzA3MDEwMTA4MDIwNzA3MDgwODA4MDIwNzA3MDcwODAyMDIiLCJ2IjoiMTA0MDAzMDQwIn19',
  steps: [
    // 1
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[1,3]] },
    // 2
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[3,2]] },
    // 3
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[4,3]] },
    // 4
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[6,2]] },
    // 5
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
