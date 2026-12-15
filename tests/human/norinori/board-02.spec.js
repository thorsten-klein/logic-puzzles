// Norinori, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMzAzMDIwMjAxMDUwNTA1MDIwMTA1MDIwMjAyMDIwNTA1MDIwMjA0MDAwMDAwMDQwNCJ9fQ',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[4,1],[9,1]] },
    // 2
    { hint: "This room needs two shaded cells.",
      set: [[0,1],[1,1]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[5,2]] },
    // 4
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[6,2],[2,2]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[3,2]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[14,2],[8,2]] },
    // 7
    { hint: "Suppose E5 is a white cell.\nThen E4 and D5 are shaded cells, since the room at E4 needs two shaded cells.\nThen D4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[24,1]] },
    // 8
    { hint: "Suppose C5 is a white cell.\nThen A5 and B5 are shaded cells, since the room at A5 needs two shaded cells.\nThen A4 and B4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C2 and A3 are shaded cells, since the room at A2 needs two shaded cells.\nThen C3 and B3 are shaded cells, since a shaded cell needs a partner, and only this neighbour is left.\nThen D3, C4 and D4 are white cells, since the room at C1 already has its two shaded cells.\nNow a rule is broken.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 9
    { hint: "Suppose C4 is a shaded cell.\nThen C3, B4, D4, B5 and D5 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen A5 is a shaded cell, since the room at A5 needs two shaded cells.\nThen E4 is a shaded cell, since the room at E4 needs two shaded cells.\nThen A4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen A3 is a white cell, since this domino is complete. Dominoes never touch by a side.\nThen C2 is a shaded cell, since the room at A2 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 10
    { hint: "Suppose E4 is a white cell.\nThen D5 is a shaded cell, since the room at E4 needs two shaded cells.\nThen B5 is a white cell, since this domino is complete. Dominoes never touch by a side.\nThen A5 is a shaded cell, since the room at A5 needs two shaded cells.\nThen A4 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen A3 and B4 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen C2 is a shaded cell, since the room at A2 needs two shaded cells.\nThen C3 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen B3 and D3 are white cells, since this domino is complete. Dominoes never touch by a side.\nThen D4 is a shaded cell, since the room at C1 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 11
    { hint: "This room already has its two shaded cells.",
      set: [[23,2]] },
    // 12
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[18,2]] },
    // 13
    { hint: "A shaded cell needs a partner, and only this neighbour is left.",
      set: [[21,1]] },
    // 14
    { hint: "This room already has its two shaded cells.",
      set: [[20,2]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[16,2]] },
    // 16
    { hint: "Suppose C2 is a shaded cell.\nThen C3 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nThen B3 and D3 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at C1: This room already has its two shaded cells.\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 17
    { hint: "This room needs two shaded cells.",
      set: [[10,1],[15,1]] },
    // 18
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[11,2]] },
    // 19
    { hint: "This room needs two shaded cells.",
      set: [[12,1],[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
