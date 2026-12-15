// Arrows, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo2LCJnIjoiNCwzLDEsMiwzLDIsMywwLDEsMiwxLDMsMywyLDIsMyw0LDMsMywzLDIsNCw0LDQsNCwyLDQsNCw0LDMsMywzLDIsNCwyLDEifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This arrow points here.",
      set: [[0,4]] },
    // 2
    { hint: "No simple step is left. This arrow points here.",
      set: [[1,5]] },
    // 3
    { hint: "No simple step is left. This arrow points here.",
      set: [[2,5]] },
    // 4
    { hint: "No simple step is left. This arrow points here.",
      set: [[3,4]] },
    // 5
    { hint: "No simple step is left. This arrow points here.",
      set: [[4,4]] },
    // 6
    { hint: "No simple step is left. This arrow points here.",
      set: [[5,4]] },
    // 7
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,7]] },
    // 8
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,7]] },
    // 9
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[9,6]] },
    // 10
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,7]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[17,1]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[18,1]] },
    // 13
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,6]] },
    // 14
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,7]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[19,3]] },
    // 16
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[20,3]] },
    // 17
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,1]] },
    // 18
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[21,2]] },
    // 19
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[22,1]] },
    // 20
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[23,2]] },
    // 21
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[6,5]] },
    // 22
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[7,5]] },
    // 23
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[8,5]] },
    // 24
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[16,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
