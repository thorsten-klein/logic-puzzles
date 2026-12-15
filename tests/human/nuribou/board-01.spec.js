// Nuribou, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uNi4uNS4uLjMuLi4uLi4uLi4uLi4uLjEifX0',
  steps: [
    // 1
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 2
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 3
    { hint: "Stripes are straight and never touch by a side.",
      set: [[18,2]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 7
    { hint: "Stripes are straight and never touch by a side.",
      set: [[1,2]] },
    // 8
    { hint: "Suppose A3 is a shaded cell.\nThen B3 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nThen C2 and B3 are white cells, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[12,2]] },
    // 10
    { hint: "Suppose C2 is a shaded cell.\nThen D2 and B3 are white cells, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 11
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 12
    { hint: "Stripes are straight and never touch by a side.",
      set: [[4,2]] },
    // 13
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 14
    { hint: "Suppose E3 is a shaded cell.\nThen D3 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 17
    { hint: "Stripes are straight and never touch by a side.",
      set: [[17,2]] },
    // 18
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
