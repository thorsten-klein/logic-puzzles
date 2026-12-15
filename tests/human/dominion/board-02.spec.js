// Dominion, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjYsImMiOjYsImciOiIuLkEuLi4uQy4uLi4uLi4uLi4uLkIuLkIuRC4uLi4uLkUuRS4ifX0',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[0,1]] },
    // 3
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 6
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 7
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[27,1]] },
    // 8
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[21,2],[33,2],[28,2]] },
    // 9
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 10
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[16,1]] },
    // 11
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[10,2],[15,2],[17,2]] },
    // 12
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 13
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[35,1]] },
    // 14
    { hint: "Suppose B6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 15
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[30,1]] },
    // 16
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[24,2]] },
    // 17
    { hint: "Suppose D2 is a shaded cell.\nThen C3 and D1 are white cells, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 18
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[14,1]] },
    // 19
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[13,2]] },
    // 20
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[18,1]] },
    // 21
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[12,2]] },
    // 22
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 23
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
