// Tents, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjksInQiOiIxMDAwMDAxMDAwMDEwMDAwMTAwMDAwMDEwMDAwMDAxMDAwMDExMDAxMDAwMDAwMDEwMDEwMDEwMDAxMDAwMDAwMDAwMDAxMDAwMTAwMDAwMDAiLCJyIjoiMiwyLDIsMCwzLDIsMSwzLDAiLCJjIjoiMiwxLDIsMiwxLDIsMiwwLDMifX0',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[3,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[4,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[8,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[13,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[18,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[19,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[28,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[33,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[42,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[43,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[54,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[55,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[61,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[63,2]] },
    // 15
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[65,2]] },
    // 16
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[67,2]] },
    // 17
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[71,2]] },
    // 18
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[75,2]] },
    // 19
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[76,2]] },
    // 20
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[77,2]] },
    // 21
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[79,2]] },
    // 22
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[80,2]] },
    // 23
    { hint: "Row 4 has no tents.",
      set: [[27,2],[29,2],[31,2],[32,2],[34,2]] },
    // 24
    { hint: "Column 8 has no tents.",
      set: [[7,2],[25,2],[52,2],[70,2]] },
    // 25
    { hint: "Row 8 needs 3 tents. They must go in the open cells.",
      set: [[64,1],[66,1],[68,1]] },
    // 26
    { hint: "Column 2 already has its 1 tent. The rest is grass.",
      set: [[1,2],[10,2],[37,2],[46,2]] },
    // 27
    { hint: "Row 1 needs 2 tents. They must go in the open cells.",
      set: [[2,1],[5,1]] },
    // 28
    { hint: "Column 6 already has its 2 tents. The rest is grass.",
      set: [[14,2],[41,2],[59,2]] },
    // 29
    { hint: "Row 5 needs 3 tents. They must go in the open cells.",
      set: [[38,1],[40,1],[44,1]] },
    // 30
    { hint: "Column 3 already has its 2 tents. The rest is grass.",
      set: [[20,2],[56,2],[74,2]] },
    // 31
    { hint: "Column 5 already has its 1 tent. The rest is grass.",
      set: [[22,2],[49,2],[58,2]] },
    // 32
    { hint: "Row 9 has no tents.",
      set: [[72,2],[78,2]] },
    // 33
    { hint: "Column 1 needs 2 tents. They must go in the open cells.",
      set: [[9,1],[45,1]] },
    // 34
    { hint: "Tents may not touch, not even at a corner.",
      set: [[12,2]] },
    // 35
    { hint: "Tents may not touch, not even at a corner.",
      set: [[15,2]] },
    // 36
    { hint: "Row 2 needs 2 tents. They must go in the open cells.",
      set: [[17,1]] },
    // 37
    { hint: "Tents may not touch, not even at a corner.",
      set: [[26,2]] },
    // 38
    { hint: "Row 3 needs 2 tents. They must go in the open cells.",
      set: [[21,1],[24,1]] },
    // 39
    { hint: "Column 4 already has its 2 tents. The rest is grass.",
      set: [[48,2]] },
    // 40
    { hint: "Row 6 needs 2 tents. They must go in the open cells.",
      set: [[51,1]] },
    // 41
    { hint: "Column 7 already has its 2 tents. The rest is grass.",
      set: [[60,2]] },
    // 42
    { hint: "Row 7 needs 1 tent. They must go in the open cells.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
