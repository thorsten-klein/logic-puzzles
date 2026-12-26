// Trace Numbers, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trace-numbers', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJhY2UtbnVtYmVycyIsImQiOnsibiI6NiwiZyI6IjIuLjMyLi4uNDEyLi4uLjMuLi4uNC40MS4uMTMyLjM0MS4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[26,2],[55,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 6
    { hint: "Suppose C2–D2 gets a line.\nNow the line from the cell at D2 meets the numbers in the wrong order. So C2–D2 gets a cross.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose E4–F4 gets a line.\nNow the line from the cell at F4 meets the numbers in the wrong order. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 8
    { hint: "Suppose C5–D5 gets a line.\nNow the line from the cell at C5 meets the numbers in the wrong order. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 9
    { hint: "Suppose D1–D2 gets a line.\nNow the line from the cell at D2 meets the numbers in the wrong order. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 10
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[3,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 12
    { hint: "Suppose D2–D3 gets a line.\nNow the line from the cell at D2 meets the numbers in the wrong order. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[8,1]] },
    // 14
    { hint: "Suppose E2–F2 gets a line.\nNow the line from the cell at D2 meets the numbers in the wrong order. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 17
    { hint: "Suppose E3–F3 gets a line.\nNow the line from the cell at D2 meets the numbers in the wrong order. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[53,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 21
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[58,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 23
    { hint: "Suppose B1–C1 gets a line.\nNow the line from the cell at F4 meets the numbers in the wrong order. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 26
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2],[38,2]] },
    // 27
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[5,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 30
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[10,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 32
    { hint: "Suppose E3–E4 gets a line.\nNow the line from the cell at D2 meets the numbers in the wrong order. So E3–E4 gets a cross.",
      set: [[46,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 34
    { hint: "Suppose C4–C5 gets a line.\nNow the line from the cell at C5 meets the numbers in the wrong order. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 35
    { hint: "Suppose C5–C6 gets a line.\nNow the line from the cell at C5 meets the numbers in the wrong order. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 36
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 37
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[27,1]] },
    // 38
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 39
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[23,1],[51,1]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[52,2]] },
    // 41
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 42
    { hint: "This cell already has two lines.",
      set: [[17,2],[45,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 44
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the cell at D2 meets the numbers in the wrong order. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2]] },
    // 48
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[15,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
