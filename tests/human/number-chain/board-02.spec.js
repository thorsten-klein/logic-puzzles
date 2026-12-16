// Number Chain, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo1LCJ0IjoxMywiZyI6ImI1MzE2Y2FiNDQ4ZDIyOWIzZGI3NjgzMzYifX0',
  steps: [
    // 1
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[3,2],[24,2]] },
    // 2
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[5,2],[6,2],[22,2],[27,2]] },
    // 3
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[12,2],[30,2],[35,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[16,2]] },
    // 5
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[14,2],[15,2],[33,2],[38,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 7
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[19,2]] },
    // 17
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[18,2]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
