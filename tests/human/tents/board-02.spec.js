// Tents, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjcsInQiOiIwMDAxMDAwMDEwMDEwMDEwMDAxMTAwMDAwMDAwMDAwMDAwMDAwMTAwMDEwMDAxMDAwIiwiciI6IjIsMSwyLDEsMSwxLDEiLCJjIjoiMiwxLDEsMSwyLDAsMiJ9fQ',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[0,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[5,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[6,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[13,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[16,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[22,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[23,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[24,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[27,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[28,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[29,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[31,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[32,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[33,2]] },
    // 15
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[35,2]] },
    // 16
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[39,2]] },
    // 17
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[42,2]] },
    // 18
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[43,2]] },
    // 19
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[47,2]] },
    // 20
    { hint: "Column 1 needs 2 tents. They must go in the open cells.",
      set: [[7,1],[21,1]] },
    // 21
    { hint: "Row 2 already has its 1 tent. The rest is grass.",
      set: [[9,2],[10,2],[12,2]] },
    // 22
    { hint: "Row 4 already has its 1 tent. The rest is grass.",
      set: [[25,2],[26,2]] },
    // 23
    { hint: "Column 5 needs 2 tents. They must go in the open cells.",
      set: [[4,1],[46,1]] },
    // 24
    { hint: "Column 6 has no tents.",
      set: [[40,2]] },
    // 25
    { hint: "Row 7 already has its 1 tent. The rest is grass.",
      set: [[44,2],[48,2]] },
    // 26
    { hint: "Column 7 needs 2 tents. They must go in the open cells.",
      set: [[20,1],[34,1]] },
    // 27
    { hint: "Row 5 already has its 1 tent. The rest is grass.",
      set: [[30,2]] },
    // 28
    { hint: "Column 3 needs 1 tent. They must go in the open cells.",
      set: [[2,1]] },
    // 29
    { hint: "Row 1 already has its 2 tents. The rest is grass.",
      set: [[1,2]] },
    // 30
    { hint: "Tents may not touch, not even at a corner.",
      set: [[15,2]] },
    // 31
    { hint: "Column 2 needs 1 tent. They must go in the open cells.",
      set: [[36,1]] },
    // 32
    { hint: "Row 3 needs 2 tents. They must go in the open cells.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
