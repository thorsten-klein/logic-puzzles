// Nuribou, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4yLmQuLi4uLi4uLi4uMy4uLi4uLi4uLi4uLi4xLi4xLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 2
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 3
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[30,1]] },
    // 4
    { hint: "Stripes are straight and never touch by a side.",
      set: [[24,2]] },
    // 5
    { hint: "Suppose C6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 6
    { hint: "Stripes are straight and never touch by a side.",
      set: [[26,2]] },
    // 7
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 8
    { hint: "Stripes are straight and never touch by a side.",
      set: [[18,2]] },
    // 9
    { hint: "Stripes are straight and never touch by a side.",
      set: [[20,2]] },
    // 10
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 11
    { hint: "Stripes are straight and never touch by a side.",
      set: [[27,2]] },
    // 12
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 13
    { hint: "Stripes are straight and never touch by a side.",
      set: [[12,2]] },
    // 14
    { hint: "Stripes are straight and never touch by a side.",
      set: [[14,2]] },
    // 15
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 16
    { hint: "Stripes are straight and never touch by a side.",
      set: [[29,2]] },
    // 17
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 18
    { hint: "Stripes are straight and never touch by a side.",
      set: [[21,2]] },
    // 19
    { hint: "Stripes are straight and never touch by a side.",
      set: [[23,2]] },
    // 20
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 21
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 22
    { hint: "Stripes are straight and never touch by a side.",
      set: [[10,2]] },
    // 23
    { hint: "Stripes are straight and never touch by a side.",
      set: [[15,2]] },
    // 24
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 25
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 26
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 27
    { hint: "Stripes are straight and never touch by a side.",
      set: [[2,2],[8,2]] },
    // 28
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 29
    { hint: "Suppose B2 is a shaded cell.\nThen B1 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 30
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
