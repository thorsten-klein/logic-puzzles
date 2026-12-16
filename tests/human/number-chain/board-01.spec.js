// Number Chain, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo0LCJ0Ijo3LCJnIjoiNTE3MjE1NzUyNzc0NTQ2MyJ9fQ',
  steps: [
    // 1
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[3,2],[4,2],[13,2],[17,2]] },
    // 2
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[5,2],[15,2],[19,2]] },
    // 3
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[2,2]] },
    // 4
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[9,2],[20,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[12,1]] },
    // 7
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[1,2]] },
    // 8
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[14,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 10
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[18,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 16
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[22,2]] },
    // 17
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[23,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
