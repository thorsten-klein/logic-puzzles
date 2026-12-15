// Str8ts, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('str8ts', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3RyOHRzIiwiZCI6eyJuIjo2LCJiIjoiMDAwMDAwMDAxMDAwMDAwMDAwMDAwMTAwMDEwMDEwMTEwMDAwIiwidiI6IjAwMDAyNDAwMDAwMDAwMDYwMDAwNjAwMDQwMDAwMTAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[0,6]] },
    // 2
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[1,3]] },
    // 3
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[2,1]] },
    // 4
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[3,5]] },
    // 5
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[6,3]] },
    // 6
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[7,2]] },
    // 7
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[9,4]] },
    // 8
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[10,5]] },
    // 9
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[11,6]] },
    // 10
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[12,2]] },
    // 11
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[13,1]] },
    // 12
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[14,5]] },
    // 13
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[16,4]] },
    // 14
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[17,3]] },
    // 15
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[18,5]] },
    // 16
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[19,4]] },
    // 17
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[22,3]] },
    // 18
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[23,2]] },
    // 19
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[26,3]] },
    // 20
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[27,2]] },
    // 21
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[32,4]] },
    // 22
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[33,3]] },
    // 23
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[34,6]] },
    // 24
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[35,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
