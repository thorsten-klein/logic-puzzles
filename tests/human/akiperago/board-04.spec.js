// Akiperago, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4yLjEuPy4uLi4uLi4yLi4yLjMuLi4uLi4uMS4uLjEuLjIuIn19',
  steps: [
    // 1
    { hint: "This cell would join islands with different numbers.",
      set: [[3,2]] },
    // 2
    { hint: "The island with 1 would grow too big.",
      set: [[5,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 4
    { hint: "The island with 1 would grow too big.",
      set: [[10,2]] },
    // 5
    { hint: "This cell would join islands with different numbers.",
      set: [[13,2]] },
    // 6
    { hint: "This cell would join islands with different numbers.",
      set: [[20,2]] },
    // 7
    { hint: "The island with 1 would grow too big.",
      set: [[21,2]] },
    // 8
    { hint: "This cell would join islands with different numbers.",
      set: [[25,2]] },
    // 9
    { hint: "The island with 1 would grow too big.",
      set: [[26,2]] },
    // 10
    { hint: "This cell would join islands with different numbers.",
      set: [[28,2]] },
    // 11
    { hint: "The island with 1 would grow too big.",
      set: [[30,2]] },
    // 12
    { hint: "The island with 1 would grow too big.",
      set: [[32,2]] },
    // 13
    { hint: "This cell would join islands with different numbers.",
      set: [[33,2]] },
    // 14
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 15
    { hint: "The island with 2 would grow too big.",
      set: [[0,2]] },
    // 16
    { hint: "The island with 2 would grow too big.",
      set: [[7,2]] },
    // 17
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 18
    { hint: "The island with 2 would grow too big.",
      set: [[9,2]] },
    // 19
    { hint: "The island with 2 would grow too big.",
      set: [[16,2]] },
    // 20
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 21
    { hint: "The island with 3 would grow too big.",
      set: [[12,2]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 23
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 24
    { hint: "The island with 2 would grow too big.",
      set: [[29,2]] },
    // 25
    { hint: "Suppose F4 is a shaded cell.\nThen F2 and E4 are white cells, since the island with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 26
    { hint: "Suppose F2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
