// Shimaguni, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDIwMDAwMDEwMDAwMDAwMTAwMDEwMDAxMDEwMTAxMDEiLCJuIjoiNCwyLDAifX0',
  steps: [
    // 1
    { hint: "Every room has at least one shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[4,2]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[1,2]] },
    // 4
    { hint: "Every block that still fits this room covers this cell.",
      set: [[2,1]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[3,2]] },
    // 6
    { hint: "Every block that still fits this room covers this cell.",
      set: [[5,1]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[9,2]] },
    // 8
    { hint: "Every block that still fits this room covers this cell.",
      set: [[6,1]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[7,2]] },
    // 10
    { hint: "No block that still fits this room covers this cell.",
      set: [[8,2]] },
    // 11
    { hint: "This room needs 4 shaded cells.",
      set: [[10,1]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[14,2]] },
    // 13
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[11,2]] },
    // 14
    { hint: "Every block that still fits this room covers this cell.",
      set: [[12,1]] },
    // 15
    { hint: "Every block that still fits this room covers this cell.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
