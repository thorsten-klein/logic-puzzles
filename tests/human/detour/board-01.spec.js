// Detour, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo0LCJnIjoiMDAwMDAwMDAwMjAwMDAwMDAyMDEwMTAxMDIwMjAxMDEiLCJjIjoiMywtMSwtMSJ9fQ',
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
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 17
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
