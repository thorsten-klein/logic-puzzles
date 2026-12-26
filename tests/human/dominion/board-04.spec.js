// Dominion, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjcsImMiOjcsImciOiIuQS4uLi5CLi4uLkEuLi4uLi4uQy4uQS4uQS4uRC4uLi4uQy5BLi4uLi4uLi4uLkUuIn19',
  steps: [
    // 1
    { hint: "Suppose F2 is a white cell.\nNow F3 is joined to a different letter. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 2
    { hint: "Suppose E3 is a white cell.\nNow F3 is joined to a different letter. So E3 is a shaded cell.",
      set: [[18,1]] },
    // 3
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[17,1]] },
    // 4
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[10,2],[24,2],[16,2]] },
    // 5
    { hint: "Suppose A4 is a white cell.\nNow A5 is joined to a different letter. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 6
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[14,1]] },
    // 7
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[7,2],[15,2]] },
    // 8
    { hint: "Suppose A1 is a shaded cell.\nNow a shaded cell can not get a partner. So A1 is a white cell.",
      set: [[0,2]] },
    // 9
    { hint: "Suppose F4 is a white cell.\nNow E4 is joined to a different letter. So F4 is a shaded cell.",
      set: [[26,1]] },
    // 10
    { hint: "Suppose G3 is a shaded cell.\nNow G5 and another cell with its letter can no longer connect. So G3 is a white cell.",
      set: [[20,2]] },
    // 11
    { hint: "Suppose G2 is a white cell.\nNow F3 is joined to a different letter. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 12
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose E1 is a white cell.\nNow E2 is joined to a different letter. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 14
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[3,1]] },
    // 15
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[2,2]] },
    // 16
    { hint: "Suppose C2 is a shaded cell.\nNow E2 and another cell with its letter can no longer connect. So C2 is a white cell.",
      set: [[9,2]] },
    // 17
    { hint: "Suppose B2 is a shaded cell.\nNow a shaded cell can not get a partner. So B2 is a white cell.",
      set: [[8,2]] },
    // 18
    { hint: "Suppose G4 is a shaded cell.\nNow G5 and another cell with its letter can no longer connect. So G4 is a white cell.",
      set: [[27,2]] },
    // 19
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[33,1]] },
    // 20
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[40,2],[32,2]] },
    // 21
    { hint: "Suppose B5 is a white cell.\nNow A5 is joined to a different letter. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 22
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[30,1]] },
    // 23
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[23,2],[37,2],[31,2]] },
    // 24
    { hint: "Suppose A6 is a white cell.\nNow B6 is joined to a different letter. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 25
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[42,1]] },
    // 26
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[43,2]] },
    // 27
    { hint: "Suppose E6 is a white cell.\nNow F7 is joined to a different letter. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 28
    { hint: "Suppose D6 is a shaded cell.\nNow B6 and another cell with its letter can no longer connect. So D6 is a white cell.",
      set: [[38,2]] },
    // 29
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[46,1]] },
    // 30
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[45,2]] },
    // 31
    { hint: "Suppose G6 is a white cell.\nNow F7 is joined to a different letter. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 32
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
