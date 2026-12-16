// Mintonette, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mintonette', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoibWludG9uZXR0ZSIsImQiOnsibiI6NCwiZyI6Ii4uMDAyLi4uMC4wMC4wMC4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[16,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[9,1],[20,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[6,2]] },
    // 5
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[21,2]] },
    // 6
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[7,1],[17,1]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[18,2],[22,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[11,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[19,2]] },
    // 11
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[5,1],[15,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[2,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 14
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 15
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
