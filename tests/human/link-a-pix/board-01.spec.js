// Link-a-Pix, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6NCwiZyI6IjEzMjIxLjM1MS4uLjE1MjIifX0',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[0,2],[12,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[3,2],[16,2]] },
    // 3
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[6,2],[20,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[9,2]] },
    // 5
    { hint: "A line here would join two different numbers.",
      set: [[1,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[13,1]] },
    // 7
    { hint: "A line here would join two different numbers.",
      set: [[5,2]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[10,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 10
    { hint: "A line here would join two different numbers.",
      set: [[14,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[15,2]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[19,1]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[17,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 16
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 18
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 20
    { hint: "This cell already has two lines.",
      set: [[23,2]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
