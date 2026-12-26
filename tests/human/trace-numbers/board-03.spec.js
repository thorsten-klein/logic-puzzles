// Trace Numbers, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6Ii4zMjExNC4uNDQuLi4uMS4yLi4uMy4uLjIyMTQzMy4zNDEuMiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 4
    { hint: "Suppose D1–E1 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 5
    { hint: "Suppose E1–F1 gets a line.\nNow the line from the cell at E1 meets the numbers in the wrong order. So E1–F1 gets a cross.",
      set: [[4,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[34,1]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 8
    { hint: "Suppose D2–E2 gets a line.\nNow the line from the cell at E1 meets the numbers in the wrong order. So D2–E2 gets a cross.",
      set: [[8,2]] },
    // 9
    { hint: "Suppose E2–F2 gets a line.\nNow the line from the cell at E1 meets the numbers in the wrong order. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 12
    { hint: "Suppose E3–F3 gets a line.\nNow the line from the cell at E1 meets the numbers in the wrong order. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 14
    { hint: "Suppose C5–D5 gets a line.\nNow the line from the cell at C5 meets the numbers in the wrong order. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 15
    { hint: "Suppose C6–D6 gets a line.\nNow the line from the cell at D6 meets the numbers in the wrong order. So C6–D6 gets a cross.",
      set: [[27,2]] },
    // 16
    { hint: "Suppose D1–D2 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 17
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 18
    { hint: "Suppose C1–C2 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So C1–C2 gets a cross.",
      set: [[32,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 20
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 21
    { hint: "Suppose C2–C3 gets a line.\nNow the line from the cell at C3 meets the numbers in the wrong order. So C2–C3 gets a cross.",
      set: [[38,2]] },
    // 22
    { hint: "Suppose C3–C4 gets a line.\nNow the line from the cell at C3 meets the numbers in the wrong order. So C3–C4 gets a cross.",
      set: [[44,2]] },
    // 23
    { hint: "Suppose C4–C5 gets a line.\nNow the line from the cell at C5 meets the numbers in the wrong order. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 24
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[16,1],[17,1]] },
    // 25
    { hint: "Suppose C5–C6 gets a line.\nNow the line from the cell at C5 meets the numbers in the wrong order. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 27
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[26,1]] },
    // 28
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 29
    { hint: "Suppose A5–B5 gets a line.\nNow the line from the cell at C5 meets the numbers in the wrong order. So A5–B5 gets a cross.",
      set: [[20,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[15,2],[43,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 34
    { hint: "Suppose A2–A3 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So A2–A3 gets a cross.",
      set: [[36,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 37
    { hint: "Suppose B2–B3 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So B2–B3 gets a cross.",
      set: [[37,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 39
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2]] },
    // 40
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[39,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 42
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2]] },
    // 43
    { hint: "Suppose D3–E3 gets a line.\nNow the line from the cell at E1 meets the numbers in the wrong order. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 46
    { hint: "This cell already has two lines.",
      set: [[18,2],[51,2]] },
    // 47
    { hint: "Suppose E4–F4 gets a line.\nNow the line from the cell at E1 meets the numbers in the wrong order. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[24,2]] },
    // 51
    { hint: "Suppose D5–D6 gets a line.\nNow the line from the cell at D6 meets the numbers in the wrong order. So D5–D6 gets a cross.",
      set: [[57,2]] },
    // 52
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 54
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
