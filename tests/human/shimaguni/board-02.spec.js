// Shimaguni, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDAwMjAyMDIwMDAyMDIwMjAwMDAwMjAxMDIwMjAyMDEiLCJuIjoiNCwyLDMifX0',
  steps: [
    // 1
    { hint: "This room needs 4 shaded cells.",
      set: [[0,1],[4,1],[8,1],[9,1]] },
    // 2
    { hint: "This room needs 2 shaded cells.",
      set: [[11,1],[15,1]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[1,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[5,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[7,2]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[12,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[13,2]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[14,2]] },
    // 10
    { hint: "This room needs 3 shaded cells.",
      set: [[2,1],[3,1],[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
