// Number Chain, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo0LCJ0Ijo3LCJnIjoiMTQ3NTM2MjQ3NzQ3MjI1NCJ9fQ',
  steps: [
    // 1
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[0,2],[1,2],[13,2]] },
    // 2
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[12,1]] },
    // 3
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[5,2],[15,2],[19,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[2,2]] },
    // 5
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[14,2]] },
    // 6
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[7,2],[8,2],[18,2],[22,2]] },
    // 7
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[4,2]] },
    // 8
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[23,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[11,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 11
    { hint: "Suppose A3–B3 gets a line.\nNow the line does not pass each number from 1 to 7 once. So A3–B3 gets a cross.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose A4–B4 gets a line.\nNow the line does not pass each number from 1 to 7 once. So A4–B4 gets a cross.",
      set: [[9,2]] },
    // 13
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[20,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[16,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
