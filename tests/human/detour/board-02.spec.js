// Detour, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo0LCJnIjoiMDEwMTAxMDEwMTAxMDIwMjAxMDEwMjAyMDAwMDAyMDIiLCJjIjoiLTEsMywtMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[20,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[11,1],[23,1]] },
    // 5
    { hint: "Suppose B1–C1 gets a cross.\nNow the room with the cell at A1 has more than 3 turns. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 8
    { hint: "Suppose A2–A3 gets a cross.\nNow the room with the cell at A1 has more than 3 turns. So A2–A3 gets a line.",
      set: [[16,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[17,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose B3–C3 gets a line.\nNow the room with the cell at A1 has more than 3 turns. So B3–C3 gets a cross.",
      set: [[7,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
