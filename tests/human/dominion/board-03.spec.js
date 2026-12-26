// Dominion, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjYsImMiOjYsImciOiIuQS4uLi4uLi4uLkIuLi4uLi5DLi5ELkIuQy4uRS4uLi5FLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose E4 is a white cell.\nNow F4 is joined to a different letter. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 2
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[16,1]] },
    // 3
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[10,2],[15,2],[17,2]] },
    // 4
    { hint: "Suppose D2 is a white cell.\nNow D4 is joined to a different letter. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose D5 is a white cell.\nNow E5 is joined to a different letter. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 6
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[26,1]] },
    // 7
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[20,2],[32,2]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow D4 is joined to a different letter. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 9
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[13,1]] },
    // 10
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[7,2],[12,2],[14,2]] },
    // 11
    { hint: "Suppose A2 is a white cell.\nNow A4 is joined to a different letter. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 12
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[0,1]] },
    // 13
    { hint: "Suppose C2 is a white cell.\nNow D4 is joined to a different letter. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 14
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[2,2]] },
    // 15
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose E1 is a white cell.\nNow F2 is joined to a different letter. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 17
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[5,1]] },
    // 18
    { hint: "Suppose A5 is a shaded cell.\nNow B5 and another cell with its letter can no longer connect. So A5 is a white cell.",
      set: [[24,2]] },
    // 19
    { hint: "Suppose F5 is a white cell.\nNow E5 is joined to a different letter. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 20
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[35,1]] },
    // 21
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[34,2]] },
    // 22
    { hint: "Suppose B6 is a white cell.\nNow E5 is joined to a different letter. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 23
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
