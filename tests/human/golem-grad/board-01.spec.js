// Golem Grad, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('golem-grad', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ29sZW0tZ3JhZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi4uLi4uLi41Li4uLi4uLi4uLi4uLjIiLCJvIjoiMDAwMTAwMDEwMTAxMDEwMTAxMDExMTAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 2
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 4
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 5
    { hint: "Suppose D5 is a shaded cell.\nThen D4 is a white cell, since no 2×2 block may be all shaded.\nThen E3 is a shaded cell, since a snake end needs a shaded neighbour.\nThen D2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 6
    { hint: "Suppose E3 is a shaded cell.\nThen D2 and D4 are white cells, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 7
    { hint: "A snake end needs a shaded neighbour.",
      set: [[18,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 9
    { hint: "A snake end needs a shaded neighbour.",
      set: [[6,1]] },
    // 10
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 11
    { hint: "Suppose E1 is a shaded cell.\nThen D2 is a white cell, since no 2×2 block may be all shaded.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 12
    { hint: "A snake end needs a shaded neighbour.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
