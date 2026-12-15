// Number Chain, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo0LCJ0IjoxMSwiZyI6IjEyNDI3NWFiOTQ4YTZiMTMifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one line.",
      set: [[0,1]] },
    // 2
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[12,2]] },
    // 3
    { hint: "No simple step is left. Here is one line.",
      set: [[3,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 6
    { hint: "No simple step is left. Here is one line.",
      set: [[7,1]] },
    // 7
    { hint: "No simple step is left. Here is one line.",
      set: [[8,1]] },
    // 8
    { hint: "This cell already has two lines.",
      set: [[18,2],[22,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 10
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[11,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[19,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[15,2]] },
    // 15
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[5,2]] },
    // 16
    { hint: "No simple step is left. Here is one line.",
      set: [[9,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[6,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
