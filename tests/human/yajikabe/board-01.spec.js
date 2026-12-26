// Yajikabe, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjUsImMiOjUsIm4iOiIuLC4sLiwuLDIxLC4sMzMsLiwuLC4sLiwxMiwuLC4sLiwxMSwyMywuLC4sMjIsLiwuLC4sLiwuIn19',
  steps: [
    // 1
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[7,1],[8,1],[9,1]] },
    // 2
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[10,1]] },
    // 3
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[20,1]] },
    // 4
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[17,1],[18,1]] },
    // 5
    { hint: "Suppose A1 is a white cell.\nNow C2 and A3 can no longer connect. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 6
    { hint: "Suppose B1 is a white cell.\nNow A1 and C2 can no longer connect. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 7
    { hint: "Suppose C1 is a white cell.\nNow A1 and C2 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 9
    { hint: "Suppose A2 is a white cell.\nNow A1 and A3 can no longer connect. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 10
    { hint: "Suppose B5 is a white cell.\nNow A1 and A5 can no longer connect. So B5 is a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose C5 is a white cell.\nNow A1 and A5 can no longer connect. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[23,2]] },
    // 13
    { hint: "Suppose E5 is a shaded cell.\nNow A1 and E5 can no longer connect. So E5 is a white cell.",
      set: [[24,2]] },
    // 14
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[14,1]] },
    // 15
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 16
    { hint: "Suppose C3 is a white cell.\nNow A1 and C4 can no longer connect. So C3 is a shaded cell.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
