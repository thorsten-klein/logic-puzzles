// Akiperago, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMi4_Li4uLi4uMi4zLjEuLi4uLi4uLi4xLi4xLjIuLjIuLi4uIn19',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[1,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[3,2]] },
    // 3
    { hint: "The island with 1 would grow too big.",
      set: [[7,2]] },
    // 4
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 5
    { hint: "This cell would join islands with different numbers.",
      set: [[10,2]] },
    // 6
    { hint: "The island with 1 would grow too big.",
      set: [[12,2]] },
    // 7
    { hint: "The island with 1 would grow too big.",
      set: [[14,2]] },
    // 8
    { hint: "This cell would join islands with different numbers.",
      set: [[17,2]] },
    // 9
    { hint: "The island with 1 would grow too big.",
      set: [[19,2]] },
    // 10
    { hint: "The island with 1 would grow too big.",
      set: [[20,2]] },
    // 11
    { hint: "This cell would join islands with different numbers.",
      set: [[22,2]] },
    // 12
    { hint: "This cell would join islands with different numbers.",
      set: [[25,2]] },
    // 13
    { hint: "This cell would join islands with different numbers.",
      set: [[27,2]] },
    // 14
    { hint: "This cell would join islands with different numbers.",
      set: [[29,2]] },
    // 15
    { hint: "This cell would join islands with different numbers.",
      set: [[32,2]] },
    // 16
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 17
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 18
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 19
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 20
    { hint: "The island with 2 would grow too big.",
      set: [[16,2]] },
    // 21
    { hint: "The island with 2 would grow too big.",
      set: [[21,2]] },
    // 22
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[30,1]] },
    // 23
    { hint: "The island with 2 would grow too big.",
      set: [[24,2]] },
    // 24
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
