// Endorain, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjQsImciOiIwMTAxMDEwMTAxMDEwMTAxMDEwMTAxMDAwMjAyMDIwMiIsImMiOiItMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. These two cells are joined.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is left. These two cells are joined.",
      set: [[3,1]] },
    // 3
    { hint: "No simple step is left. These two cells are joined.",
      set: [[5,1]] },
    // 4
    { hint: "No simple step is left. These two cells are joined.",
      set: [[6,1]] },
    // 5
    { hint: "No simple step is left. These two cells are joined.",
      set: [[8,1]] },
    // 6
    { hint: "No simple step is left. These two cells are joined.",
      set: [[10,1]] },
    // 7
    { hint: "No simple step is left. These two cells are joined.",
      set: [[12,1]] },
    // 8
    { hint: "No simple step is left. These two cells are joined.",
      set: [[13,1]] },
    // 9
    { hint: "No simple step is left. These two cells are joined.",
      set: [[15,1]] },
    // 10
    { hint: "No simple step is left. These two cells are joined.",
      set: [[17,1]] },
    // 11
    { hint: "No simple step is left. These two cells are joined.",
      set: [[19,1]] },
    // 12
    { hint: "No simple step is left. These two cells are joined.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
