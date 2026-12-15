// Arrows, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo4LCJnIjoiMiw0LDUsMywzLDMsMyw2LDEsMiwzLDQsMiwyLDIsNCwyLDEsMiwzLDQsMiwyLDUsMiwxLDAsMSwyLDMsMiwzLDUsNCwzLDIsMyw1LDUsNywxLDQsMywyLDIsMiw1LDUsMywxLDQsNCwyLDMsMSw1LDAsMiwxLDMsNCwwLDAsMyJ9fQ',
  steps: [
    // 1
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[0,3]] },
    // 2
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,3]] },
    // 3
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,7]] },
    // 4
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[16,0]] },
    // 5
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[17,1]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[18,7]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[19,7]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[23,1]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[24,1]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,4]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[25,2]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,7]] },
    // 13
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[20,1]] },
    // 14
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[22,1]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[31,2]] },
    // 16
    { hint: "No simple step is left. This arrow points here.",
      set: [[1,3]] },
    // 17
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,6]] },
    // 18
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[2,3]] },
    // 19
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[4,3]] },
    // 20
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,5]] },
    // 21
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[3,5]] },
    // 22
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,5]] },
    // 23
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,6]] },
    // 24
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,6]] },
    // 25
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[26,3]] },
    // 26
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[21,1]] },
    // 27
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,6]] },
    // 28
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[27,2]] },
    // 29
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[28,3]] },
    // 30
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[29,3]] },
    // 31
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[30,2]] },
    // 32
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
