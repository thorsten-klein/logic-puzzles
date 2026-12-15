// Akiperago, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uMi4uLj8uLjMuLi4uLi4yLi4uLi40LiJ9fQ',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[2,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[12,2]] },
    // 4
    { hint: "This cell would join islands with different numbers.",
      set: [[18,2]] },
    // 5
    { hint: "This cell would join islands with different numbers.",
      set: [[22,2]] },
    // 6
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 7
    { hint: "The island with 2 would grow too big.",
      set: [[9,2]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 9
    { hint: "This cell would join islands with different numbers.",
      set: [[11,2]] },
    // 10
    { hint: "This cell would join islands with different numbers.",
      set: [[15,2]] },
    // 11
    { hint: "The island with 2 would grow too big.",
      set: [[21,2]] },
    // 12
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 13
    { hint: "The island with 3 would grow too big.",
      set: [[6,2]] },
    // 14
    { hint: "Suppose A1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 15
    { hint: "The island with 3 would grow too big.",
      set: [[1,2]] },
    // 16
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[24,1]] },
    // 17
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 18
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 19
    { hint: "The island with 4 would grow too big.",
      set: [[13,2]] },
    // 20
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
