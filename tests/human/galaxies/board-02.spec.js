// Galaxies, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjYsImMiOjYsImQiOiI2LjQsOS41LDQuMTEsMTEuNiwyLjgsMS4xLDguMTEsMTEuMTEsMS40LDUuOSwzLjIifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[2,1]] },
    // 3
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[6,1]] },
    // 4
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[9,1]] },
    // 5
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[13,1]] },
    // 6
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[14,1]] },
    // 7
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[18,1]] },
    // 8
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[19,1]] },
    // 9
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[24,1]] },
    // 10
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[25,1]] },
    // 11
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[29,1]] },
    // 12
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[30,1]] },
    // 13
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[31,1]] },
    // 14
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[32,1]] },
    // 15
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[35,1]] },
    // 16
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[36,1]] },
    // 17
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[37,1]] },
    // 18
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[38,1]] },
    // 19
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[39,1]] },
    // 20
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[40,1]] },
    // 21
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[46,1]] },
    // 22
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[47,1]] },
    // 23
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[48,1]] },
    // 24
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[49,1]] },
    // 25
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[50,1]] },
    // 26
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[51,1]] },
    // 27
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[55,1]] },
    // 28
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[56,1]] },
    // 29
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[57,1]] },
    // 30
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[58,1]] },
    // 31
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
