// Nuribou, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4uMS4uZC4yLi4uLi4uLi4uLi4uLi4uLi4uLi41Li4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 3
    { hint: "Stripes are straight and never touch by a side.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 5
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 6
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 7
    { hint: "Stripes are straight and never touch by a side.",
      set: [[14,2]] },
    // 8
    { hint: "Stripes are straight and never touch by a side.",
      set: [[16,2]] },
    // 9
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 10
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 11
    { hint: "Stripes are straight and never touch by a side.",
      set: [[21,2]] },
    // 12
    { hint: "Stripes are straight and never touch by a side.",
      set: [[23,2]] },
    // 13
    { hint: "Suppose F5 is a shaded cell.\nThen E5 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 16
    { hint: "Stripes are straight and never touch by a side.",
      set: [[1,2],[7,2]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 18
    { hint: "Stripes are straight and never touch by a side.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose A4 is a shaded cell.\nThen B4 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 20
    { hint: "Suppose C4 is a shaded cell.\nThen B4 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 22
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 23
    { hint: "Stripes are straight and never touch by a side.",
      set: [[24,2]] },
    // 24
    { hint: "Stripes are straight and never touch by a side.",
      set: [[26,2]] },
    // 25
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 26
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 27
    { hint: "Suppose D5 is a shaded cell.\nThen E5 and D6 are white cells, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 28
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[33,1]] },
    // 29
    { hint: "Suppose E5 is a shaded cell.\nThen E6 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 30
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 31
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
