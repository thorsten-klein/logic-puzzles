// Norinori, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMjA2MDYwMzAzMDMwMjAyMDMwMzAzMDAwMjAzMDMwMzAzMDAwMjA1MDUwMzAzMDMwMjA1MDEwMzAzMDMwNDA0MDEwMTAxMDMifX0',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[11,1],[17,1]] },
    // 2
    { hint: "This room needs two shaded cells.",
      set: [[30,1],[31,1]] },
    // 3
    { hint: "This room needs two shaded cells.",
      set: [[1,1],[2,1]] },
    // 4
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[7,2],[0,2]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[8,2],[3,2]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[5,2],[10,2]] },
    // 7
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[23,2],[16,2]] },
    // 8
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[24,2]] },
    // 9
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[25,2],[32,2]] },
    // 10
    { hint: "This room needs two shaded cells.",
      set: [[19,1],[20,1]] },
    // 11
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[13,2],[18,2]] },
    // 12
    { hint: "This room needs two shaded cells.",
      set: [[6,1],[12,1]] },
    // 13
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[14,2],[26,2],[21,2]] },
    // 14
    { hint: "This room needs two shaded cells.",
      set: [[33,1],[34,1]] },
    // 15
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[27,2]] },
    // 16
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[28,2],[35,2]] },
    // 17
    { hint: "Suppose E1 is a shaded cell.\nNow E1 can not get a partner. So E1 is a white cell.",
      set: [[4,2]] },
    // 18
    { hint: "Suppose E4 is a shaded cell.\nNow E4 can not get a partner. So E4 is a white cell.",
      set: [[22,2]] },
    // 19
    { hint: "Suppose F5 is a shaded cell.\nNow F5 can not get a partner. So F5 is a white cell.",
      set: [[29,2]] },
    // 20
    { hint: "This room needs two shaded cells.",
      set: [[9,1],[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
