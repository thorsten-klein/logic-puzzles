// Norinori, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjYsImMiOjYsImciOiIwNjA2MDYwNjA2MDYwNjA0MDYwNjAzMDYwNDA0MDQwMjAzMDIwMDA0MDIwMjAyMDIwMDAwMDIwMjA1MDIwMDAxMDEwNTA1MDIifX0',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[31,1],[32,1]] },
    // 2
    { hint: "This room needs two shaded cells.",
      set: [[10,1],[16,1]] },
    // 3
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[4,2],[9,2],[11,2]] },
    // 4
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[22,2],[15,2],[17,2]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[25,2],[30,2]] },
    // 6
    { hint: "This room needs two shaded cells.",
      set: [[18,1],[24,1]] },
    // 7
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[12,2],[19,2]] },
    // 8
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[26,2],[33,2]] },
    // 9
    { hint: "This room needs two shaded cells.",
      set: [[28,1],[34,1]] },
    // 10
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[27,2],[29,2]] },
    // 11
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[35,2]] },
    // 12
    { hint: "Suppose F1 is a shaded cell.\nNow F1 can not get a partner. So F1 is a white cell.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose F4 is a shaded cell.\nNow F4 can not get a partner. So F4 is a white cell.",
      set: [[23,2]] },
    // 14
    { hint: "This room needs two shaded cells.",
      set: [[20,1],[21,1]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[14,2]] },
    // 16
    { hint: "This room needs two shaded cells.",
      set: [[7,1],[13,1]] },
    // 17
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2],[6,2],[8,2]] },
    // 18
    { hint: "Suppose A1 is a shaded cell.\nNow A1 can not get a partner. So A1 is a white cell.",
      set: [[0,2]] },
    // 19
    { hint: "This room needs two shaded cells.",
      set: [[2,1],[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
