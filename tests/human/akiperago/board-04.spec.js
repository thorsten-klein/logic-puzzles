// Akiperago, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4uLjMuLi4uLi4xLjIuMi4uLi4uLi4uMy4_Li4xLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "This cell would join islands with different numbers.",
      set: [[5,2]] },
    // 2
    { hint: "This cell would join islands with different numbers.",
      set: [[10,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[14,2]] },
    // 4
    { hint: "The island with 1 would grow too big.",
      set: [[17,2]] },
    // 5
    { hint: "The island with 1 would grow too big.",
      set: [[23,2]] },
    // 6
    { hint: "The island with 1 would grow too big.",
      set: [[28,2]] },
    // 7
    { hint: "The island with 1 would grow too big.",
      set: [[35,2]] },
    // 8
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 9
    { hint: "This cell would join islands with different numbers.",
      set: [[9,2]] },
    // 10
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 11
    { hint: "The island with 3 would grow too big.",
      set: [[1,2]] },
    // 12
    { hint: "The island with 3 would grow too big.",
      set: [[8,2]] },
    // 13
    { hint: "Suppose E4 is a shaded cell.\nThen E3 and D4 are white cells, since the island with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[16,1]] },
    // 15
    { hint: "The island with 2 would grow too big.",
      set: [[21,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 17
    { hint: "The island with 2 would grow too big.",
      set: [[7,2]] },
    // 18
    { hint: "The island with 2 would grow too big.",
      set: [[12,2]] },
    // 19
    { hint: "This cell would join islands with different numbers.",
      set: [[18,2]] },
    // 20
    { hint: "The island with 2 would grow too big.",
      set: [[20,2]] },
    // 21
    { hint: "This cell would join islands with different numbers.",
      set: [[25,2]] },
    // 22
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[30,1]] },
    // 23
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 24
    { hint: "The island with 3 would grow too big.",
      set: [[32,2]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[27,1]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[33,1]] },
    // 27
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
