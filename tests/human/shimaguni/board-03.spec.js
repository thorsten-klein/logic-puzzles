// Shimaguni, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwMTA0MDQwMzA0MDEwNDA0MDMwNDA0MDQwMzAzMDAwNDAwMDIwMzAwMDAwMDAyMDMiLCJuIjoiNCwzLDAsMywwIn19',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[0,1],[1,1],[6,1]] },
    // 2
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[5,2]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[2,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[7,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[11,2]] },
    // 6
    { hint: "Every block that still fits this room covers this cell.",
      set: [[20,1]] },
    // 7
    { hint: "Every block that still fits this room covers this cell.",
      set: [[21,1]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[16,2]] },
    // 9
    { hint: "Every block that still fits this room covers this cell.",
      set: [[22,1]] },
    // 10
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[23,2]] },
    // 11
    { hint: "Every room has at least one shaded cell.",
      set: [[18,1]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[13,2]] },
    // 13
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[17,2]] },
    // 14
    { hint: "This room needs 4 shaded cells.",
      set: [[15,1]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 16
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[19,2]] },
    // 17
    { hint: "Every block that still fits this room covers this cell.",
      set: [[4,1]] },
    // 18
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[3,2]] },
    // 19
    { hint: "Every block that still fits this room covers this cell.",
      set: [[9,1]] },
    // 20
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[8,2]] },
    // 21
    { hint: "Every room has at least one shaded cell.",
      set: [[12,1]] },
    // 22
    { hint: "Every block that still fits this room covers this cell.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
