// Norinori, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwNTA0MDQwNDA0MDUwNTAwMDQwMzA1MDUwMDAzMDMwMjAyMDIwMzAzMDEwMTAxMDEwMyJ9fQ',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[7,1],[12,1]] },
    // 2
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[2,2],[6,2],[8,2]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[17,2],[11,2],[13,2]] },
    // 4
    { hint: "This room needs two shaded cells.",
      set: [[15,1],[16,1]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[10,2],[20,2]] },
    // 6
    { hint: "This room needs two shaded cells.",
      set: [[0,1],[5,1]] },
    // 7
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2]] },
    // 8
    { hint: "This room needs two shaded cells.",
      set: [[3,1],[4,1]] },
    // 9
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[9,2]] },
    // 10
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[21,2]] },
    // 11
    { hint: "This room needs two shaded cells.",
      set: [[22,1],[23,1]] },
    // 12
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[18,2],[24,2]] },
    // 13
    { hint: "This room needs two shaded cells.",
      set: [[14,1],[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
