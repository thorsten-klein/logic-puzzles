// Doppelblock, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjUsImMiOiIyLC0xLDQsLTEsNiwtMSwtMSwtMSwyLDMifX0',
  steps: [
    // 1
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[0,1]] },
    // 2
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[1,3]] },
    // 3
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[2,4]] },
    // 4
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[3,2]] },
    // 5
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[4,4]] },
    // 6
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[5,4]] },
    // 7
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[6,1]] },
    // 8
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[7,3]] },
    // 9
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[8,4]] },
    // 10
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[9,2]] },
    // 11
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[10,2]] },
    // 12
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[11,4]] },
    // 13
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[12,1]] },
    // 14
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[13,4]] },
    // 15
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[14,3]] },
    // 16
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[15,4]] },
    // 17
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[16,2]] },
    // 18
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[17,4]] },
    // 19
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[18,3]] },
    // 20
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[19,1]] },
    // 21
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[20,3]] },
    // 22
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[21,4]] },
    // 23
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[22,2]] },
    // 24
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[23,1]] },
    // 25
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
