// Norinori, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('norinori', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm9yaW5vcmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMjAyMDIwMjAyMDIwMDAyMDEwMTAyMDAwMDAxMDEwMzAzMDQwNDAxMDMwMTAxMDEwMSJ9fQ',
  steps: [
    // 1
    { hint: "This room needs two shaded cells.",
      set: [[17,1],[18,1]] },
    // 2
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[12,2],[22,2],[16,2]] },
    // 3
    { hint: "This room needs two shaded cells.",
      set: [[6,1],[11,1]] },
    // 4
    { hint: "This room needs two shaded cells.",
      set: [[15,1],[20,1]] },
    // 5
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[1,2],[5,2],[7,2]] },
    // 6
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[10,2]] },
    // 7
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[13,2],[23,2],[19,2]] },
    // 8
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[21,2]] },
    // 9
    { hint: "Suppose A1 is a shaded cell.\nNow A1 can not get a partner. So A1 is a white cell.",
      set: [[0,2]] },
    // 10
    { hint: "Suppose E5 is a shaded cell.\nNow E5 can not get a partner. So E5 is a white cell.",
      set: [[24,2]] },
    // 11
    { hint: "Suppose D1 is a white cell.\nThen C1 and E1 are shaded cells, since the room at A1 needs two shaded cells.\nNow C1 can not get a partner. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 12
    { hint: "Suppose D2 is a shaded cell.\nThen C1 and E1 are white cells, since this domino is complete. Dominoes never touch by a side.\nNow a rule is broken at A1: This room needs two shaded cells. So D2 is a white cell.",
      set: [[8,2]] },
    // 13
    { hint: "This room needs two shaded cells.",
      set: [[9,1],[14,1]] },
    // 14
    { hint: "This domino is complete. Dominoes never touch by a side.",
      set: [[4,2]] },
    // 15
    { hint: "This room needs two shaded cells.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
