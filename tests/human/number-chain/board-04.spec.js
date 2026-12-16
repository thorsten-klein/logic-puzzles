// Number Chain, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo2LCJ0IjoxNSwiZyI6ImQ3NmY1YTNkYzlkNGQ5ZGM5ZTM3OTRkYzljYzE4YjgzOTIzOSJ9fQ',
  steps: [
    // 1
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[5,2],[6,2],[31,2],[37,2]] },
    // 2
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[7,2],[8,2],[33,2],[39,2]] },
    // 3
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[9,2],[34,2],[40,2]] },
    // 4
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[10,2],[36,2],[42,2]] },
    // 5
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[30,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 8
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[11,2],[43,2]] },
    // 9
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[12,2],[38,2],[44,2]] },
    // 10
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[32,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 16
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[13,2],[14,2],[46,2]] },
    // 17
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[45,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 19
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[16,2],[17,2],[50,2]] },
    // 20
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[18,2],[19,2],[52,2]] },
    // 21
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[51,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 23
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[20,2],[48,2],[54,2]] },
    // 24
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[15,2]] },
    // 25
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[49,2]] },
    // 26
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[25,2]] },
    // 27
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[26,2],[27,2],[56,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[55,2]] },
    // 29
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[21,2]] },
    // 30
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[22,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[59,2]] },
    // 33
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
