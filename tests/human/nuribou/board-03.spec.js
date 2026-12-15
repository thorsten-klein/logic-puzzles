// Nuribou, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4uODMuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjEuLjcuMyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 2
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 3
    { hint: "Stripes are straight and never touch by a side.",
      set: [[25,2]] },
    // 4
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 5
    { hint: "Suppose F5 is a shaded cell.\nThen E5 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 8
    { hint: "Stripes are straight and never touch by a side.",
      set: [[0,2]] },
    // 9
    { hint: "Stripes are straight and never touch by a side.",
      set: [[2,2],[8,2]] },
    // 10
    { hint: "Suppose A3 is a shaded cell.\nThen B3 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 11
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 12
    { hint: "Stripes are straight and never touch by a side.",
      set: [[14,2]] },
    // 13
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 14
    { hint: "Stripes are straight and never touch by a side.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose C6 is a shaded cell.\nThen C5 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[32,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 18
    { hint: "Suppose E1 is a shaded cell.\nThen D1 and E2 are white cells, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 19
    { hint: "Suppose E2 is a shaded cell.\nThen D1, D3, E3 and F3 are white cells, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[15,1]] },
    // 21
    { hint: "Stripes are straight and never touch by a side.",
      set: [[16,2]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[20,1]] },
    // 24
    { hint: "Stripes are straight and never touch by a side.",
      set: [[21,2]] },
    // 25
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 26
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 27
    { hint: "Stripes are straight and never touch by a side.",
      set: [[23,2]] },
    // 28
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
