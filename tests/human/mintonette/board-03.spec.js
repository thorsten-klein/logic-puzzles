// Mintonette, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NiwiZyI6IjAwLi4uLi4uLi4uLi4uLi4uMC4zLjAwMy40LjIzLjEwLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 3
    { hint: "Suppose E4–F4 gets a line.\nNow the line from the circle at F4 is done with 0 turns, not 2. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 4
    { hint: "Suppose D5–E5 gets a line.\nNow the line from the circle at D5 is done with 0 turns, not 1. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 5
    { hint: "Suppose F3–F4 gets a line.\nNow the line from the circle at F4 is done with 0 turns, not 2. So F3–F4 gets a cross.",
      set: [[47,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[53,1]] },
    // 7
    { hint: "This cell already has two lines.",
      set: [[24,2]] },
    // 8
    { hint: "Suppose B4–B5 gets a line.\nNow the line from the circle at B4 is done with 0 turns, not 2. So B4–B5 gets a cross.",
      set: [[49,2]] },
    // 9
    { hint: "Suppose D4–D5 gets a line.\nNow the line from the circle at D5 is done with 0 turns, not 1. So D4–D5 gets a cross.",
      set: [[51,2]] },
    // 10
    { hint: "Suppose E4–E5 gets a line.\nNow the line from the circle at E5 is done with 0 turns, not 2. So E4–E5 gets a cross.",
      set: [[52,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[58,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[28,2]] },
    // 13
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[27,1],[57,1]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[22,2]] },
    // 15
    { hint: "Suppose B5–B6 gets a line.\nNow the line from the circle at B5 is done with 0 turns, not 3. So B5–B6 gets a cross.",
      set: [[55,2]] },
    // 16
    { hint: "Suppose C5–C6 gets a line.\nNow the line from the circle at D5 turns more than 1 times. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 17
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[21,1],[50,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[20,2]] },
    // 19
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[48,1],[54,1]] },
    // 20
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[25,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
    // 22
    { hint: "Suppose A4–B4 gets a line.\nNow the line from the circle at B4 is done with 1 turns, not 2. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 24
    { hint: "Suppose A3–B3 gets a line.\nNow the line from the circle at A6 turns more than 0 times. So A3–B3 gets a cross.",
      set: [[10,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 26
    { hint: "Suppose A2–B2 gets a line.\nNow the line from the circle at A6 turns more than 0 times. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 28
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[0,2]] },
    // 29
    { hint: "Suppose B4–C4 gets a line.\nNow the line from the circle at B4 joins two different numbers. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 30
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 31
    { hint: "Suppose C4–D4 gets a line.\nNow the line from the circle at B5 is done with 2 turns, not 3. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 33
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the circle at B4 turns more than 2 times. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 35
    { hint: "Suppose B1–B2 gets a line.\nNow the line from the circle at B4 is done with 0 turns, not 2. So B1–B2 gets a cross.",
      set: [[31,2]] },
    // 36
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 38
    { hint: "Suppose C1–C2 gets a line.\nNow the line from the circle at B4 turns more than 2 times. So C1–C2 gets a cross.",
      set: [[32,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 40
    { hint: "Suppose C2–C3 gets a line.\nNow the line from the circle at B4 turns more than 2 times. So C2–C3 gets a cross.",
      set: [[38,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 43
    { hint: "Suppose D1–D2 gets a line.\nNow the line from the circle at B4 turns more than 2 times. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 46
    { hint: "Suppose D2–D3 gets a line.\nNow the line from the circle at B4 turns more than 2 times. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 48
    { hint: "Suppose E2–F2 gets a line.\nNow the line from the circle at B4 turns more than 2 times. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2]] },
    // 52
    { hint: "Suppose D3–E3 gets a line.\nNow the line from the circle at B4 turns more than 2 times. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
