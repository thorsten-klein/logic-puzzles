// Norinori, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNDAwMDAwMDAzMDMwNDA2MDYwMDAwMDUwNzA2MDYwMDAwMDUwNzA2MDYwMjAwMDUwNzAxMDEwMjAyMDUwNzA3MDEwMjAyMDUifX0',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[4,1],[5,1]] },
    // 2
    { hint: "This room needs two shaded cells.",
      set: [[0,1],[6,1]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2]] },
    // 4
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[10,2],[3,2]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[11,2]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[12,2],[7,2]] },
    // 7
    { hint: "Suppose C6 is a white cell.\nThen B5 and C5 are shaded cells, since the room at B5 needs two shaded cells.\nThen B4, B6 and A5 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen A4 and A6 are shaded cells, since the room at A3 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 8
    { hint: "Suppose B6 is a shaded cell.\nThen B5 and A6 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C5 is a shaded cell, since the room at B5 needs two shaded cells.\nThen C4 and D5 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 9
    { hint: "Suppose A5 is a white cell.\nThen A4 and A6 are shaded cells, since the room at A3 needs two shaded cells.\nThen B4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen B3, B5 and C4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C5 is a shaded cell, since the room at B5 needs two shaded cells.\nThen D5 is a white cell, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 10
    { hint: "Suppose B5 is a shaded cell.\nThen C5 is a white cell, since the room at B5 already has its two shaded cells.\nThen A4 and A6 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at A3: This room already has its two shaded cells.\nThat is not possible, so B5 must be a white cell.",
      set: [[25,2]] },
    // 11
    { hint: "This room needs two shaded cells.",
      set: [[26,1]] },
    // 12
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[20,2],[27,2]] },
    // 13
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[33,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 15
    { hint: "Suppose C1 is a shaded cell.\nThen D3, E3 and E4 are white cells, since the room at B1 already has its two shaded cells.\nThen C2 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 17
    { hint: "Suppose C2 is a shaded cell.\nThen C3 and B4 are white cells, since the room at B2 already has its two shaded cells.\nThen D3 is a white cell, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 18
    { hint: "A shaded cell needs a partner, and only this neighbour is left.",
      set: [[15,1]] },
    // 19
    { hint: "This room already has its two shaded cells.",
      set: [[16,2],[22,2]] },
    // 20
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[21,2],[14,2]] },
    // 21
    { hint: "This room needs two shaded cells.",
      set: [[28,1],[34,1]] },
    // 22
    { hint: "This room needs two shaded cells.",
      set: [[19,1]] },
    // 23
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[18,2]] },
    // 24
    { hint: "This room needs two shaded cells.",
      set: [[30,1]] },
    // 25
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[29,2]] },
    // 26
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[35,2]] },
    // 27
    { hint: "This room needs two shaded cells.",
      set: [[17,1],[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
