// Str8ts, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('str8ts', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3RyOHRzIiwiZCI6eyJuIjo3LCJiIjoiMDAwMDAwMDAwMDExMDAwMDAwMDExMDAwMDAwMTExMDAwMDEwMTAwMTExMDAxMDAwMCIsInYiOiIxMDAwMDAzMDAxMDAwMDA0MDUwMDAwMDAwMTAwMDAwMzAwMDcwMDAwMDAwMDAwMDAxIn19',
  steps: [
    // 1
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[1,5]] },
    // 2
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[2,2]] },
    // 3
    { hint: "Only 7 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[3,7]] },
    // 4
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[4,6]] },
    // 5
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[5,4]] },
    // 6
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[7,3]] },
    // 7
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[8,2]] },
    // 8
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[12,5]] },
    // 9
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[13,4]] },
    // 10
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[14,2]] },
    // 11
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[16,6]] },
    // 12
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[18,3]] },
    // 13
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[21,4]] },
    // 14
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[22,3]] },
    // 15
    { hint: "Only 5 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[23,5]] },
    // 16
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[24,6]] },
    // 17
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[26,2]] },
    // 18
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[30,4]] },
    // 19
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[32,2]] },
    // 20
    { hint: "Only 1 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[33,1]] },
    // 21
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[37,3]] },
    // 22
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[38,4]] },
    // 23
    { hint: "Only 6 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[42,6]] },
    // 24
    { hint: "Only 7 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[43,7]] },
    // 25
    { hint: "Only 2 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[45,2]] },
    // 26
    { hint: "Only 4 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[46,4]] },
    // 27
    { hint: "Only 3 fits here: no repeats in its row and column, and its stretch must be a run of consecutive numbers.",
      set: [[47,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
