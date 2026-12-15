// Fillomino, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDAwNDAwMjUyNDUwMDEwMzAwMzU0MDAzMDAwMDAwMDAxMDAzMDA1MDAyMTQwMjE1MCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[0,5]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[1,2]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[2,4]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[4,4]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[5,2]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[11,5]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[12,5]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[14,5]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[16,3]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[17,5]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[21,5]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[22,5]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[24,1]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[25,3]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[26,3]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[27,4]] },
    // 17
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[28,3]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[29,3]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[30,4]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[31,5]] },
    // 21
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[33,4]] },
    // 22
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[34,4]] },
    // 23
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[36,4]] },
    // 24
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[37,4]] },
    // 25
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[39,5]] },
    // 26
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[40,5]] },
    // 27
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[44,2]] },
    // 28
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
