// Arrows, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrows', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3dzIiwiZCI6eyJuIjo3LCJnIjoiMyw1LDUsMywzLDMsMywyLDQsMywzLDMsMCwyLDQsMywzLDMsMSwyLDEsMiw1LDMsMCwyLDEsNCw1LDUsMywyLDEsNCw0LDIsMywyLDEsMiwxLDQsMiwzLDMsMywzLDMsMiJ9fQ',
  steps: [
    // 1
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[3,5]] },
    // 2
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[10,5]] },
    // 3
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[17,7]] },
    // 4
    { hint: "No simple step is left. This arrow points here.",
      set: [[0,3]] },
    // 5
    { hint: "No simple step is left. This arrow points here.",
      set: [[1,4]] },
    // 6
    { hint: "No simple step is left. This arrow points here.",
      set: [[2,3]] },
    // 7
    { hint: "No simple step is left. This arrow points here.",
      set: [[4,3]] },
    // 8
    { hint: "No simple step is left. This arrow points here.",
      set: [[5,5]] },
    // 9
    { hint: "No simple step is left. This arrow points here.",
      set: [[6,5]] },
    // 10
    { hint: "No simple step is left. This arrow points here.",
      set: [[7,6]] },
    // 11
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[21,2]] },
    // 12
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[27,3]] },
    // 13
    { hint: "No simple step is left. This arrow points here.",
      set: [[8,7]] },
    // 14
    { hint: "No simple step is left. This arrow points here.",
      set: [[9,5]] },
    // 15
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[14,0]] },
    // 16
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[12,7]] },
    // 17
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[13,7]] },
    // 18
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[15,7]] },
    // 19
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[20,0]] },
    // 20
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[18,0]] },
    // 21
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[19,0]] },
    // 22
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[22,1]] },
    // 23
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[23,2]] },
    // 24
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[24,1]] },
    // 25
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[25,3]] },
    // 26
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[16,1]] },
    // 27
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[11,7]] },
    // 28
    { hint: "Every other direction would hit a number that already has all its arrows.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
