// Number Chain, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo1LCJ0IjoxMSwiZyI6IjExNjFiYjM3NTg2MjQ0NDY4YThhOGE3OWEifX0',
  steps: [
    // 1
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[0,2],[1,2],[21,2]] },
    // 2
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 3
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[2,2],[3,2],[23,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[22,2]] },
    // 5
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 6
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[13,2],[14,2],[32,2],[37,2]] },
    // 7
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[15,2],[34,2],[39,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[19,1]] },
    // 9
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[16,2],[17,2],[36,2]] },
    // 10
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[35,2]] },
    // 11
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[18,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 14
    { hint: "Suppose C3–D3 gets a line.\nNow the line does not pass each number from 1 to 11 once. So C3–D3 gets a cross.",
      set: [[10,2]] },
    // 15
    { hint: "Suppose D3–E3 gets a line.\nNow the line does not pass each number from 1 to 11 once. So D3–E3 gets a cross.",
      set: [[11,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 17
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 18
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[7,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 20
    { hint: "Suppose C2–C3 gets a line.\nNow the line does not pass each number from 1 to 11 once. So C2–C3 gets a cross.",
      set: [[27,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 22
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[9,2]] },
    // 23
    { hint: "Suppose A2–B2 gets a line.\nNow the line does not pass each number from 1 to 11 once. So A2–B2 gets a cross.",
      set: [[4,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 26
    { hint: "Suppose A4–B4 gets a line.\nNow the line does not pass each number from 1 to 11 once. So A4–B4 gets a cross.",
      set: [[12,2]] },
    // 27
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[30,2]] },
    // 28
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
