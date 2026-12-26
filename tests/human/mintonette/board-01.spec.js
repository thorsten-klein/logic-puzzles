// Mintonette, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NCwiZyI6Ii4uMDAyMC4uLi4uLjAyLi4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[16,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[6,1],[20,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[9,2]] },
    // 5
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 6
    { hint: "Suppose B1–B2 gets a line.\nNow the line from the circle at A2 turns more than 1 times. So B1–B2 gets a cross.",
      set: [[13,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 8
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[2,2],[14,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[15,1]] },
    // 10
    { hint: "Suppose B3–B4 gets a line.\nNow the line from the circle at B4 turns more than 1 times. So B3–B4 gets a cross.",
      set: [[21,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[10,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 13
    { hint: "Suppose C3–D3 gets a line.\nNow the line from the circle at B4 turns more than 1 times. So C3–D3 gets a cross.",
      set: [[8,2]] },
    // 14
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[7,1],[18,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[17,2]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[4,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[5,2]] },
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
