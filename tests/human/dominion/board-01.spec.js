// Dominion, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjUsImMiOjUsImciOiJBLi4uLi5CLi4uLi4uLkMuLkUuLkQuLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow B2 is joined to a different letter. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[2,1]] },
    // 3
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[7,2],[3,2]] },
    // 4
    { hint: "Suppose A2 is a white cell.\nNow B2 is joined to a different letter. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 5
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[10,1]] },
    // 6
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[15,2],[11,2]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nNow C4 is joined to a different letter. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 8
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[13,1]] },
    // 9
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[8,2],[18,2]] },
    // 10
    { hint: "Suppose E2 is a white cell.\nNow E3 is joined to a different letter. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[4,1]] },
    // 12
    { hint: "Suppose B4 is a white cell.\nNow C4 is joined to a different letter. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 13
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[21,1]] },
    // 14
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[22,2]] },
    // 15
    { hint: "Suppose E4 is a white cell.\nNow C4 is joined to a different letter. So E4 is a shaded cell.",
      set: [[19,1]] },
    // 16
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
