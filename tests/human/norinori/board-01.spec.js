// Norinori, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjQsImMiOjQsImciOiIwMTAxMDEwMTAwMDAwMTAzMDAwMjAxMDMwMjAyMDMwMyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B4 is a white cell.\nThen B3 and A4 are shaded cells, since the room at B3 needs two shaded cells.\nThen A3 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[13,1]] },
    // 2
    { hint: "Suppose C4 is a shaded cell.\nThen B3 and A4 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at B3: This room already has its two shaded cells.\nThat is not possible, so C4 must be a white cell.",
      set: [[14,2]] },
    // 3
    { hint: "Suppose D3 is a white cell.\nThen D2 and D4 are shaded cells, since the room at D2 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so D3 must be a shaded cell.",
      set: [[11,1]] },
    // 4
    { hint: "Suppose B3 is a shaded cell.\nThen A4 is a white cell, since the room at B3 already has its two shaded cells.\nThen B2, A3 and C3 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at A2: This room already has its two shaded cells.\nThat is not possible, so B3 must be a white cell.",
      set: [[9,2]] },
    // 5
    { hint: "This room needs two shaded cells.",
      set: [[12,1]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[8,2]] },
    // 7
    { hint: "This room needs two shaded cells.",
      set: [[4,1],[5,1]] },
    // 8
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[0,2]] },
    // 9
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2],[6,2]] },
    // 10
    { hint: "Suppose D1 is a white cell.\nThen C1 and C3 are shaded cells, since the room at A1 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 11
    { hint: "Suppose C1 is a white cell.\nThen C3 is a shaded cell, since the room at A1 needs two shaded cells.\nThen D2 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen D4 is a white cell, since the room at D2 already has its two shaded cells.\nNow a rule is broken.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 12
    { hint: "This room already has its two shaded cells.",
      set: [[10,2]] },
    // 13
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[7,2]] },
    // 14
    { hint: "This room needs two shaded cells.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
