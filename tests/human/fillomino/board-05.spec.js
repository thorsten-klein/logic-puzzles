// Fillomino, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fillomino', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZmlsbG9taW5vIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDAyMDAwMjAwNTA1MDEwMzIwNDE1MDUwNTAwMDAzMzUyMDUwNDQwMDAwNDA0MDAwMDAwNTUzMjA1NDAwMDAyMyJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[1,5]] },
    // 2
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[0,1]] },
    // 3
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[3,2]] },
    // 4
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[4,5]] },
    // 5
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[5,2]] },
    // 6
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[7,3]] },
    // 7
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[8,2]] },
    // 8
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[10,4]] },
    // 9
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[12,5]] },
    // 10
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[14,3]] },
    // 11
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[17,5]] },
    // 12
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[21,3]] },
    // 13
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[23,5]] },
    // 14
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[25,5]] },
    // 15
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[26,4]] },
    // 16
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[27,4]] },
    // 17
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[28,5]] },
    // 18
    { hint: "No simple step is left. This cell belongs to a region of 2.",
      set: [[33,2]] },
    // 19
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[35,5]] },
    // 20
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[38,5]] },
    // 21
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[39,5]] },
    // 22
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[40,5]] },
    // 23
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[41,5]] },
    // 24
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[43,5]] },
    // 25
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[45,4]] },
    // 26
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[46,1]] },
    // 27
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[47,3]] },
    // 28
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[48,5]] },
    // 29
    { hint: "No simple step is left. This cell belongs to a region of 5.",
      set: [[49,5]] },
    // 30
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[50,4]] },
    // 31
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[55,3]] },
    // 32
    { hint: "No simple step is left. This cell belongs to a region of 4.",
      set: [[58,4]] },
    // 33
    { hint: "No simple step is left. This cell belongs to a region of 1.",
      set: [[59,1]] },
    // 34
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[60,3]] },
    // 35
    { hint: "No simple step is left. This cell belongs to a region of 3.",
      set: [[61,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
