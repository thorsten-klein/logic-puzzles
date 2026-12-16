// Akiperago, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiPy4uLi4uLjEuLi4uLi4zMi4uNC4uLi4uMSJ9fQ',
  steps: [
    // 1
    { hint: "The island with 1 would grow too big.",
      set: [[2,2]] },
    // 2
    { hint: "The island with 1 would grow too big.",
      set: [[6,2]] },
    // 3
    { hint: "The island with 1 would grow too big.",
      set: [[8,2]] },
    // 4
    { hint: "The island with 1 would grow too big.",
      set: [[12,2]] },
    // 5
    { hint: "This cell would join islands with different numbers.",
      set: [[13,2]] },
    // 6
    { hint: "This cell would join islands with different numbers.",
      set: [[19,2]] },
    // 7
    { hint: "This cell would join islands with different numbers.",
      set: [[23,2]] },
    // 8
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 9
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 10
    { hint: "The island with 3 would grow too big.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 12
    { hint: "This cell would join islands with different numbers.",
      set: [[16,2]] },
    // 13
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 14
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 15
    { hint: "This cell would join islands with different numbers.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 17
    { hint: "The island with 2 would grow too big.",
      set: [[5,2]] },
    // 18
    { hint: "The island with 2 would grow too big.",
      set: [[11,2]] },
    // 19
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
