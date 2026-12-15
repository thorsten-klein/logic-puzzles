// Cocktail Lamp, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjA0MDQwNDAzMDMwNDA0MDAwMzAzMDUwNTAwMDMwMzA1MDEwMjAzMDMwMTAxMDIwMzAzIiwibiI6IjIsLTEsMSwwLDMsLTEifX0',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[7,1],[12,1]] },
    // 2
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[2,2]] },
    // 3
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[6,2]] },
    // 4
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[8,2]] },
    // 5
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[11,2]] },
    // 6
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[13,2]] },
    // 7
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[17,2]] },
    // 8
    { hint: "This room needs 1 shaded cells.",
      set: [[22,1]] },
    // 9
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[21,2]] },
    // 10
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[23,2]] },
    // 11
    { hint: "This room already has its 0 shaded cells.",
      set: [[3,2],[4,2],[9,2],[14,2],[18,2],[19,2],[24,2]] },
    // 12
    { hint: "This room needs 3 shaded cells.",
      set: [[0,1],[1,1],[5,1]] },
    // 13
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 14
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
