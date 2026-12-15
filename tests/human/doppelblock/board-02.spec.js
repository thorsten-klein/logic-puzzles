// Doppelblock, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjYsImMiOiI2LDYsMSwyLDAsNSwtMSwtMSwtMSwzLDcsLTEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one cell.",
      set: [[0,4]] },
    // 2
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[6,5]] },
    // 3
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[30,5]] },
    // 4
    { hint: "No simple step is left. Here is one cell.",
      set: [[1,5]] },
    // 5
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[25,5]] },
    // 6
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[31,4]] },
    // 7
    { hint: "No simple step is left. Here is one cell.",
      set: [[2,2]] },
    // 8
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[3,5]] },
    // 9
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[4,1]] },
    // 10
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[5,3]] },
    // 11
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[7,1]] },
    // 12
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[8,3]] },
    // 13
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[9,2]] },
    // 14
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[10,4]] },
    // 15
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[11,5]] },
    // 16
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[12,2]] },
    // 17
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[13,3]] },
    // 18
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[14,4]] },
    // 19
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[15,5]] },
    // 20
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[16,5]] },
    // 21
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[17,1]] },
    // 22
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[18,1]] },
    // 23
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[19,2]] },
    // 24
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[20,5]] },
    // 25
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[21,3]] },
    // 26
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[22,5]] },
    // 27
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[23,4]] },
    // 28
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[24,3]] },
    // 29
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[26,1]] },
    // 30
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[27,4]] },
    // 31
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[28,2]] },
    // 32
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[29,5]] },
    // 33
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[32,5]] },
    // 34
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[33,1]] },
    // 35
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[34,3]] },
    // 36
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
