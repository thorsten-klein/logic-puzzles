// Akiperago, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiNC4uLi4uLi4uPy4uLi4yLi4uLi4uLj8uLi4yLi4yLi4uPy4uIn19',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[15,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[20,2]] },
    // 4
    { hint: "The island with 2 would grow too big.",
      set: [[23,2]] },
    // 5
    { hint: "The island with 2 would grow too big.",
      set: [[27,2]] },
    // 6
    { hint: "The island with 2 would grow too big.",
      set: [[28,2]] },
    // 7
    { hint: "The island with 2 would grow too big.",
      set: [[32,2]] },
    // 8
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 9
    { hint: "The island with 2 would grow too big.",
      set: [[7,2]] },
    // 10
    { hint: "The island with 2 would grow too big.",
      set: [[12,2]] },
    // 11
    { hint: "The island with 2 would grow too big.",
      set: [[19,2]] },
    // 12
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 13
    { hint: "The island with 2 would grow too big.",
      set: [[24,2]] },
    // 14
    { hint: "The island with 2 would grow too big.",
      set: [[31,2]] },
    // 15
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 16
    { hint: "The island with 2 would grow too big.",
      set: [[34,2]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 19
    { hint: "The island with 4 would grow too big.",
      set: [[3,2]] },
    // 20
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 22
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
