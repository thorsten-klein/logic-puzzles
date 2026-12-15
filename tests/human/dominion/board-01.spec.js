// Dominion, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi5CLkEuLi4uLkMuLkQuLi4uLkUuLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 3
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[15,1]] },
    // 4
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[16,2]] },
    // 5
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 6
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[22,1]] },
    // 7
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[17,2],[23,2]] },
    // 8
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose B1 is a white cell.\nThen C2 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen C1, C3 and D2 are white cells, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 10
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[2,2]] },
    // 11
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[7,2]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 13
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[13,1]] },
    // 14
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[8,2],[18,2]] },
    // 15
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 16
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[4,1]] },
    // 17
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 18
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
