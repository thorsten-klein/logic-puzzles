// Haisu, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjQsInMiOjEyLCJ0IjoxMywiZyI6IjAwMDAwMDAyMDAwMDAyMDIwMDAwMDIwMjAxMDEwMTAxIiwiYyI6Ii0xLC0xLC0xIiwiZSI6IjAwMDAwMjAwMDIwMjAyMDAifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[15,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 4
    { hint: "Suppose A4–B4 gets a line.\nNow the line comes to the cell at B4 on visit 1 of the room, not on visit 2. So A4–B4 gets a cross.",
      set: [[9,2]] },
    // 5
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 6
    { hint: "Suppose A3–B3 gets a line.\nNow the line comes to the cell at B3 on visit 1 of the room, not on visit 2. So A3–B3 gets a cross.",
      set: [[6,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 8
    { hint: "This cell already has two lines.",
      set: [[3,2]] },
    // 9
    { hint: "Suppose B1–B2 gets a line.\nNow the line comes to the cell at B2 on visit 1 of the room, not on visit 2. So B1–B2 gets a cross.",
      set: [[13,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 11
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 12
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[17,1]] },
    // 13
    { hint: "Suppose D2–D3 gets a line.\nNow the line comes to the cell at D3 on visit 1 of the room, not on visit 2. So D2–D3 gets a cross.",
      set: [[19,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[18,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 17
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[22,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[21,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
