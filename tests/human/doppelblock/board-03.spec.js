// Doppelblock, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjYsImMiOiItMSwwLDMsOCwyLDIsLTEsMywxLC0xLDAsLTEifX0',
  steps: [
    // 1
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[14,5]] },
    // 2
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[23,5]] },
    // 3
    { hint: "No simple step is left. Here is one cell.",
      set: [[0,2]] },
    // 4
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[1,5]] },
    // 5
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[2,4]] },
    // 6
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[3,5]] },
    // 7
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[4,3]] },
    // 8
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[5,1]] },
    // 9
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[6,4]] },
    // 10
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[7,5]] },
    // 11
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[8,2]] },
    // 12
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[9,1]] },
    // 13
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[10,5]] },
    // 14
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[11,3]] },
    // 15
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[12,5]] },
    // 16
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[13,1]] },
    // 17
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[15,3]] },
    // 18
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[16,2]] },
    // 19
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[17,4]] },
    // 20
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[18,1]] },
    // 21
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[19,2]] },
    // 22
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[20,3]] },
    // 23
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[21,4]] },
    // 24
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[22,5]] },
    // 25
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[24,3]] },
    // 26
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[25,4]] },
    // 27
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[26,5]] },
    // 28
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[27,5]] },
    // 29
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[28,1]] },
    // 30
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[29,2]] },
    // 31
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[30,5]] },
    // 32
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[31,3]] },
    // 33
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[32,1]] },
    // 34
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[33,2]] },
    // 35
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[34,4]] },
    // 36
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[35,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
