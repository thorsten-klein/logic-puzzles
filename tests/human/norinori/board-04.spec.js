// Norinori, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNTA1MDUwNTA1MDQwNTA1MDEwMTA0MDQwMDAxMDEwMjAzMDQwMDAyMDIwMjAzMDQwMDAyMDIwMzAzMDMwNzA3MDIwMjA2MDYifX0',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[34,1],[35,1]] },
    // 2
    { hint: "This room needs two shaded cells.",
      set: [[30,1],[31,1]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[24,2]] },
    // 4
    { hint: "This room needs two shaded cells.",
      set: [[12,1],[18,1]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[6,2],[13,2]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[19,2]] },
    // 7
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[25,2],[32,2]] },
    // 8
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[28,2],[33,2]] },
    // 9
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[29,2]] },
    // 10
    { hint: "Suppose D2 is a white cell.\nThen C2 and C3 are shaded cells, since the room at C2 needs two shaded cells.\nThen C1, B2, C4 and D3 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen D4 and C5 are shaded cells, since the room at D3 needs two shaded cells.\nThen D5 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen E4 is a white cell, since this domino is complete. Dominoes never touch by a side.\nThen E3 is a shaded cell, since the room at E3 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nThen D1, C2 and E2 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C3 is a shaded cell, since the room at C2 needs two shaded cells.\nThen C4 is a white cell, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose C2 is a white cell.\nThen C3 is a shaded cell, since the room at C2 needs two shaded cells.\nThen C4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen C5 and D4 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at D3: This room already has its two shaded cells.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 13
    { hint: "This room already has its two shaded cells.",
      set: [[14,2]] },
    // 14
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[2,2],[7,2]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[3,2],[10,2]] },
    // 16
    { hint: "Suppose A1 is a white cell.\nThen B1 and E1 are shaded cells, since the room at A1 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 17
    { hint: "A shaded cell needs a partner, and only this neighbour is left.",
      set: [[1,1]] },
    // 18
    { hint: "This room already has its two shaded cells.",
      set: [[4,2]] },
    // 19
    { hint: "Suppose C5 is a white cell.\nThen C4 and D4 are shaded cells, since the room at D3 needs two shaded cells.\nThen D5 and E4 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at E3: This room already has its two shaded cells.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 20
    { hint: "Suppose E3 is a white cell.\nThen E4 and D5 are shaded cells, since the room at E3 needs two shaded cells.\nThen C4 is a white cell, since this domino is complete. Dominoes never touch by a side.\nThen D4 is a shaded cell, since the room at D3 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 21
    { hint: "Suppose F3 is a shaded cell.\nThen E4 is a white cell, since this domino is complete. Dominoes never touch by a side.\nThen D5 is a shaded cell, since the room at E3 needs two shaded cells.\nThen F2 and F4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen F1 is a shaded cell, since the room at F1 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 22
    { hint: "A shaded cell needs a partner, and only this neighbour is left.",
      set: [[22,1]] },
    // 23
    { hint: "This room already has its two shaded cells.",
      set: [[27,2]] },
    // 24
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[21,2],[23,2]] },
    // 25
    { hint: "This room needs two shaded cells.",
      set: [[20,1]] },
    // 26
    { hint: "This room needs two shaded cells.",
      set: [[5,1],[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
