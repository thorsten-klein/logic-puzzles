// Shimaguni, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwNDAyMDIwMjAxMDQwMjAzMDIwMTAyMDIwMjAyMDIwMjAwMDIwMjAyMDIwMDAwMDAiLCJuIjoiMiwwLDAsMCwyIn19',
  steps: [
    // 1
    { hint: "Every room has at least one shaded cell.",
      set: [[8,1]] },
    // 2
    { hint: "This room needs 2 shaded cells.",
      set: [[1,1],[6,1]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[0,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[2,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[3,2]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[5,2]] },
    // 7
    { hint: "Every room has at least one shaded cell.",
      set: [[10,1]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[7,2]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[11,2]] },
    // 10
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[9,2]] },
    // 11
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[13,2]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[15,2]] },
    // 13
    { hint: "Suppose D4 is a shaded cell.\nThen C4 and D5 are white cells, since shaded cells in different rooms never share a side.\nThen C5 and E5 are shaded cells, since the room at C4 needs 2 shaded cells.\nThen E4 and B5 are white cells, since shaded cells in different rooms never share a side.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[16,1]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[17,2]] },
    // 16
    { hint: "Every block that still fits this room covers this cell.",
      set: [[23,1]] },
    // 17
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 18
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose E3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 20
    { hint: "Suppose E4 is a shaded cell.\nThen E5 is a white cell, since shaded cells in different rooms never share a side.\nThen C5 is a shaded cell, since the room at C4 needs 2 shaded cells.\nThen B5 is a white cell, since shaded cells in different rooms never share a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 21
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[20,1]] },
    // 22
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 23
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[22,2]] },
    // 24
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
