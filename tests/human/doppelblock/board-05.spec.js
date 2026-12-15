// Doppelblock, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjcsImMiOiItMSwtMSw4LDIsMTAsNCwxMiwxMCw4LDEwLC0xLDEsMTIsLTEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one cell.",
      set: [[0,1]] },
    // 2
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[1,4]] },
    // 3
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[2,6]] },
    // 4
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[6,6]] },
    // 5
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[35,3]] },
    // 6
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[36,6]] },
    // 7
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[41,6]] },
    // 8
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[46,6]] },
    // 9
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[48,3]] },
    // 10
    { hint: "No simple step is left. Here is one cell.",
      set: [[3,3]] },
    // 11
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[4,5]] },
    // 12
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[5,2]] },
    // 13
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[7,6]] },
    // 14
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[8,2]] },
    // 15
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[9,5]] },
    // 16
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[10,1]] },
    // 17
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[11,6]] },
    // 18
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[12,3]] },
    // 19
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[13,4]] },
    // 20
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[14,6]] },
    // 21
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[15,1]] },
    // 22
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[16,3]] },
    // 23
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[17,4]] },
    // 24
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[18,2]] },
    // 25
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[19,6]] },
    // 26
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[20,5]] },
    // 27
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[21,2]] },
    // 28
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[22,6]] },
    // 29
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[23,6]] },
    // 30
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[24,5]] },
    // 31
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[25,3]] },
    // 32
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[26,4]] },
    // 33
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[27,1]] },
    // 34
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[28,5]] },
    // 35
    { hint: "Only 3 fits here. Its row, its column and the sums rule out the rest.",
      set: [[29,3]] },
    // 36
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[30,4]] },
    // 37
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[31,6]] },
    // 38
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[32,1]] },
    // 39
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[33,6]] },
    // 40
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[34,2]] },
    // 41
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[37,1]] },
    // 42
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[38,2]] },
    // 43
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[39,4]] },
    // 44
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[40,5]] },
    // 45
    { hint: "Only 4 fits here. Its row, its column and the sums rule out the rest.",
      set: [[42,4]] },
    // 46
    { hint: "Only 5 fits here. Its row, its column and the sums rule out the rest.",
      set: [[43,5]] },
    // 47
    { hint: "Only 2 fits here. Its row, its column and the sums rule out the rest.",
      set: [[44,2]] },
    // 48
    { hint: "This cell must be black. Its row, its column and the sums leave nothing else.",
      set: [[45,6]] },
    // 49
    { hint: "Only 1 fits here. Its row, its column and the sums rule out the rest.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
