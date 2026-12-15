// Endorain, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('endorain', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZW5kb3JhaW4iLCJkIjp7Im4iOjYsImciOiIwMzAzMDEwMTA1MDUwMzAzMDIwMDA1MDUwMzAzMDIwNjA2MDUwMzAzMDQwNjA2MDUwMzAzMDQwNjA2MDUwMzA0MDQwNDA0MDUiLCJjIjoiLTEsMiwxLC0xLDQsLTEsNiJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. These two cells are joined.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is left. These two cells are joined.",
      set: [[2,1]] },
    // 3
    { hint: "No simple step is left. These two cells are joined.",
      set: [[6,1]] },
    // 4
    { hint: "No simple step is left. These two cells are joined.",
      set: [[8,1]] },
    // 5
    { hint: "No simple step is left. These two cells are joined.",
      set: [[11,1]] },
    // 6
    { hint: "No simple step is left. These two cells are joined.",
      set: [[13,1]] },
    // 7
    { hint: "No simple step is left. These two cells are joined.",
      set: [[17,1]] },
    // 8
    { hint: "No simple step is left. These two cells are joined.",
      set: [[19,1]] },
    // 9
    { hint: "No simple step is left. These two cells are joined.",
      set: [[22,1]] },
    // 10
    { hint: "No simple step is left. These two cells are joined.",
      set: [[24,1]] },
    // 11
    { hint: "No simple step is left. These two cells are joined.",
      set: [[26,1]] },
    // 12
    { hint: "No simple step is left. These two cells are joined.",
      set: [[30,1]] },
    // 13
    { hint: "No simple step is left. These two cells are joined.",
      set: [[33,1]] },
    // 14
    { hint: "No simple step is left. These two cells are joined.",
      set: [[35,1]] },
    // 15
    { hint: "No simple step is left. These two cells are joined.",
      set: [[37,1]] },
    // 16
    { hint: "No simple step is left. These two cells are joined.",
      set: [[41,1]] },
    // 17
    { hint: "No simple step is left. These two cells are joined.",
      set: [[44,1]] },
    // 18
    { hint: "No simple step is left. These two cells are joined.",
      set: [[46,1]] },
    // 19
    { hint: "No simple step is left. These two cells are joined.",
      set: [[51,1]] },
    // 20
    { hint: "No simple step is left. These two cells are joined.",
      set: [[52,1]] },
    // 21
    { hint: "No simple step is left. These two cells are joined.",
      set: [[55,1]] },
    // 22
    { hint: "No simple step is left. These two cells are joined.",
      set: [[56,1]] },
    // 23
    { hint: "No simple step is left. These two cells are joined.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
