// Shimaguni, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDMwNDAyMDIwMjAzMDQwNDAyMDIwMzAyMDIwMjAyMDMwMjAyMDEwMTAwMDAwMjAyMDEiLCJuIjoiMCwzLDQsMywwIn19',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[18,1],[19,1],[24,1]] },
    // 2
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[13,2]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[14,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[17,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[23,2]] },
    // 6
    { hint: "Every block that still fits this room covers this cell.",
      set: [[3,1]] },
    // 7
    { hint: "No block that still fits this room covers this cell.",
      set: [[11,2]] },
    // 8
    { hint: "No block that still fits this room covers this cell.",
      set: [[12,2]] },
    // 9
    { hint: "No block that still fits this room covers this cell.",
      set: [[16,2]] },
    // 10
    { hint: "No block that still fits this room covers this cell.",
      set: [[22,2]] },
    // 11
    { hint: "Every block that still fits this room covers this cell.",
      set: [[5,1]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[6,2]] },
    // 13
    { hint: "Every block that still fits this room covers this cell.",
      set: [[10,1]] },
    // 14
    { hint: "Suppose C1 is a shaded cell.\nThen B1 and C2 are white cells, since shaded cells in different rooms never share a side.\nNow a rule is broken at B1: Every room has at least one shaded cell.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 15
    { hint: "This room needs 4 shaded cells.",
      set: [[4,1],[8,1],[9,1]] },
    // 16
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[7,2]] },
    // 17
    { hint: "Every room has at least one shaded cell.",
      set: [[1,1]] },
    // 18
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[0,2]] },
    // 19
    { hint: "This room needs 3 shaded cells.",
      set: [[15,1]] },
    // 20
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[20,2]] },
    // 21
    { hint: "Every room has at least one shaded cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
