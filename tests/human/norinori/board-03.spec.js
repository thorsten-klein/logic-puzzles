// Norinori, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAwMDAwMDAzMDUwMDAzMDMwMzA1MDIwMjAyMDMwNTAxMDEwNDAzMDUwMTA0MDQwNCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B5 is a white cell.\nThen B4 and C4 are shaded cells, since the room at B4 needs two shaded cells.\nThen B3 and A4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C3 and D3 are shaded cells, since the room at B3 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 2
    { hint: "Suppose D3 is a white cell.\nThen B3 and C3 are shaded cells, since the room at B3 needs two shaded cells.\nThen B2, B4 and A3 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C4 is a shaded cell, since the room at B4 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 3
    { hint: "Suppose C5 is a shaded cell.\nThen B4 and A5 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C4 is a shaded cell, since the room at B4 needs two shaded cells.\nThen C3 and D4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen B3 is a shaded cell, since the room at B3 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so C5 must be a white cell.",
      set: [[22,2]] },
    // 4
    { hint: "Suppose E5 is a white cell.\nThen D4 and D5 are shaded cells, since the room at D4 needs two shaded cells.\nThen D2, C3 and E3 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen B3 is a shaded cell, since the room at B3 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[24,1]] },
    // 5
    { hint: "Suppose E4 is a shaded cell.\nThen E3 and D4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen D5 is a shaded cell, since the room at D4 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 6
    { hint: "A shaded cell needs a partner, and only this neighbour is left.",
      set: [[23,1]] },
    // 7
    { hint: "This room already has its two shaded cells.",
      set: [[18,2]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nThen C4 is a shaded cell, since the room at B4 needs two shaded cells.\nThen C3 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen B3 is a white cell, since the room at B3 already has its two shaded cells.\nNow a rule is broken.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 9
    { hint: "This room already has its two shaded cells.",
      set: [[17,2]] },
    // 10
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[11,2],[15,2]] },
    // 11
    { hint: "This room needs two shaded cells.",
      set: [[12,1]] },
    // 12
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[7,2]] },
    // 13
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[8,2],[14,2]] },
    // 14
    { hint: "This room needs two shaded cells.",
      set: [[4,1],[9,1]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[3,2]] },
    // 16
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[20,2]] },
    // 17
    { hint: "This room needs two shaded cells.",
      set: [[5,1],[10,1]] },
    // 18
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[0,2],[6,2]] },
    // 19
    { hint: "This room needs two shaded cells.",
      set: [[1,1],[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
