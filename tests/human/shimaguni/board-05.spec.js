// Shimaguni, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMzAzMDMwMjAwMDEwMzAzMDIwMTAxMDEwMzAyMDQwNDAxMDMwMjA0MDEwMTAzMDIiLCJuIjoiMiwzLDMsNCwwIn19',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[0,1],[5,1]] },
    // 2
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[1,2]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[6,2]] },
    // 5
    { hint: "Every block that still fits this room covers this cell.",
      set: [[17,1]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[16,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[18,2]] },
    // 8
    { hint: "Every block that still fits this room covers this cell.",
      set: [[14,1]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[13,2]] },
    // 10
    { hint: "Every block that still fits this room covers this cell.",
      set: [[2,1]] },
    // 11
    { hint: "Every block that still fits this room covers this cell.",
      set: [[3,1]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[4,2]] },
    // 13
    { hint: "Every block that still fits this room covers this cell.",
      set: [[19,1]] },
    // 14
    { hint: "Every block that still fits this room covers this cell.",
      set: [[7,1]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[12,2]] },
    // 16
    { hint: "No block that still fits this room covers this cell.",
      set: [[11,2]] },
    // 17
    { hint: "This room needs 3 shaded cells.",
      set: [[21,1],[22,1]] },
    // 18
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[20,2]] },
    // 19
    { hint: "Every room has at least one shaded cell.",
      set: [[15,1]] },
    // 20
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[23,2]] },
    // 21
    { hint: "This room needs 4 shaded cells.",
      set: [[8,1]] },
    // 22
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[9,2]] },
    // 23
    { hint: "This room needs 3 shaded cells.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
