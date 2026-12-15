// Shimaguni, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDMwMzAzMDMwNDAxMDEwMTAzMDQwMTAxMDMwMzAzMDIwMTAzMDMwMzAxMDEwMzAwMDMiLCJuIjoiMCw0LDAsMywwIn19',
  steps: [
    // 1
    { hint: "Every room has at least one shaded cell.",
      set: [[23,1]] },
    // 2
    { hint: "Every room has at least one shaded cell.",
      set: [[15,1]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[16,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[20,2]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[18,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[22,2]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[24,2]] },
    // 9
    { hint: "Every block that still fits this room covers this cell.",
      set: [[5,1]] },
    // 10
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[0,2]] },
    // 11
    { hint: "Every block that still fits this room covers this cell.",
      set: [[6,1]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[1,2]] },
    // 13
    { hint: "Every block that still fits this room covers this cell.",
      set: [[7,1]] },
    // 14
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[2,2]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[8,2]] },
    // 16
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[12,2]] },
    // 17
    { hint: "Every block that still fits this room covers this cell.",
      set: [[11,1]] },
    // 18
    { hint: "This room already has its 4 shaded cells.",
      set: [[21,2]] },
    // 19
    { hint: "No block that still fits this room covers this cell.",
      set: [[3,2]] },
    // 20
    { hint: "Every block that still fits this room covers this cell.",
      set: [[13,1]] },
    // 21
    { hint: "Every block that still fits this room covers this cell.",
      set: [[14,1]] },
    // 22
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[9,2]] },
    // 23
    { hint: "Every room has at least one shaded cell.",
      set: [[4,1]] },
    // 24
    { hint: "No block that still fits this room covers this cell.",
      set: [[17,2]] },
    // 25
    { hint: "This room needs 3 shaded cells.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
