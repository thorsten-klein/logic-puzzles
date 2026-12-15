// Dominion, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uLkIuLkEuLi4uLi4uLi5DLi4uLi4uRC5FLkIuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 2
    { hint: "Suppose A5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 3
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[30,1]] },
    // 4
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[31,2]] },
    // 5
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 6
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 7
    { hint: "Suppose B3 is a white cell.\nThen C4 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow a rule is broken.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 8
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[7,2],[12,2],[14,2]] },
    // 9
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[20,2]] },
    // 10
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[32,1]] },
    // 11
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[33,2]] },
    // 12
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 13
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[0,1]] },
    // 14
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[1,2]] },
    // 15
    { hint: "Suppose D4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 16
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose D3 is a white cell.\nThen E4 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow a rule is broken.\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 18
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[9,2],[16,2]] },
    // 19
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[22,2]] },
    // 20
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[34,1]] },
    // 21
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[35,2]] },
    // 22
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 23
    { hint: "Suppose E1 is a white cell.\nThen F2 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen F3 is a white cell, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
