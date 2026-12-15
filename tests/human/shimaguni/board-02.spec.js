// Shimaguni, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDEwMDAwMDAwMTAwMDIwMjAxMDAwMDAyMDIwMjAyMDIiLCJuIjoiMywyLDQifX0',
  steps: [
    // 1
    { hint: "Every block that still fits this room covers this cell.",
      set: [[4,1]] },
    // 2
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[5,2]] },
    // 3
    { hint: "Every block that still fits this room covers this cell.",
      set: [[1,1]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[0,2]] },
    // 5
    { hint: "This room needs 2 shaded cells.",
      set: [[8,1]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[9,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[12,2]] },
    // 8
    { hint: "Every block that still fits this room covers this cell.",
      set: [[2,1]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[6,2]] },
    // 10
    { hint: "Every block that still fits this room covers this cell.",
      set: [[3,1]] },
    // 11
    { hint: "This room already has its 3 shaded cells.",
      set: [[10,2]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[7,2]] },
    // 13
    { hint: "This room needs 4 shaded cells.",
      set: [[11,1],[13,1],[14,1],[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
