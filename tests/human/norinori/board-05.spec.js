// Norinori, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNDA2MDYwNjA2MDEwNDA0MDYwMDAwMDEwMDAwMDAwMDAwMDEwNTA1MDMwMzAwMDcwNTAyMDIwMzAzMDcwNTAyMDIwMzAzMDMifX0',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[23,1],[29,1]] },
    // 2
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[17,2],[22,2]] },
    // 3
    { hint: "This room needs two shaded cells.",
      set: [[5,1],[11,1]] },
    // 4
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[4,2]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[10,2]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[35,2],[28,2]] },
    // 7
    { hint: "Suppose A2 is a white cell.\nThen A1 and B2 are shaded cells, since the room at A1 needs two shaded cells.\nThen B1 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 8
    { hint: "Suppose A3 is a shaded cell.\nThen A1 and B2 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at A1: This room already has its two shaded cells.\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 9
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 10
    { hint: "This room already has its two shaded cells.",
      set: [[7,2]] },
    // 11
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose C1 is a white cell.\nThen D1 and C2 are shaded cells, since the room at B1 needs two shaded cells.\nThen D2 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen C3 is a white cell, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 14
    { hint: "This room already has its two shaded cells.",
      set: [[8,2]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[9,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[13,1]] },
    // 17
    { hint: "Suppose E3 is a shaded cell.\nThen C3 and D3 are white cells, since the room at D2 already has its two shaded cells.\nThen B4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 18
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[14,1]] },
    // 19
    { hint: "This room already has its two shaded cells.",
      set: [[15,2]] },
    // 20
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[19,2]] },
    // 21
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[20,2]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nThen A4 and A6 are shaded cells, since the room at A4 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 23
    { hint: "Suppose B5 is a shaded cell.\nThen A4 and A6 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at A4: This room already has its two shaded cells.\nThat is not possible, so B5 must be a white cell.",
      set: [[25,2]] },
    // 24
    { hint: "Suppose B6 is a white cell.\nThen C5 and C6 are shaded cells, since the room at B5 needs two shaded cells.\nThen D5 and D6 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen D4 and E6 are shaded cells, since the room at C4 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 25
    { hint: "Suppose A4 is a white cell.\nThen A6 is a shaded cell, since the room at A4 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 26
    { hint: "This room already has its two shaded cells.",
      set: [[30,2]] },
    // 27
    { hint: "A shaded cell needs a partner, and only this neighbour is left.",
      set: [[32,1]] },
    // 28
    { hint: "This room already has its two shaded cells.",
      set: [[26,2]] },
    // 29
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[33,2]] },
    // 30
    { hint: "Suppose E6 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 31
    { hint: "This room needs two shaded cells.",
      set: [[21,1],[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
