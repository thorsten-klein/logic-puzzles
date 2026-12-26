// Dominion, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dominion', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9taW5pb24iLCJkIjp7InIiOjcsImMiOjcsImciOiIuQS4uLi4uLi5BLi5CLi5BLi4uLkMuLi4uLkMuLi4uLi4uLkQuRS5FRS4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose G2 is a white cell.\nNow G3 is joined to a different letter. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 2
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[6,1]] },
    // 3
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[5,2]] },
    // 4
    { hint: "Suppose F3 is a white cell.\nNow G3 is joined to a different letter. So F3 is a shaded cell.",
      set: [[19,1]] },
    // 5
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[18,1]] },
    // 6
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[11,2],[25,2],[17,2]] },
    // 7
    { hint: "Suppose D2 is a white cell.\nNow F2 is joined to a different letter. So D2 is a shaded cell.",
      set: [[10,1]] },
    // 8
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[3,1]] },
    // 9
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[2,2],[4,2]] },
    // 10
    { hint: "Suppose G4 is a shaded cell.\nNow F4 and another cell with its letter can no longer connect. So G4 is a white cell.",
      set: [[27,2]] },
    // 11
    { hint: "Suppose E5 is a white cell.\nNow E6 is joined to a different letter. So E5 is a shaded cell.",
      set: [[32,1]] },
    // 12
    { hint: "Suppose F5 is a white cell.\nNow E6 is joined to a different letter. So F5 is a shaded cell.",
      set: [[33,1]] },
    // 13
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[31,2]] },
    // 14
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[34,2]] },
    // 15
    { hint: "Suppose B6 is a white cell.\nNow C6 is joined to a different letter. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 16
    { hint: "Suppose G6 is a white cell.\nNow E6 is joined to a different letter. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 17
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[48,1]] },
    // 18
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[47,2]] },
    // 19
    { hint: "Suppose D6 is a shaded cell.\nThen D7 is a shaded cell, since this shaded cell needs a partner, and only one neighbour is left.\nNow E6 and another cell with its letter can no longer connect. So D6 is a white cell.",
      set: [[38,2]] },
    // 20
    { hint: "Suppose D4 is a white cell.\nNow C6 is joined to a different letter. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 21
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[23,1]] },
    // 22
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[16,2],[30,2],[22,2]] },
    // 23
    { hint: "Suppose B5 is a white cell.\nNow C6 is joined to a different letter. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 24
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[28,2]] },
    // 25
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[43,2]] },
    // 26
    { hint: "Suppose A4 is a white cell.\nNow A6 is joined to a different letter. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 27
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[14,1]] },
    // 28
    { hint: "This domino is complete. Cells next to it stay white.",
      set: [[7,2]] },
    // 29
    { hint: "Suppose A1 is a shaded cell.\nNow a shaded cell can not get a partner. So A1 is a white cell.",
      set: [[0,2]] },
    // 30
    { hint: "Suppose B2 is a shaded cell.\nNow a shaded cell can not get a partner. So B2 is a white cell.",
      set: [[8,2]] },
    // 31
    { hint: "Suppose A7 is a shaded cell.\nNow a shaded cell can not get a partner. So A7 is a white cell.",
      set: [[42,2]] },
    // 32
    { hint: "Suppose C7 is a white cell.\nNow C6 is joined to a different letter. So C7 is a shaded cell.",
      set: [[44,1]] },
    // 33
    { hint: "This shaded cell needs a partner, and only one neighbour is left.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
