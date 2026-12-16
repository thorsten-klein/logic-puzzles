// Number Chain, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo2LCJ0IjoxMSwiZyI6IjFiNTk1OTMyNmFhMjE4MTM0NzE0MzkxNWEyNzE3OGE2NTMxOSJ9fQ',
  steps: [
    // 1
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[2,2],[3,2],[33,2]] },
    // 2
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[4,2],[35,2]] },
    // 3
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 4
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[10,2],[36,2],[42,2]] },
    // 5
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[11,2],[12,2],[38,2],[44,2]] },
    // 6
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[15,2],[48,2]] },
    // 7
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[17,2],[18,2],[45,2],[51,2]] },
    // 8
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[19,2],[46,2],[52,2]] },
    // 9
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[22,2],[23,2],[57,2]] },
    // 10
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[28,2],[29,2],[58,2]] },
    // 11
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 12
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[27,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 18
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[40,2]] },
    // 19
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[41,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 25
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[32,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 28
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[30,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
