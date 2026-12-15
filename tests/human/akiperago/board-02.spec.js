// Akiperago, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('akiperago', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYWtpcGVyYWdvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMi4uMi4uLi4uPy4uLi4uLi4uLjIuLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "The island with 2 would grow too big.",
      set: [[4,2]] },
    // 2
    { hint: "The island with 2 would grow too big.",
      set: [[8,2]] },
    // 3
    { hint: "The island with 2 would grow too big.",
      set: [[14,2]] },
    // 4
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 5
    { hint: "The island with 2 would grow too big.",
      set: [[1,2]] },
    // 6
    { hint: "The island with 2 would grow too big.",
      set: [[7,2]] },
    // 7
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 8
    { hint: "The island with 2 would grow too big.",
      set: [[6,2]] },
    // 9
    { hint: "The island with 2 would grow too big.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose D5 is a shaded cell.\nThen D4 and E5 are white cells, since the island with 2 would grow too big.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[18,1]] },
    // 13
    { hint: "The island with 2 would grow too big.",
      set: [[13,2]] },
    // 14
    { hint: "The island with 2 would grow too big.",
      set: [[17,2]] },
    // 15
    { hint: "The island with 2 would grow too big.",
      set: [[24,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
