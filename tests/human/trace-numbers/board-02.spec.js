// Trace Numbers, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NCwiZyI6IjIxMjEuNC40MzMuMzQxMi4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[1,2],[13,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[14,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[15,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[17,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[19,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[8,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[21,2]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
