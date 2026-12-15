// Norinori, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwNDA0MDQwNDA0MDQwMTAxMDQwNDA0MDMwMzAyMDIwNDAzMDAwMDAyMDQwMzAzMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[6,1],[7,1]] },
    // 2
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2],[11,2],[5,2]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[2,2],[12,2],[8,2]] },
    // 4
    { hint: "Suppose A1 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 5
    { hint: "Suppose E3 is a white cell.\nThen D3 and E4 are shaded cells, since the room at D3 needs two shaded cells.\nThen D4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 6
    { hint: "Suppose E2 is a shaded cell.\nThen E1, E4 and D3 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at D3: This room already has its two shaded cells.\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 7
    { hint: "Suppose D3 is a white cell.\nThen E4 is a shaded cell, since the room at D3 needs two shaded cells.\nThen E5 and D4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C4 and D5 are shaded cells, since the room at C4 needs two shaded cells.\nThen C5 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen B4 is a white cell, since this domino is complete. Dominoes never touch by a side.\nThen B5 is a shaded cell, since the room at B3 needs two shaded cells.\nThen A5 is a white cell, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 8
    { hint: "This room already has its two shaded cells.",
      set: [[19,2]] },
    // 9
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[18,2]] },
    // 10
    { hint: "Suppose D5 is a white cell.\nThen C4 and E5 are shaded cells, since the room at C4 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 11
    { hint: "Suppose B4 is a white cell.\nThen B5 and C5 are shaded cells, since the room at B3 needs two shaded cells.\nThen A5 is a white cell, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 12
    { hint: "Suppose A3 is a shaded cell.\nThen A4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen D1, E1 and A5 are white cells, since the room at A1 already has its two shaded cells.\nNow a rule is broken.\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 13
    { hint: "Suppose C4 is a shaded cell.\nThen E5 is a white cell, since the room at C4 already has its two shaded cells.\nThen B5 and A4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C5 is a shaded cell, since the room at B3 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 14
    { hint: "This room needs two shaded cells.",
      set: [[24,1]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[22,2]] },
    // 16
    { hint: "This room needs two shaded cells.",
      set: [[21,1]] },
    // 17
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[15,2]] },
    // 18
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[20,2]] },
    // 19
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
