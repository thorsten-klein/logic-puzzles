// Chocona, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAwMDAyMDIwMDA0MDQwNDAyMDAwMDA0MDQwMjAxMDQwNDA0MDIwMzAzMDIwMjAyIiwibiI6IjEsLTEsMCwwLDgifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[3,2],[4,2],[9,2],[14,2],[19,2],[22,2],[23,2],[24,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[20,2],[21,2]] },
    // 3
    { hint: "This room needs 8 shaded cells.",
      set: [[6,1],[7,1],[8,1],[12,1],[13,1],[16,1],[17,1],[18,1]] },
    // 4
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
