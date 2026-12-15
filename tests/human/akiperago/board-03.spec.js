// Akiperago, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLjQuLi4uLi4uLi4yLjMuLi4uLi4uMi4uMS4uLi4xLi4uMy4uIn19',
  steps: [
    // 1
    { hint: "This cell would join islands with different numbers.",
      set: [[7,2]] },
    // 2
    { hint: "The island with 1 would grow too big.",
      set: [[18,2]] },
    // 3
    { hint: "The island with 1 would grow too big.",
      set: [[23,2]] },
    // 4
    { hint: "The island with 1 would grow too big.",
      set: [[25,2]] },
    // 5
    { hint: "This cell would join islands with different numbers.",
      set: [[27,2]] },
    // 6
    { hint: "The island with 1 would grow too big.",
      set: [[28,2]] },
    // 7
    { hint: "The island with 1 would grow too big.",
      set: [[30,2]] },
    // 8
    { hint: "The island with 1 would grow too big.",
      set: [[35,2]] },
    // 9
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 12
    { hint: "The island with 4 would grow too big.",
      set: [[0,2]] },
    // 13
    { hint: "The island with 4 would grow too big.",
      set: [[4,2]] },
    // 14
    { hint: "The island with 4 would grow too big.",
      set: [[9,2]] },
    // 15
    { hint: "This cell would join islands with different numbers.",
      set: [[14,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 17
    { hint: "The island with 2 would grow too big.",
      set: [[5,2]] },
    // 18
    { hint: "The island with 2 would grow too big.",
      set: [[16,2]] },
    // 19
    { hint: "The island with 2 would grow too big.",
      set: [[17,2]] },
    // 20
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 22
    { hint: "The island with 3 would grow too big.",
      set: [[6,2]] },
    // 23
    { hint: "This cell would join islands with different numbers.",
      set: [[20,2]] },
    // 24
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
    // 25
    { hint: "The island with 2 would grow too big.",
      set: [[15,2]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[32,1]] },
    // 27
    { hint: "Suppose C5 is a shaded cell.\nThen B6 and E6 are white cells, since the island with 3 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 28
    { hint: "Suppose B6 is a shaded cell.\nThen E6 is a white cell, since the island with 3 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 29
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
