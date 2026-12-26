// Trace Numbers, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6Ii4yMjE0MzMxMzMuLi40Li4uMjQxMi4uMS4xNC4uNDIuLi4uMyJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[34,2]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[24,2],[53,2]] },
    // 7
    { hint: "Suppose A2–B2 gets a line.\nNow the line from the cell at B2 meets the numbers in the wrong order. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 9
    { hint: "Suppose B2–C2 gets a line.\nNow the line from the cell at B2 meets the numbers in the wrong order. So B2–C2 gets a cross.",
      set: [[6,2]] },
    // 10
    { hint: "Suppose A4–B4 gets a line.\nNow the line from the cell at B4 meets the numbers in the wrong order. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 11
    { hint: "Suppose B5–C5 gets a line.\nNow the line from the cell at B5 meets the numbers in the wrong order. So B5–C5 gets a cross.",
      set: [[21,2]] },
    // 12
    { hint: "Suppose D1–D2 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 14
    { hint: "Suppose B1–C1 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 17
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[37,2]] },
    // 18
    { hint: "Suppose C2–D2 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So C2–D2 gets a cross.",
      set: [[7,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 20
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[8,1],[39,1]] },
    // 21
    { hint: "Suppose C3–D3 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So C3–D3 gets a cross.",
      set: [[12,2]] },
    // 22
    { hint: "Suppose B3–B4 gets a line.\nNow the line from the cell at B4 meets the numbers in the wrong order. So B3–B4 gets a cross.",
      set: [[43,2]] },
    // 23
    { hint: "Suppose C3–C4 gets a line.\nNow the line from the cell at D1 meets the numbers in the wrong order. So C3–C4 gets a cross.",
      set: [[44,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 25
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 27
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[48,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 29
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[49,2],[55,2]] },
    // 30
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[16,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 32
    { hint: "Suppose C4–C5 gets a line.\nNow the line from the cell at B4 meets the numbers in the wrong order. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 34
    { hint: "Suppose C5–C6 gets a line.\nNow the line from the cell at B5 meets the numbers in the wrong order. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 35
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 37
    { hint: "Suppose D4–D5 gets a line.\nNow the line from the cell at B4 meets the numbers in the wrong order. So D4–D5 gets a cross.",
      set: [[51,2]] },
    // 38
    { hint: "Suppose D5–D6 gets a line.\nNow the line from the cell at B5 meets the numbers in the wrong order. So D5–D6 gets a cross.",
      set: [[57,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 43
    { hint: "Suppose D4–E4 gets a line.\nNow the line from the cell at B4 meets the numbers in the wrong order. So D4–E4 gets a cross.",
      set: [[18,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 45
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 46
    { hint: "Suppose E2–F2 gets a line.\nNow the line from the cell at B4 meets the numbers in the wrong order. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 49
    { hint: "Suppose E3–F3 gets a line.\nNow the line from the cell at B4 meets the numbers in the wrong order. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
