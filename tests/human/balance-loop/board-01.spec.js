// Balance Loop, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo1LCJjIjo1LCJrIjoiLi5iYi4uLi4uLi4uLmJ3dy4uLncuLndiLiIsIm4iOiIwMDAzMDAwMDAwMDAwMDIwMDAwMDAwMjAwIn19',
  steps: [
    // 1
    { hint: "Suppose D4–E4 gets a cross.\nThen E3–E4 and E4–E5 get a line: the loop must pass through the cell at E4, and only these sides are open.\nNow the lines from the circle at E3 are longer than 2. So D4–E4 gets a line.",
      set: [[15,1]] },
    // 2
    { hint: "Suppose D4–D5 gets a cross.\nThen C5–D5 and D5–E5 get a line: the loop must pass through the cell at D5, and only these sides are open.\nNow the lines from the circle at C5 are longer than 2. So D4–D5 gets a line.",
      set: [[38,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[33,2]] },
    // 4
    { hint: "Suppose D5–E5 gets a line.\nNow the two lines from the black circle at D5 are equally long. So D5–E5 gets a cross.",
      set: [[19,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 8
    { hint: "Suppose B5–C5 gets a cross.\nNow the two lines from the black circle at D5 are equally long. So B5–C5 gets a line.",
      set: [[17,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 10
    { hint: "Suppose A5–B5 gets a line.\nNow the two lines from the white circle at C5 can not be equally long. So A5–B5 gets a cross.",
      set: [[16,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[30,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[31,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 16
    { hint: "Suppose A2–A3 gets a line.\nNow the two lines from the white circle at A4 can not be equally long. So A2–A3 gets a cross.",
      set: [[25,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 18
    { hint: "Suppose E2–E3 gets a line.\nNow the two lines from the white circle at E4 can not be equally long. So E2–E3 gets a cross.",
      set: [[29,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 20
    { hint: "Suppose C3–D3 gets a line.\nNow the two lines from the white circle at E3 can not be equally long. So C3–D3 gets a cross.",
      set: [[10,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 22
    { hint: "Suppose D1–D2 gets a cross.\nNow the two lines from the black circle at D3 are equally long. So D1–D2 gets a line.",
      set: [[23,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2],[7,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[24,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 27
    { hint: "Suppose B1–C1 gets a line.\nNow the lines from the circle at D1 are longer than 3. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 29
    { hint: "Suppose C2–C3 gets a cross.\nNow the two lines from the black circle at C1 are equally long. So C2–C3 gets a line.",
      set: [[27,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
