// Tents, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjksInQiOiIwMDAwMTAwMDAwMTExMDEwMDAwMDAwMDAwMTAwMTAwMDAwMDEwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDExMDAwMTEwMDAwMTAwMDAxMDAwMDAiLCJyIjoiMywxLDIsMSwxLDIsMSwyLDIiLCJjIjoiMSwyLDIsMiwxLDMsMSwxLDIifX0',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[0,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[6,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[7,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[8,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[17,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[18,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[22,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[30,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[31,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[32,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[33,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[36,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[38,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[39,2]] },
    // 15
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[41,2]] },
    // 16
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[42,2]] },
    // 17
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[43,2]] },
    // 18
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[45,2]] },
    // 19
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[46,2]] },
    // 20
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[47,2]] },
    // 21
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[52,2]] },
    // 22
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[53,2]] },
    // 23
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[54,2]] },
    // 24
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[57,2]] },
    // 25
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[62,2]] },
    // 26
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[67,2]] },
    // 27
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[72,2]] },
    // 28
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[77,2]] },
    // 29
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[78,2]] },
    // 30
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[80,2]] },
    // 31
    { hint: "Suppose B1 is an empty cell.\nThen C1, D1 and F1 are tents, since row 1 needs 3 tents. They must go in the open cells.\nNow a rule is broken at C1 and D1: Tents may not touch, not even at a corner. So B1 is a tent.",
      set: [[1,1]] },
    // 32
    { hint: "Tents may not touch, not even at a corner.",
      set: [[9,2]] },
    // 33
    { hint: "Tents may not touch, not even at a corner.",
      set: [[2,2]] },
    // 34
    { hint: "Row 1 needs 3 tents. They must go in the open cells.",
      set: [[3,1],[5,1]] },
    // 35
    { hint: "Tents may not touch, not even at a corner.",
      set: [[13,2]] },
    // 36
    { hint: "Tents may not touch, not even at a corner.",
      set: [[15,2]] },
    // 37
    { hint: "Row 2 needs 1 tent. They must go in the open cells.",
      set: [[16,1]] },
    // 38
    { hint: "Column 8 already has its 1 tent. The rest is grass.",
      set: [[34,2],[61,2],[79,2]] },
    // 39
    { hint: "Tents may not touch, not even at a corner.",
      set: [[24,2]] },
    // 40
    { hint: "Tents may not touch, not even at a corner.",
      set: [[26,2]] },
    // 41
    { hint: "Column 9 needs 2 tents. They must go in the open cells.",
      set: [[44,1],[71,1]] },
    // 42
    { hint: "Row 5 already has its 1 tent. The rest is grass.",
      set: [[37,2],[40,2]] },
    // 43
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[20,1]] },
    // 44
    { hint: "Tents may not touch, not even at a corner.",
      set: [[19,2]] },
    // 45
    { hint: "Tents may not touch, not even at a corner.",
      set: [[21,2]] },
    // 46
    { hint: "Row 3 needs 2 tents. They must go in the open cells.",
      set: [[23,1]] },
    // 47
    { hint: "Tents may not touch, not even at a corner.",
      set: [[29,2]] },
    // 48
    { hint: "Row 4 needs 1 tent. They must go in the open cells.",
      set: [[27,1]] },
    // 49
    { hint: "Column 1 already has its 1 tent. The rest is grass.",
      set: [[63,2]] },
    // 50
    { hint: "Suppose D6 is an empty cell.\nThen F6 and G6 are tents, since row 6 needs 2 tents. They must go in the open cells.\nNow a rule is broken at F6 and G6: Tents may not touch, not even at a corner. So D6 is a tent.",
      set: [[48,1]] },
    // 51
    { hint: "Column 4 already has its 2 tents. The rest is grass.",
      set: [[66,2]] },
    // 52
    { hint: "Tents may not touch, not even at a corner.",
      set: [[56,2]] },
    // 53
    { hint: "Column 3 needs 2 tents. They must go in the open cells.",
      set: [[74,1]] },
    // 54
    { hint: "Tents may not touch, not even at a corner.",
      set: [[58,2]] },
    // 55
    { hint: "Column 5 needs 1 tent. They must go in the open cells.",
      set: [[76,1]] },
    // 56
    { hint: "Row 7 needs 1 tent. They must go in the open cells.",
      set: [[55,1]] },
    // 57
    { hint: "Column 2 already has its 2 tents. The rest is grass.",
      set: [[73,2]] },
    // 58
    { hint: "Tents may not touch, not even at a corner.",
      set: [[68,2]] },
    // 59
    { hint: "Column 6 needs 3 tents. They must go in the open cells.",
      set: [[50,1]] },
    // 60
    { hint: "Row 6 already has its 2 tents. The rest is grass.",
      set: [[51,2]] },
    // 61
    { hint: "Column 7 needs 1 tent. They must go in the open cells.",
      set: [[69,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
