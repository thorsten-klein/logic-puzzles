// Golem Grad, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii5hLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjMuLi4uLi4uLiIsIm8iOiIxMDAwMDAxMTAwMDAwMDExMDEwMDAwMDAwMDEwMTAxMTAxMTAifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 2
    { hint: "Suppose D4 is a shaded cell.\nThen C4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[21,2]] },
    // 3
    { hint: "Suppose F6 is a shaded cell.\nThen F5 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[18,1]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 10
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 11
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 13
    { hint: "A snake end needs a shaded neighbour.",
      set: [[32,1]] },
    // 14
    { hint: "Suppose F5 is a shaded cell.\nThen F4 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
