// Shimaguni, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDEwMTAwMDAwMTAxMDEwMDAyMDIwMTAwMDIwMTAxMDEiLCJuIjoiNCwzLDAifX0',
  steps: [
    // 1
    { hint: "This room needs 4 shaded cells.",
      set: [[2,1],[3,1],[7,1],[11,1]] },
    // 2
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[1,2]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[6,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[15,2]] },
    // 6
    { hint: "Every block that still fits this room covers this cell.",
      set: [[0,1]] },
    // 7
    { hint: "Every block that still fits this room covers this cell.",
      set: [[4,1]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[8,2]] },
    // 9
    { hint: "Every block that still fits this room covers this cell.",
      set: [[5,1]] },
    // 10
    { hint: "This room already has its 3 shaded cells.",
      set: [[13,2],[14,2]] },
    // 11
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[9,2]] },
    // 12
    { hint: "Every room has at least one shaded cell.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
