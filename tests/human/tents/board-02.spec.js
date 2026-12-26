// Tents, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjcsInQiOiIwMDAwMDAwMDEwMDAxMDAwMDAwMDAwMTAwMDAxMDAxMDEwMDAwMDAwMDEwMTAwMTAwIiwiciI6IjEsMSwwLDMsMSwxLDIiLCJjIjoiMSwxLDIsMSwxLDEsMiJ9fQ',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[0,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[2,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[3,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[4,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[6,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[10,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[14,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[16,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[17,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[18,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[24,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[28,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[35,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[38,2]] },
    // 15
    { hint: "Row 3 has no tents.",
      set: [[15,2],[19,2],[20,2]] },
    // 16
    { hint: "Suppose A4 is an empty cell.\nThen C4, E4 and F4 are tents, since row 4 needs 3 tents. They must go in the open cells.\nNow a rule is broken at E4 and F4: Tents may not touch, not even at a corner. So A4 is a tent.",
      set: [[21,1]] },
    // 17
    { hint: "Column 1 already has its 1 tent. The rest is grass.",
      set: [[7,2],[42,2]] },
    // 18
    { hint: "Tents may not touch, not even at a corner.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose C4 is an empty cell.\nThen E4 and F4 are tents, since row 4 needs 3 tents. They must go in the open cells.\nNow a rule is broken at E4 and F4: Tents may not touch, not even at a corner. So C4 is a tent.",
      set: [[23,1]] },
    // 20
    { hint: "Tents may not touch, not even at a corner.",
      set: [[31,2]] },
    // 21
    { hint: "Column 4 needs 1 tent. They must go in the open cells.",
      set: [[45,1]] },
    // 22
    { hint: "Tents may not touch, not even at a corner.",
      set: [[37,2],[44,2]] },
    // 23
    { hint: "Column 3 needs 2 tents. They must go in the open cells.",
      set: [[9,1]] },
    // 24
    { hint: "Row 2 already has its 1 tent. The rest is grass.",
      set: [[11,2],[13,2]] },
    // 25
    { hint: "Column 7 needs 2 tents. They must go in the open cells.",
      set: [[34,1],[48,1]] },
    // 26
    { hint: "Row 5 already has its 1 tent. The rest is grass.",
      set: [[33,2]] },
    // 27
    { hint: "Row 7 already has its 2 tents. The rest is grass.",
      set: [[47,2]] },
    // 28
    { hint: "Tents may not touch, not even at a corner.",
      set: [[1,2]] },
    // 29
    { hint: "Row 1 needs 1 tent. They must go in the open cells.",
      set: [[5,1]] },
    // 30
    { hint: "Column 2 needs 1 tent. They must go in the open cells.",
      set: [[36,1]] },
    // 31
    { hint: "Row 6 already has its 1 tent. The rest is grass.",
      set: [[39,2],[40,2]] },
    // 32
    { hint: "Column 5 needs 1 tent. They must go in the open cells.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
