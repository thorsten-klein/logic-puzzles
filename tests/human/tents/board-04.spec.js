// Tents, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjEwLCJ0IjoiMDAwMTAxMDAwMDAxMDAwMDAxMTAxMDAwMTAwMDAxMDAwMDAwMDAwMDAxMDAwMDAwMDEwMDAxMDAwMDAwMDAwMDAwMDEwMDAxMDAwMDEwMDAxMDExMDAwMDAwMDEwMDAwMDEwMCIsInIiOiIyLDIsMiwyLDAsNCwwLDIsMiwzIiwiYyI6IjQsMSwzLDAsMywxLDEsMiwxLDMifX0',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[0,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[9,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[22,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[26,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[32,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[33,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[35,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[36,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[37,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[38,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[44,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[45,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[46,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[47,2]] },
    // 15
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[50,2]] },
    // 16
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[55,2]] },
    // 17
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[56,2]] },
    // 18
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[58,2]] },
    // 19
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[60,2]] },
    // 20
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[62,2]] },
    // 21
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[64,2]] },
    // 22
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[65,2]] },
    // 23
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[69,2]] },
    // 24
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[74,2]] },
    // 25
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[78,2]] },
    // 26
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[79,2]] },
    // 27
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[85,2]] },
    // 28
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[88,2]] },
    // 29
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[89,2]] },
    // 30
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[94,2]] },
    // 31
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[95,2]] },
    // 32
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[99,2]] },
    // 33
    { hint: "Column 4 has no tents.",
      set: [[13,2],[23,2],[43,2],[63,2],[73,2],[93,2]] },
    // 34
    { hint: "Row 5 has no tents.",
      set: [[40,2],[42,2],[48,2]] },
    // 35
    { hint: "Column 1 needs 4 tents. They must go in the open cells.",
      set: [[10,1],[30,1],[70,1],[90,1]] },
    // 36
    { hint: "Row 7 has no tents.",
      set: [[61,2],[66,2],[68,2]] },
    // 37
    { hint: "Column 10 needs 3 tents. They must go in the open cells.",
      set: [[19,1],[39,1],[59,1]] },
    // 38
    { hint: "Row 2 already has its 2 tents. The rest is grass.",
      set: [[12,2],[14,2],[15,2],[16,2]] },
    // 39
    { hint: "Row 4 already has its 2 tents. The rest is grass.",
      set: [[31,2],[34,2]] },
    // 40
    { hint: "Column 5 needs 3 tents. They must go in the open cells.",
      set: [[4,1],[54,1],[84,1]] },
    // 41
    { hint: "Tents may not touch, not even at a corner.",
      set: [[1,2]] },
    // 42
    { hint: "Tents may not touch, not even at a corner.",
      set: [[8,2]] },
    // 43
    { hint: "Tents may not touch, not even at a corner.",
      set: [[21,2]] },
    // 44
    { hint: "Tents may not touch, not even at a corner.",
      set: [[28,2]] },
    // 45
    { hint: "Row 3 needs 2 tents. They must go in the open cells.",
      set: [[25,1],[27,1]] },
    // 46
    { hint: "Column 6 already has its 1 tent. The rest is grass.",
      set: [[75,2]] },
    // 47
    { hint: "Column 9 needs 1 tent. They must go in the open cells.",
      set: [[98,1]] },
    // 48
    { hint: "Tents may not touch, not even at a corner.",
      set: [[81,2]] },
    // 49
    { hint: "Column 2 needs 1 tent. They must go in the open cells.",
      set: [[51,1]] },
    // 50
    { hint: "Tents may not touch, not even at a corner.",
      set: [[52,2]] },
    // 51
    { hint: "Column 3 needs 3 tents. They must go in the open cells.",
      set: [[2,1],[72,1],[92,1]] },
    // 52
    { hint: "Row 1 already has its 2 tents. The rest is grass.",
      set: [[6,2],[7,2]] },
    // 53
    { hint: "Row 6 needs 4 tents. They must go in the open cells.",
      set: [[57,1]] },
    // 54
    { hint: "Row 8 already has its 2 tents. The rest is grass.",
      set: [[77,2]] },
    // 55
    { hint: "Column 8 already has its 2 tents. The rest is grass.",
      set: [[87,2]] },
    // 56
    { hint: "Row 9 needs 2 tents. They must go in the open cells.",
      set: [[86,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
