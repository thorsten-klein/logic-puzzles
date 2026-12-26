// Dominion, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjYsImMiOjYsImciOiIuQS5CLkMuLi4uLi4uLi4uRC4uQS4uLi4uLi4uLi4uRS4uLkQifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nNow D1 is joined to a different letter. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[8,1]] },
    // 3
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[14,2],[7,2],[9,2]] },
    // 4
    { hint: "Suppose E1 is a white cell.\nNow F1 is joined to a different letter. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 5
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[10,1]] },
    // 6
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[11,2]] },
    // 7
    { hint: "Suppose D3 is a white cell.\nNow E3 is joined to a different letter. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 8
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[21,1]] },
    // 9
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[27,2],[20,2],[22,2]] },
    // 10
    { hint: "Suppose F3 is a white cell.\nNow E3 is joined to a different letter. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 11
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[23,1]] },
    // 12
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[29,2]] },
    // 13
    { hint: "Suppose B5 is a white cell.\nNow B6 is joined to a different letter. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Suppose E5 is a shaded cell.\nNow F6 and another cell with its letter can no longer connect. So E5 is a white cell.",
      set: [[28,2]] },
    // 15
    { hint: "Suppose C5 is a white cell.\nNow B4 is joined to a different letter. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 16
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[24,2]] },
    // 17
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[32,2]] },
    // 18
    { hint: "Suppose A6 is a shaded cell.\nNow a shaded cell can not get a partner. So A6 is a white cell.",
      set: [[30,2]] },
    // 19
    { hint: "Suppose A4 is a white cell.\nNow B6 is joined to a different letter. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 20
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[12,1]] },
    // 21
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[6,2],[13,2]] },
    // 22
    { hint: "Suppose A1 is a shaded cell.\nNow a shaded cell can not get a partner. So A1 is a white cell.",
      set: [[0,2]] },
    // 23
    { hint: "Suppose D6 is a white cell.\nNow B6 is joined to a different letter. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 24
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
