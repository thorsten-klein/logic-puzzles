// Number Chain, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo2LCJ0IjoxNSwiZyI6IjJmNTU0M2M1NjI2MjkxODM5NWJkMmY1MjRhMjc2ZTgyYjI2NSJ9fQ',
  steps: [
    // 1
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[1,2],[2,2],[32,2]] },
    // 2
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[3,2],[33,2]] },
    // 3
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[5,2],[6,2],[31,2],[37,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[0,2]] },
    // 5
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 7
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[7,2],[8,2],[39,2]] },
    // 8
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[38,2]] },
    // 9
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[9,2],[35,2],[41,2]] },
    // 10
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[4,2]] },
    // 11
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 12
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[40,2]] },
    // 13
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[14,2],[47,2]] },
    // 14
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[16,2],[17,2],[44,2],[50,2]] },
    // 15
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[18,2],[19,2],[46,2],[52,2]] },
    // 16
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[13,2]] },
    // 17
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[53,2]] },
    // 18
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[21,2],[22,2],[56,2]] },
    // 19
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[25,2],[26,2],[55,2]] },
    // 20
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[54,2]] },
    // 21
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[27,2]] },
    // 22
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[28,2],[57,2]] },
    // 23
    { hint: "Suppose E5–E6 gets a line.\nNow the line does not pass each number from 1 to 15 once. So E5–E6 gets a cross.",
      set: [[58,2]] },
    // 24
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 32
    { hint: "Suppose A3–B3 gets a line.\nNow the line does not pass each number from 1 to 15 once. So A3–B3 gets a cross.",
      set: [[10,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 35
    { hint: "Suppose A4–B4 gets a line.\nNow the line does not pass each number from 1 to 15 once. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
