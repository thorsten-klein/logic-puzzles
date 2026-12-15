// Arrows, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo4LCJnIjoiMSw1LDIsNCwyLDEsNSwzLDMsMCw0LDEsMSwyLDEsNSwxLDMsMCwyLDIsMSw0LDIsNSwzLDMsMyw0LDUsNSw0LDAsMSwyLDEsMiwzLDIsMiwyLDIsMiw0LDMsMSw0LDUsMiwxLDIsMiwxLDEsMywzLDIsMywyLDAsMSwzLDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[0,3]] },
    // 2
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[3,3]] },
    // 3
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,7]] },
    // 4
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,7]] },
    // 5
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[21,7]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[23,1]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[24,1]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,3]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,4]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,5]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[16,7]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[18,7]] },
    // 13
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[19,1]] },
    // 14
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[20,7]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[25,3]] },
    // 16
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[26,2]] },
    // 17
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,7]] },
    // 18
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[2,5]] },
    // 19
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[27,1]] },
    // 20
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[28,2]] },
    // 21
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[29,1]] },
    // 22
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[31,2]] },
    // 23
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[1,3]] },
    // 24
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[4,5]] },
    // 25
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,5]] },
    // 26
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,6]] },
    // 27
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,5]] },
    // 28
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[30,3]] },
    // 29
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[17,0]] },
    // 30
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,3]] },
    // 31
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,5]] },
    // 32
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[22,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
