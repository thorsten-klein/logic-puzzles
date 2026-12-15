// Dominion, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjcsImMiOjcsImciOiIuQS4uQS4uLi4uLi5CLi5DLi4uLi4uLi4uLi5CLi5BLi4uLi4uLi4uRC4uLi5ELi4uIn19',
  steps: [
    // 1
    { hint: "Suppose F1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[6,1]] },
    // 3
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[11,1]] },
    // 6
    { hint: "Suppose D1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose C1 is a shaded cell.\nThen C2 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen A2 is a white cell, since this domino is complete. Cells next to it stay white.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 9
    { hint: "Suppose A2 is a white cell.\nThen C2 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen C3 and D2 are white cells, since this domino is complete. Cells next to it stay white.\nThen E3 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nThen E4, D3 and F3 are white cells, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[7,1]] },
    // 10
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[14,2]] },
    // 11
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[9,2]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 13
    { hint: "Suppose D3 is a shaded cell.\nThen C4, D2, D4 and E3 are white cells, since this domino is complete. Cells next to it stay white.\nNow a rule is broken.\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 14
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[23,1]] },
    // 15
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[22,2],[24,2]] },
    // 16
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[29,1]] },
    // 17
    { hint: "Suppose D2 is a shaded cell.\nThen E3 is a white cell, since this domino is complete. Cells next to it stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[10,2]] },
    // 18
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[18,1]] },
    // 19
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[25,2],[19,2]] },
    // 20
    { hint: "Suppose G3 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so G3 must be a white cell.",
      set: [[20,2]] },
    // 21
    { hint: "Suppose F4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[26,1]] },
    // 22
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[33,1]] },
    // 23
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[32,2],[34,2]] },
    // 24
    { hint: "Suppose E6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 25
    { hint: "Suppose G6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a shaded cell.",
      set: [[41,1]] },
    // 26
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[48,1]] },
    // 27
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[47,2]] },
    // 28
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[21,2]] },
    // 29
    { hint: "Suppose D5 is a shaded cell.\nThen D6 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow a rule is broken.\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 30
    { hint: "Suppose D6 is a white cell.\nThen E7 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[38,1]] },
    // 31
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[37,2]] },
    // 32
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[46,2]] },
    // 33
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[44,1]] },
    // 34
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[43,1]] },
    // 35
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[36,2],[42,2]] },
    // 36
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
