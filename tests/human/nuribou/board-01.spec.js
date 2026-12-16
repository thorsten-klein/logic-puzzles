// Nuribou, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nuribou', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaWJvdSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi42Li4uLi4uLi4uNDEuLi4uLjQuLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 3
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 4
    { hint: "Stripes are straight and never touch by a side.",
      set: [[11,2]] },
    // 5
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[20,1]] },
    // 6
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 7
    { hint: "Stripes are straight and never touch by a side.",
      set: [[12,2]] },
    // 8
    { hint: "Stripes are straight and never touch by a side.",
      set: [[22,2]] },
    // 9
    { hint: "Suppose D1 is a shaded cell.\nThen D2 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 10
    { hint: "Suppose D5 is a shaded cell.\nThen D4 is a white cell, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nThen D2 and D4 are white cells, since stripes are straight and never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 13
    { hint: "Stripes are straight and never touch by a side.",
      set: [[5,2]] },
    // 14
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
    // 15
    { hint: "Stripes are straight and never touch by a side.",
      set: [[1,2],[2,2]] },
    // 16
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 17
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 18
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[18,1]] },
    // 19
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
