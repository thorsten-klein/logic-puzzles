// Str8ts, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('str8ts', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RyOHRzIiwiZCI6eyJuIjo2LCJiIjoiMTAwMDAxMDEwMDAwMTEwMDAwMDAwMDAxMDAwMDExMDAwMDExIiwidiI6IjAwMzEwMDUwMDMwMDAwMDAwMDAwNjAwMDIwMDAwMDAwMDIwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[1,4]] },
    // 2
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[4,2]] },
    // 3
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[8,2]] },
    // 4
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[10,1]] },
    // 5
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[11,4]] },
    // 6
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[14,5]] },
    // 7
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[15,6]] },
    // 8
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[16,4]] },
    // 9
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[17,3]] },
    // 10
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[18,4]] },
    // 11
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[19,2]] },
    // 12
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[21,5]] },
    // 13
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[22,3]] },
    // 14
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[25,3]] },
    // 15
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[26,1]] },
    // 16
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[27,4]] },
    // 17
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[30,3]] },
    // 18
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[31,1]] },
    // 19
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[32,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
