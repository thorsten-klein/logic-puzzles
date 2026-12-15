// Str8ts, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('str8ts', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3RyOHRzIiwiZCI6eyJuIjo1LCJiIjoiMTAwMDAwMTAxMDAwMDEwMDAwMDEwMTAwMCIsInYiOiIwNTAwMzEwMDAwMDAwMDUwMjAwMDAwMTAwIn19',
  steps: [
    // 1
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[2,4]] },
    // 2
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[3,2]] },
    // 3
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[7,2]] },
    // 4
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[9,4]] },
    // 5
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[10,2]] },
    // 6
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[11,1]] },
    // 7
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[12,3]] },
    // 8
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[15,3]] },
    // 9
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[17,5]] },
    // 10
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[18,4]] },
    // 11
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[20,4]] },
    // 12
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[23,3]] },
    // 13
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
