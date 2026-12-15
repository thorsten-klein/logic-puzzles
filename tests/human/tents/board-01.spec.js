// Tents, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjUsInQiOiIxMDAwMDAwMDEwMDAxMDAwMDAwMDAxMDEwIiwiciI6IjAsMywwLDAsMiIsImMiOiIyLDAsMSwwLDIifX0',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[2,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[4,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[6,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[10,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[14,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[15,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[19,2]] },
    // 8
    { hint: "Row 1 has no tents.",
      set: [[1,2],[3,2]] },
    // 9
    { hint: "Column 1 needs 2 tents. They must go in the open cells.",
      set: [[5,1],[20,1]] },
    // 10
    { hint: "Row 2 needs 3 tents. They must go in the open cells.",
      set: [[7,1],[9,1]] },
    // 11
    { hint: "Column 2 has no tents.",
      set: [[11,2],[16,2]] },
    // 12
    { hint: "Row 3 has no tents.",
      set: [[13,2]] },
    // 13
    { hint: "Column 3 already has its 1 tent. The rest is grass.",
      set: [[17,2],[22,2]] },
    // 14
    { hint: "Row 4 has no tents.",
      set: [[18,2]] },
    // 15
    { hint: "Row 5 needs 2 tents. They must go in the open cells.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
