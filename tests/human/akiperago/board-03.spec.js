// Akiperago, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLj8uLi4uMi4uMi4uLi4_Li4yLi4uLj8uLi4yLi4uPy4uMy4uIn19',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[0,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[7,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 4
    { hint: "The island with 2 would grow too big.",
      set: [[15,2]] },
    // 5
    { hint: "The island with 2 would grow too big.",
      set: [[16,2]] },
    // 6
    { hint: "The island with 2 would grow too big.",
      set: [[20,2]] },
    // 7
    { hint: "The island with 2 would grow too big.",
      set: [[23,2]] },
    // 8
    { hint: "This cell would join islands with different numbers.",
      set: [[27,2]] },
    // 9
    { hint: "This cell would join islands with different numbers.",
      set: [[32,2]] },
    // 10
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 11
    { hint: "The island with 2 would grow too big.",
      set: [[5,2]] },
    // 12
    { hint: "The island with 2 would grow too big.",
      set: [[10,2]] },
    // 13
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 14
    { hint: "The island with 2 would grow too big.",
      set: [[2,2]] },
    // 15
    { hint: "The island with 2 would grow too big.",
      set: [[4,2]] },
    // 16
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 17
    { hint: "The island with 2 would grow too big.",
      set: [[13,2]] },
    // 18
    { hint: "The island with 2 would grow too big.",
      set: [[18,2]] },
    // 19
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 20
    { hint: "The island with 2 would grow too big.",
      set: [[19,2]] },
    // 21
    { hint: "The island with 2 would grow too big.",
      set: [[24,2]] },
    // 22
    { hint: "The island with 2 would grow too big.",
      set: [[31,2]] },
    // 23
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 24
    { hint: "The island with 3 would grow too big.",
      set: [[28,2]] },
    // 25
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
