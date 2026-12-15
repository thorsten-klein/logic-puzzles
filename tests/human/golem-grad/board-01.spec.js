// Golem Grad, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi4uLi4uLi4uNC4uLi4uLjEuLi4uLi4iLCJvIjoiMDExMTAwMDAwMTAwMDEwMTExMDAwMTAxMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[20,2]] },
    // 2
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 3
    { hint: "A snake end needs a shaded neighbour.",
      set: [[24,1]] },
    // 4
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 8
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 10
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
