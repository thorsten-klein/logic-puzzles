// Arrows, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo2LCJnIjoiNSw0LDQsNSwzLDQsNCwyLDIsMSwxLDIsNSwyLDAsMiwwLDIsNCwxLDEsMSwxLDIsMiwxLDEsMiwxLDIsNSwxLDIsNCwyLDQifX0',
  steps: [
    // 1
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[5,4]] },
    // 2
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,6]] },
    // 3
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[17,0]] },
    // 4
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[18,2]] },
    // 5
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[1,5]] },
    // 6
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,7]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[0,4]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,7]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[2,5]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,7]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,5]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,7]] },
    // 13
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,1]] },
    // 14
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,7]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[16,7]] },
    // 16
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[20,1]] },
    // 17
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[21,3]] },
    // 18
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,0]] },
    // 19
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[3,5]] },
    // 20
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[23,2]] },
    // 21
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[4,5]] },
    // 22
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[19,3]] },
    // 23
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[22,3]] },
    // 24
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
