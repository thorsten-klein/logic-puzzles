// Norinori, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAwMDUwNTA1MDEwMDAwMDUwNTAxMDEwMzAzMDMwMjAyMDMwMzAzMDIwMjA0MDQwNCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B3 is a white cell.\nThen A2 and A3 are shaded cells, since the room at A2 needs two shaded cells.\nThen A1 and B2 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen B1 and C2 are shaded cells, since the room at A1 needs two shaded cells.\nThen C1 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 2
    { hint: "Suppose B2 is a shaded cell.\nThen B1, A2 and C2 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen A1 is a shaded cell, since the room at A1 needs two shaded cells.\nThen A3 is a shaded cell, since the room at A2 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose A1 is a white cell.\nThen B1 and C2 are shaded cells, since the room at A1 needs two shaded cells.\nThen C1 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 4
    { hint: "Suppose C3 is a shaded cell.\nThen B4 and A3 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen A2 is a shaded cell, since the room at A2 needs two shaded cells.\nThen B1 is a white cell, since this domino is complete. Dominoes never touch by a side.\nThen C2 is a shaded cell, since the room at A1 needs two shaded cells.\nThen C1 and D2 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so C3 must be a white cell.",
      set: [[12,2]] },
    // 5
    { hint: "Suppose B1 is a white cell.\nThen C2 is a shaded cell, since the room at A1 needs two shaded cells.\nThen A2 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen A3 is a white cell, since the room at A2 already has its two shaded cells.\nThen B4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen B5, A4 and C4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen A5 is a shaded cell, since the room at A4 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 6
    { hint: "This room already has its two shaded cells.",
      set: [[7,2]] },
    // 7
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[5,2]] },
    // 8
    { hint: "This room needs two shaded cells.",
      set: [[10,1]] },
    // 9
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[2,2]] },
    // 10
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[15,2]] },
    // 11
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[16,2]] },
    // 12
    { hint: "This room needs two shaded cells.",
      set: [[20,1],[21,1]] },
    // 13
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[22,2]] },
    // 14
    { hint: "This room needs two shaded cells.",
      set: [[23,1],[24,1]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[18,2]] },
    // 16
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[19,2]] },
    // 17
    { hint: "Suppose C4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 18
    { hint: "This room needs two shaded cells.",
      set: [[13,1],[14,1]] },
    // 19
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[8,2]] },
    // 20
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[9,2]] },
    // 21
    { hint: "This room needs two shaded cells.",
      set: [[3,1],[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
