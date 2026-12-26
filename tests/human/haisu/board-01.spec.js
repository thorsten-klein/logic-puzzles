// Haisu, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjQsInMiOjYsInQiOjEwLCJnIjoiMDAwMTAxMDEwMjAxMDEwMTAyMDIwMjAxMDIwMjAyMDIiLCJjIjoiLTEsLTEsLTEiLCJlIjoiMDAwMjAwMDAwMjAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 5
    { hint: "Suppose C2–D2 gets a line.\nNow the line comes to the cell at D1 on visit 1 of the room, not on visit 2. So C2–D2 gets a cross.",
      set: [[5,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 7
    { hint: "This cell already has two lines.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose C1–C2 gets a line.\nNow the line comes to the cell at D1 on visit 1 of the room, not on visit 2. So C1–C2 gets a cross.",
      set: [[14,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 10
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose A2–B2 gets a cross.\nThen B2–B3 and B2–C2 get a line: every cell is used, and the cell at B2 has only these two sides open.\nNow the line comes to the cell at B3 on visit 1 of the room, not on visit 2. So A2–B2 gets a line.",
      set: [[3,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[16,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 14
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[21,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 16
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 17
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[17,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
