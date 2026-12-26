// Tents, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjEyLCJ0IjoiMDAwMTAxMDEwMDEwMDAxMDEwMDAxMDAxMTAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAxMDAxMDAwMDEwMDAwMDAwMTAwMDAwMDAxMDEwMDEwMDAwMDAwMTAwMDAwMDAwMDAxMDAwMDAwMDEwMTAwMDEwMDAwMDAwMTAwMDAwMDExMDAxMDAxMDAwMDAwMDAwIiwiciI6IjQsMiwzLDEsMywxLDQsMSwyLDMsMiwxIiwiYyI6IjMsMiwzLDIsMywyLDIsMSwxLDMsMiwzIn19',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[0,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[1,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[18,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[27,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[29,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[30,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[31,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[37,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[39,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[40,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[42,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[43,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[44,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[47,2]] },
    // 15
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[48,2]] },
    // 16
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[55,2]] },
    // 17
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[56,2]] },
    // 18
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[60,2]] },
    // 19
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[61,2]] },
    // 20
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[63,2]] },
    // 21
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[68,2]] },
    // 22
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[69,2]] },
    // 23
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[71,2]] },
    // 24
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[72,2]] },
    // 25
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[81,2]] },
    // 26
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[82,2]] },
    // 27
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[83,2]] },
    // 28
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[84,2]] },
    // 29
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[85,2]] },
    // 30
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[89,2]] },
    // 31
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[90,2]] },
    // 32
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[92,2]] },
    // 33
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[93,2]] },
    // 34
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[95,2]] },
    // 35
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[101,2]] },
    // 36
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[102,2]] },
    // 37
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[103,2]] },
    // 38
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[104,2]] },
    // 39
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[114,2]] },
    // 40
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[117,2]] },
    // 41
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[123,2]] },
    // 42
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[125,2]] },
    // 43
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[136,2]] },
    // 44
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[137,2]] },
    // 45
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[138,2]] },
    // 46
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[141,2]] },
    // 47
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[142,2]] },
    // 48
    { hint: "Suppose F6 is a tent.\nThen F7 and G7 are empty cells, since tents may not touch, not even at a corner.\nNow a rule is broken at A7, B7, C7, D7, E7, F7, G7, H7, I7, J7, K7 and L7: Row 7 needs 4 tents. They must go in the open cells. So F6 is an empty cell.",
      set: [[65,2]] },
    // 49
    { hint: "Suppose B7 is an empty cell.\nThen D7, F7, G7 and I7 are tents, since row 7 needs 4 tents. They must go in the open cells.\nNow a rule is broken at F7 and G7: Tents may not touch, not even at a corner. So B7 is a tent.",
      set: [[73,1]] },
    // 50
    { hint: "Tents may not touch, not even at a corner.",
      set: [[62,2]] },
    // 51
    { hint: "Tents may not touch, not even at a corner.",
      set: [[86,2]] },
    // 52
    { hint: "Suppose D7 is an empty cell.\nThen F7, G7 and I7 are tents, since row 7 needs 4 tents. They must go in the open cells.\nNow a rule is broken at F7 and G7: Tents may not touch, not even at a corner. So D7 is a tent.",
      set: [[75,1]] },
    // 53
    { hint: "Tents may not touch, not even at a corner.",
      set: [[64,2]] },
    // 54
    { hint: "Tents may not touch, not even at a corner.",
      set: [[88,2]] },
    // 55
    { hint: "Suppose I7 is an empty cell.\nThen F7 and G7 are tents, since row 7 needs 4 tents. They must go in the open cells.\nNow a rule is broken at F7 and G7: Tents may not touch, not even at a corner. So I7 is a tent.",
      set: [[80,1]] },
    // 56
    { hint: "Column 9 already has its 1 tent. The rest is grass.",
      set: [[8,2],[32,2],[116,2],[140,2]] },
    // 57
    { hint: "Tents may not touch, not even at a corner.",
      set: [[67,2]] },
    // 58
    { hint: "Row 6 needs 1 tent. They must go in the open cells.",
      set: [[70,1]] },
    // 59
    { hint: "Tents may not touch, not even at a corner.",
      set: [[57,2]] },
    // 60
    { hint: "Tents may not touch, not even at a corner.",
      set: [[59,2]] },
    // 61
    { hint: "Tents may not touch, not even at a corner.",
      set: [[91,2]] },
    // 62
    { hint: "Row 8 needs 1 tent. They must go in the open cells.",
      set: [[94,1]] },
    // 63
    { hint: "Column 11 already has its 2 tents. The rest is grass.",
      set: [[22,2],[34,2],[46,2],[118,2],[130,2]] },
    // 64
    { hint: "Tents may not touch, not even at a corner.",
      set: [[105,2]] },
    // 65
    { hint: "Tents may not touch, not even at a corner.",
      set: [[107,2]] },
    // 66
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[129,1]] },
    // 67
    { hint: "Suppose B2 is a tent.\nThen B3 and C3 are empty cells, since tents may not touch, not even at a corner.\nNow a rule is broken at A3, B3, C3, D3, E3, F3, G3, H3, I3, J3, K3 and L3: Row 3 needs 3 tents. They must go in the open cells. So B2 is an empty cell.",
      set: [[13,2]] },
    // 68
    { hint: "Suppose E3 is an empty cell.\nThen B3, C3 and L3 are tents, since row 3 needs 3 tents. They must go in the open cells.\nNow a rule is broken at B3 and C3: Tents may not touch, not even at a corner. So E3 is a tent.",
      set: [[28,1]] },
    // 69
    { hint: "Tents may not touch, not even at a corner.",
      set: [[15,2]] },
    // 70
    { hint: "Tents may not touch, not even at a corner.",
      set: [[17,2]] },
    // 71
    { hint: "Tents may not touch, not even at a corner.",
      set: [[41,2]] },
    // 72
    { hint: "Column 6 needs 2 tents. They must go in the open cells.",
      set: [[77,1],[113,1]] },
    // 73
    { hint: "Row 7 already has its 4 tents. The rest is grass.",
      set: [[78,2]] },
    // 74
    { hint: "Tents may not touch, not even at a corner.",
      set: [[100,2]] },
    // 75
    { hint: "Tents may not touch, not even at a corner.",
      set: [[124,2]] },
    // 76
    { hint: "Column 5 needs 3 tents. They must go in the open cells.",
      set: [[4,1],[52,1]] },
    // 77
    { hint: "Tents may not touch, not even at a corner.",
      set: [[51,2]] },
    // 78
    { hint: "Row 5 needs 3 tents. They must go in the open cells.",
      set: [[49,1],[54,1]] },
    // 79
    { hint: "Column 2 already has its 2 tents. The rest is grass.",
      set: [[25,2],[97,2],[109,2],[121,2],[133,2]] },
    // 80
    { hint: "Row 3 needs 3 tents. They must go in the open cells.",
      set: [[26,1],[35,1]] },
    // 81
    { hint: "Row 9 needs 2 tents. They must go in the open cells.",
      set: [[96,1],[99,1]] },
    // 82
    { hint: "Column 4 already has its 2 tents. The rest is grass.",
      set: [[111,2],[135,2]] },
    // 83
    { hint: "Tents may not touch, not even at a corner.",
      set: [[38,2]] },
    // 84
    { hint: "Tents may not touch, not even at a corner.",
      set: [[36,2]] },
    // 85
    { hint: "Column 1 needs 3 tents. They must go in the open cells.",
      set: [[12,1],[132,1]] },
    // 86
    { hint: "Row 4 needs 1 tent. They must go in the open cells.",
      set: [[45,1]] },
    // 87
    { hint: "Row 12 already has its 1 tent. The rest is grass.",
      set: [[139,2],[143,2]] },
    // 88
    { hint: "Column 12 needs 3 tents. They must go in the open cells.",
      set: [[11,1],[119,1]] },
    // 89
    { hint: "Tents may not touch, not even at a corner.",
      set: [[110,2]] },
    // 90
    { hint: "Column 3 needs 3 tents. They must go in the open cells.",
      set: [[2,1],[122,1]] },
    // 91
    { hint: "Row 10 needs 3 tents. They must go in the open cells.",
      set: [[115,1]] },
    // 92
    { hint: "Column 8 already has its 1 tent. The rest is grass.",
      set: [[19,2]] },
    // 93
    { hint: "Row 2 needs 2 tents. They must go in the open cells.",
      set: [[21,1]] },
    // 94
    { hint: "Column 10 already has its 3 tents. The rest is grass.",
      set: [[9,2]] },
    // 95
    { hint: "Row 1 needs 4 tents. They must go in the open cells.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
