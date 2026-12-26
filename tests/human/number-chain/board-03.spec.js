// Number Chain, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo2LCJ0IjoxMSwiZyI6ImE3NDk0Yjk1NzU2N2E2NDFiYjY4NzcyOGJhYTQyMzE2NjE3NyJ9fQ',
  steps: [
    // 1
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[0,2],[1,2],[31,2]] },
    // 2
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 3
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[6,2],[7,2],[32,2],[38,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[2,2]] },
    // 5
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[9,2],[35,2],[41,2]] },
    // 6
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[4,2]] },
    // 7
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[10,2],[36,2],[42,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 10
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[16,2],[17,2],[44,2],[50,2]] },
    // 11
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[18,2],[45,2],[51,2]] },
    // 12
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[20,2],[21,2],[49,2],[55,2]] },
    // 13
    { hint: "This cell has the same number as the start cell, which is on the line. So the line does not pass here.",
      set: [[22,2],[56,2]] },
    // 14
    { hint: "This cell has the same number as the end cell, which is on the line. So the line does not pass here.",
      set: [[28,2],[29,2],[58,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 16
    { hint: "Suppose E3–F3 gets a line.\nNow the line does not pass each number from 1 to 11 once. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 17
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[47,2]] },
    // 18
    { hint: "Suppose B6–C6 gets a line.\nNow the line does not pass each number from 1 to 11 once. So B6–C6 gets a cross.",
      set: [[26,2]] },
    // 19
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[25,2]] },
    // 20
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[54,2]] },
    // 21
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[48,2]] },
    // 22
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[15,2]] },
    // 23
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[43,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 26
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[27,2]] },
    // 27
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[57,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[23,2]] },
    // 29
    { hint: "Suppose D2–D3 gets a line.\nNow the line does not pass each number from 1 to 11 once. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 31
    { hint: "Suppose E2–E3 gets a line.\nNow the line does not pass each number from 1 to 11 once. So E2–E3 gets a cross.",
      set: [[40,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 33
    { hint: "Suppose D1–E1 gets a line.\nNow the line does not pass each number from 1 to 11 once. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 34
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[33,2]] },
    // 35
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 36
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[8,2]] },
    // 37
    { hint: "Suppose E4–E5 gets a line.\nNow the line does not pass each number from 1 to 11 once. So E4–E5 gets a cross.",
      set: [[52,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
