// Akiperago, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLi4uPy4uLjIuLi4uLi4uLi4uLjIuMS4uLiJ9fQ',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[2,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 3
    { hint: "The island with 1 would grow too big.",
      set: [[16,2]] },
    // 4
    { hint: "The island with 1 would grow too big.",
      set: [[20,2]] },
    // 5
    { hint: "The island with 1 would grow too big.",
      set: [[22,2]] },
    // 6
    { hint: "Suppose B3 is a shaded cell.\nThen B2 and C3 are white cells, since the island with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[10,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 9
    { hint: "The island with 2 would grow too big.",
      set: [[6,2]] },
    // 10
    { hint: "The island with 2 would grow too big.",
      set: [[13,2]] },
    // 11
    { hint: "The island with 2 would grow too big.",
      set: [[17,2]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 13
    { hint: "The island with 2 would grow too big.",
      set: [[9,2]] },
    // 14
    { hint: "The island with 2 would grow too big.",
      set: [[18,2]] },
    // 15
    { hint: "The island with 2 would grow too big.",
      set: [[24,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[15,1]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
