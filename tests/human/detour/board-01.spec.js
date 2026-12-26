// Detour, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo0LCJnIjoiMDAwMjAyMDIwMDAwMDAwMjAwMDAwMDAxMDEwMTAxMDEiLCJjIjoiMyw0LC0xIn19',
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
    { hint: "Suppose B4–C4 gets a line.\nNow the room with the cell at D3 can not get 4 turns. So B4–C4 gets a cross.",
      set: [[10,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 8
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[6,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 11
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[8,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 14
    { hint: "Suppose B2–C2 gets a cross.\nThen B1–B2 and B2–B3 get a line: the loop must pass through the cell at B2, and only these sides are open.\nNow the room with the cell at A1 can not get 3 turns. So B2–C2 gets a line.",
      set: [[4,1]] },
    // 15
    { hint: "Suppose B3–C3 gets a line.\nThen B2–B3 gets a cross: the cell at B3 already has two lines. No more lines can touch it.\nNow the room with the cell at A1 has more than 3 turns. So B3–C3 gets a cross.",
      set: [[7,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
