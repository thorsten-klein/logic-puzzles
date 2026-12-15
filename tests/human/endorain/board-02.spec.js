// Endorain, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjUsImciOiIwMTAyMDMwMzAzMDEwNDAzMDMwMzA0MDQwMzAzMDMwNDA0MDMwMzAzMDAwMDAwMDMwMyIsImMiOiItMSwtMSwxLC0xLDUifX0',
  steps: [
    // 1
    { hint: "No simple step is left. These two cells are joined.",
      set: [[1,1]] },
    // 2
    { hint: "No simple step is left. These two cells are joined.",
      set: [[2,1]] },
    // 3
    { hint: "No simple step is left. These two cells are joined.",
      set: [[4,1]] },
    // 4
    { hint: "No simple step is left. These two cells are joined.",
      set: [[6,1]] },
    // 5
    { hint: "No simple step is left. These two cells are joined.",
      set: [[10,1]] },
    // 6
    { hint: "No simple step is left. These two cells are joined.",
      set: [[11,1]] },
    // 7
    { hint: "No simple step is left. These two cells are joined.",
      set: [[13,1]] },
    // 8
    { hint: "No simple step is left. These two cells are joined.",
      set: [[15,1]] },
    // 9
    { hint: "No simple step is left. These two cells are joined.",
      set: [[20,1]] },
    // 10
    { hint: "No simple step is left. These two cells are joined.",
      set: [[22,1]] },
    // 11
    { hint: "No simple step is left. These two cells are joined.",
      set: [[24,1]] },
    // 12
    { hint: "No simple step is left. These two cells are joined.",
      set: [[28,1]] },
    // 13
    { hint: "No simple step is left. These two cells are joined.",
      set: [[29,1]] },
    // 14
    { hint: "No simple step is left. These two cells are joined.",
      set: [[31,1]] },
    // 15
    { hint: "No simple step is left. These two cells are joined.",
      set: [[33,1]] },
    // 16
    { hint: "No simple step is left. These two cells are joined.",
      set: [[37,1]] },
    // 17
    { hint: "No simple step is left. These two cells are joined.",
      set: [[38,1]] },
    // 18
    { hint: "No simple step is left. These two cells are joined.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
