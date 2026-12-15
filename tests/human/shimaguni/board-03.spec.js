// Shimaguni, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMDA0MDIwMjAwMDQwNDAyMDIwNDA0MDQwNDA0MDQwNDAxMDEwNDA0MDMwMTAxMDEiLCJuIjoiMywyLDMsMCwwIn19',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[0,1],[1,1],[5,1]] },
    // 2
    { hint: "Every room has at least one shaded cell.",
      set: [[21,1]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[2,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[6,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[16,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[20,2]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[22,2]] },
    // 9
    { hint: "Suppose E4 is a shaded cell.\nThen D4 and E5 are white cells, since shaded cells in different rooms never share a side.\nThen C4 and D5 are shaded cells, since the room at C4 needs 2 shaded cells.\nThen C3 is a white cell, since shaded cells in different rooms never share a side.\nNow a rule is broken.\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[7,1]] },
    // 13
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[8,2]] },
    // 14
    { hint: "This room needs 3 shaded cells.",
      set: [[9,1]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[14,2]] },
    // 16
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 17
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 18
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 19
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[17,2]] },
    // 20
    { hint: "Every block that still fits this room covers this cell.",
      set: [[23,1]] },
    // 21
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 22
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[18,2]] },
    // 23
    { hint: "This room needs 2 shaded cells.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
