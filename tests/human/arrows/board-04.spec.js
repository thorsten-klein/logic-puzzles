// Arrows, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo3LCJnIjoiMyw1LDMsMiwzLDMsNSwzLDEsMCwxLDAsMSw0LDIsMSwwLDAsMSwxLDQsMywzLDEsMSwyLDMsNSwzLDQsMywzLDMsNCw3LDEsMSwyLDIsMiwyLDIsNSw0LDMsNSw1LDIsNSJ9fQ',
  steps: [
    // 1
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[0,4]] },
    // 2
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[2,5]] },
    // 3
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[4,3]] },
    // 4
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,4]] },
    // 5
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,6]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[18,1]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[20,1]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,3]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,6]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[21,2]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,6]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,0]] },
    // 13
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,5]] },
    // 14
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[16,7]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[22,3]] },
    // 16
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[23,2]] },
    // 17
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[17,1]] },
    // 18
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[25,1]] },
    // 19
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[27,2]] },
    // 20
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,5]] },
    // 21
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[26,3]] },
    // 22
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[3,3]] },
    // 23
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,1]] },
    // 24
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,7]] },
    // 25
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[1,4]] },
    // 26
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[19,7]] },
    // 27
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[24,2]] },
    // 28
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
