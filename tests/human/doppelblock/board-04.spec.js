// Doppelblock, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjcsImMiOiIxLC0xLDQsMyw3LDgsLTEsMCw4LC0xLDUsNiwzLDkifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one cell.",
      set: [[0,6]] },
    // 2
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[1,6]] },
    // 3
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[7,1]] },
    // 4
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[14,6]] },
    // 5
    { hint: "No simple step is left. Here is one cell.",
      set: [[2,2]] },
    // 6
    { hint: "No simple step is left. Here is one cell.",
      set: [[3,3]] },
    // 7
    { hint: "No simple step is left. Here is one cell.",
      set: [[4,1]] },
    // 8
    { hint: "No simple step is left. Here is one cell.",
      set: [[5,4]] },
    // 9
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[6,5]] },
    // 10
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[8,2]] },
    // 11
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[9,6]] },
    // 12
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[10,5]] },
    // 13
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[11,3]] },
    // 14
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[12,6]] },
    // 15
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[13,4]] },
    // 16
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[15,5]] },
    // 17
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[16,1]] },
    // 18
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[17,6]] },
    // 19
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[18,4]] },
    // 20
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[19,3]] },
    // 21
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[20,2]] },
    // 22
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[21,4]] },
    // 23
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[22,1]] },
    // 24
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[23,3]] },
    // 25
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[24,2]] },
    // 26
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[25,6]] },
    // 27
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[26,5]] },
    // 28
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[27,6]] },
    // 29
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[28,2]] },
    // 30
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[29,4]] },
    // 31
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[30,6]] },
    // 32
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[31,1]] },
    // 33
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[32,5]] },
    // 34
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[33,6]] },
    // 35
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[34,3]] },
    // 36
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[35,5]] },
    // 37
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[36,3]] },
    // 38
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[37,4]] },
    // 39
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[38,6]] },
    // 40
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[39,2]] },
    // 41
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[40,1]] },
    // 42
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[41,6]] },
    // 43
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[42,3]] },
    // 44
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[43,6]] },
    // 45
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[44,5]] },
    // 46
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[45,4]] },
    // 47
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[46,6]] },
    // 48
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[47,2]] },
    // 49
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
