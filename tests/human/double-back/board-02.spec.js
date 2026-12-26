// Double Back, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjQsImciOiIwMjAyMDIwMjAxMDEwMjAyMDEwMTAyMDAwMDAwMDAwMCJ9fQ',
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
    { hint: "Suppose D2–D3 gets a cross.\nThen C3–D3, B3–B4 and C3–C4 get a line: the loop must visit this region twice, and only these border crossings are left.\nNow the loop closes too early. So D2–D3 gets a line.",
      set: [[19,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 8
    { hint: "The loop must visit this region twice, and only these border crossings are left.",
      set: [[21,1],[22,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 10
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[6,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 13
    { hint: "Suppose B2–C2 gets a cross.\nThen B1–B2 and B2–B3 get a line: the loop must pass through the cell at B2, and only these sides are open.\nNow the loop closes too early. So B2–C2 gets a line.",
      set: [[4,1]] },
    // 14
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[7,2],[13,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 18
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
