// Galaxies, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjUsImMiOjUsImQiOiI3LjYsMS43LDkuNCw1LjgsMy41LDIuMiw1LjMsOS45LDcuMiwzLjkifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[5,1]] },
    // 3
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[6,1]] },
    // 4
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[7,1]] },
    // 5
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[10,1]] },
    // 6
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[13,1]] },
    // 7
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[15,1]] },
    // 8
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[19,1]] },
    // 9
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[22,1]] },
    // 10
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[23,1]] },
    // 11
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[24,1]] },
    // 12
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[25,1]] },
    // 13
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[26,1]] },
    // 14
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[27,1]] },
    // 15
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[29,1]] },
    // 16
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[30,1]] },
    // 17
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[31,1]] },
    // 18
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[32,1]] },
    // 19
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[33,1]] },
    // 20
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[35,1]] },
    // 21
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[36,1]] },
    // 22
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[37,1]] },
    // 23
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[38,1]] },
    // 24
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
