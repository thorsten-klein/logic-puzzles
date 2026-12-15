// Str8ts, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('str8ts', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3RyOHRzIiwiZCI6eyJuIjo0LCJiIjoiMTAwMTEwMDAwMTAxMDAwMCIsInYiOiIwMDAwMDAwMTIwMzAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[1,2]] },
    // 2
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[2,1]] },
    // 3
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[5,3]] },
    // 4
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[6,2]] },
    // 5
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[12,3]] },
    // 6
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[13,1]] },
    // 7
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[14,4]] },
    // 8
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
