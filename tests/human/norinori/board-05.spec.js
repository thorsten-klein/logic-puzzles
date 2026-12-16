// Norinori, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMTAxMDUwNTA1MDUwMTA1MDUwNTA0MDQwMTAxMDIwMjAyMDIwMDAwMDAwMjAyMDIwNzA3MDAwMzA2MDYwNzA3MDcwMzA2MDYifX0',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[27,1],[33,1]] },
    // 2
    { hint: "This room needs two shaded cells.",
      set: [[10,1],[11,1]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[4,2],[16,2],[9,2]] },
    // 4
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[5,2],[17,2]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[21,2],[26,2],[28,2]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[32,2],[34,2]] },
    // 7
    { hint: "This room needs two shaded cells.",
      set: [[29,1],[35,1]] },
    // 8
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[23,2]] },
    // 9
    { hint: "Suppose E4 is a shaded cell.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 10
    { hint: "This room needs two shaded cells.",
      set: [[14,1],[15,1]] },
    // 11
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[8,2],[20,2],[13,2]] },
    // 12
    { hint: "This room needs two shaded cells.",
      set: [[18,1],[19,1]] },
    // 13
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[12,2],[24,2]] },
    // 14
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[25,2]] },
    // 15
    { hint: "This room needs two shaded cells.",
      set: [[30,1],[31,1]] },
    // 16
    { hint: "Suppose C1 is a white cell.\nThen D1 and B2 are shaded cells, since the room at C1 needs two shaded cells.\nNow a rule is broken.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 17
    { hint: "Suppose D1 is a white cell.\nThen B2 is a shaded cell, since the room at C1 needs two shaded cells.\nThen B1 is a shaded cell, since a shaded cell needs a partner, and only this neighbour is left.\nNow a rule is broken.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 18
    { hint: "This room already has its two shaded cells.",
      set: [[7,2]] },
    // 19
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2]] },
    // 20
    { hint: "This room needs two shaded cells.",
      set: [[0,1],[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
