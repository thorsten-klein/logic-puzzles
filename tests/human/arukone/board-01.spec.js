// Arukone, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arukone', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiYXJ1a29uZSIsImQiOnsibiI6NCwiZyI6Ii4uMTQuNC4uMTMuLjIuMjMifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[12,1]] },
    // 2
    { hint: "A line here would join two different numbers.",
      set: [[2,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[15,1]] },
    // 4
    { hint: "A line here would join two different numbers.",
      set: [[6,2]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[11,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[19,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 11
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 12
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 13
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[3,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[4,1]] },
    // 17
    { hint: "This cell already has two lines.",
      set: [[18,2]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[20,2]] },
    // 19
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[9,1]] },
    // 20
    { hint: "A line here would join two different numbers.",
      set: [[21,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[7,1]] },
    // 22
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 23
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
