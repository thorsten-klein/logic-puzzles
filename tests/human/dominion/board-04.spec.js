// Dominion, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjcsImMiOjcsImciOiIuLi4uQi4uLi5BLi4uQy4uLi4uLi4uLi5ELi5ELi4uLi4uLi5BLi4uLi5FLi4uLi5BIn19',
  steps: [
    // 1
    { hint: "Suppose G3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a shaded cell.",
      set: [[20,1]] },
    // 2
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[19,1]] },
    // 3
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[12,2],[26,2],[18,2]] },
    // 4
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 5
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[6,1]] },
    // 6
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[11,1]] },
    // 7
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[10,1]] },
    // 8
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[3,2],[17,2]] },
    // 9
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 10
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[1,1]] },
    // 11
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[8,2],[0,2]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 13
    { hint: "Suppose A6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a shaded cell.",
      set: [[35,1]] },
    // 14
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[28,1]] },
    // 15
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[21,2],[29,2]] },
    // 16
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[22,2]] },
    // 17
    { hint: "Suppose B7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a shaded cell.",
      set: [[43,1]] },
    // 18
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[44,1]] },
    // 19
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[37,2],[45,2]] },
    // 20
    { hint: "Suppose B3 is a shaded cell.\nThen A3 and C4 are white cells, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[15,2]] },
    // 21
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[23,1]] },
    // 22
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[30,2]] },
    // 23
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[31,1]] },
    // 24
    { hint: "Suppose E4 is a shaded cell.\nThen E5 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen D6 is a white cell, since this domino is complete. Cells next to it stay white.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[25,2]] },
    // 25
    { hint: "Suppose E5 is a white cell.\nThen D6 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen E6 is a white cell, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[32,1]] },
    // 26
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[38,2]] },
    // 27
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[39,2],[33,2]] },
    // 28
    { hint: "Suppose F6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[40,1]] },
    // 29
    { hint: "Suppose G5 is a shaded cell.\nThen G6 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen F7 is a white cell, since this domino is complete. Cells next to it stay white.\nNow a rule is broken.\nThat is not possible, so G5 must be a white cell.",
      set: [[34,2]] },
    // 30
    { hint: "Suppose G6 is a white cell.\nThen F7 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen E7 is a white cell, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
