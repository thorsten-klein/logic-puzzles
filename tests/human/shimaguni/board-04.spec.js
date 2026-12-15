// Shimaguni, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwMTAxMDEwMTAxMDMwNDA0MDQwMzAzMDQwNDA0MDAwMzAzMDIwMjAwMDMwMzAyMDIiLCJuIjoiMiw0LDQsMCwwIn19',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[15,1],[20,1]] },
    // 2
    { hint: "This room needs 4 shaded cells.",
      set: [[18,1],[19,1],[23,1],[24,1]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[13,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[14,2]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[16,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[17,2]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[21,2]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[22,2]] },
    // 10
    { hint: "Every block that still fits this room covers this cell.",
      set: [[1,1]] },
    // 11
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[6,2]] },
    // 12
    { hint: "Every room has at least one shaded cell.",
      set: [[11,1]] },
    // 13
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[12,2]] },
    // 14
    { hint: "Every block that still fits this room covers this cell.",
      set: [[2,1]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[7,2]] },
    // 16
    { hint: "Suppose E1 is a shaded cell.\nThen E2 is a white cell, since shaded cells in different rooms never share a side.\nThen D2 is a shaded cell, since every room has at least one shaded cell.\nThen D1 is a white cell, since shaded cells in different rooms never share a side.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 17
    { hint: "Every block that still fits this room covers this cell.",
      set: [[0,1]] },
    // 18
    { hint: "Suppose D2 is a white cell.\nThen E2 is a shaded cell, since every room has at least one shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 19
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[3,2]] },
    // 20
    { hint: "This room needs 4 shaded cells.",
      set: [[5,1]] },
    // 21
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
