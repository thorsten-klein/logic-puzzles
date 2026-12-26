// Mintonette, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NiwiZyI6IjAwLi4uLi4xMDAwLjAwLi4yMzIyLi4uLi4uLjAxMC4uLi4uMCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 3
    { hint: "Suppose E3–F3 gets a line.\nNow the line from the circle at E3 is done with 0 turns, not 1. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 4
    { hint: "Suppose A4–B4 gets a line.\nNow the line from the circle at A4 is done with 0 turns, not 1. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 5
    { hint: "Suppose E2–E3 gets a line.\nNow the line from the circle at E3 is done with 0 turns, not 1. So E2–E3 gets a cross.",
      set: [[40,2]] },
    // 6
    { hint: "Suppose A3–A4 gets a line.\nNow the line from the circle at A4 is done with 0 turns, not 1. So A3–A4 gets a cross.",
      set: [[42,2]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 8
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 9
    { hint: "Suppose B3–B4 gets a line.\nNow the line from the circle at B4 is done with 0 turns, not 1. So B3–B4 gets a cross.",
      set: [[43,2]] },
    // 10
    { hint: "Suppose B5–B6 gets a line.\nNow the line from the circle at A4 turns more than 1 times. So B5–B6 gets a cross.",
      set: [[55,2]] },
    // 11
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[21,1],[49,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 14
    { hint: "Suppose C4–C5 gets a line.\nNow the line from the circle at B4 turns more than 1 times. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 15
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[17,1],[44,1]] },
    // 16
    { hint: "Suppose C5–C6 gets a line.\nNow the line from the circle at A4 turns more than 1 times. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[23,2],[51,2],[57,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose E5–E6 gets a line.\nNow the line from the circle at A4 turns more than 1 times. So E5–E6 gets a cross.",
      set: [[58,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 23
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 24
    { hint: "Suppose E4–F4 gets a cross.\nThen F3–F4 and F4–F5 get a line: every cell is used, and the cell at F4 has only these two sides open.\nNow the line from the circle at F3 is done with 0 turns, not 2. So E4–F4 gets a line.",
      set: [[19,1]] },
    // 25
    { hint: "Suppose E4–E5 gets a line.\nNow the line from the circle at E5 turns more than 0 times. So E4–E5 gets a cross.",
      set: [[52,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[24,1]] },
    // 27
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[53,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[41,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 31
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[34,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 33
    { hint: "Suppose E3–E4 gets a line.\nNow the line from the circle at E3 turns more than 1 times. So E3–E4 gets a cross.",
      set: [[46,2]] },
    // 34
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[45,2]] },
    // 37
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the circle at F3 turns more than 2 times. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 38
    { hint: "Suppose C3–D3 gets a line.\nNow the line from the circle at E3 turns more than 1 times. So C3–D3 gets a cross.",
      set: [[12,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 40
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2],[7,2],[32,2]] },
    // 41
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[1,1],[2,1]] },
    // 42
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[0,2],[31,2]] },
    // 43
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[33,2]] },
    // 45
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[39,1]] },
    // 46
    { hint: "Suppose A2–B2 gets a line.\nNow the line from the circle at B2 turns more than 0 times. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 48
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
