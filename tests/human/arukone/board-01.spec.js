// Arukone, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NCwiZyI6IjE0Li4uLjI0Li4zMzEyLi4ifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[2,1],[15,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[19,2]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[11,1],[23,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[0,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[12,1]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[9,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[18,2]] },
    // 13
    { hint: "A line here would join two different numbers.",
      set: [[6,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[3,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 17
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 18
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[14,2]] },
    // 20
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
