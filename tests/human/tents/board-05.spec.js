// Tents, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjEyLCJ0IjoiMDEwMTAwMDAwMDAwMDAwMDEwMDAxMDAwMDEwMDAwMTAwMDAwMDAwMDAwMDAwMDAxMDAwMTAwMDAxMTAwMDAwMDEwMDAwMDEwMTAwMTAwMTEwMDAwMDEwMDAwMDAwMDAwMDAwMDExMDAxMDAwMDAwMDAwMDAwMDEwMDAwMDEwMTAwMDAxMDEwMTAwMDEwMDAwIiwiciI6IjMsMSwzLDEsMywxLDMsMSwzLDIsMCw2IiwiYyI6IjIsMiw0LDEsNCwxLDMsMCwzLDIsMiwzIn19',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[5,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[6,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[7,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[9,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[10,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[11,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[12,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[14,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[22,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[23,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[27,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[33,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[34,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[36,2]] },
    // 15
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[38,2]] },
    // 16
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[40,2]] },
    // 17
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[41,2]] },
    // 18
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[43,2]] },
    // 19
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[48,2]] },
    // 20
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[49,2]] },
    // 21
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[53,2]] },
    // 22
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[54,2]] },
    // 23
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[61,2]] },
    // 24
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[62,2]] },
    // 25
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[81,2]] },
    // 26
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[83,2]] },
    // 27
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[93,2]] },
    // 28
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[94,2]] },
    // 29
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[95,2]] },
    // 30
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[96,2]] },
    // 31
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[98,2]] },
    // 32
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[107,2]] },
    // 33
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[108,2]] },
    // 34
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[109,2]] },
    // 35
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[110,2]] },
    // 36
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[111,2]] },
    // 37
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[115,2]] },
    // 38
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[120,2]] },
    // 39
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[122,2]] },
    // 40
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[128,2]] },
    // 41
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[129,2]] },
    // 42
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[137,2]] },
    // 43
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[141,2]] },
    // 44
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[142,2]] },
    // 45
    { hint: "Column 8 has no tents.",
      set: [[19,2],[31,2],[55,2],[67,2],[91,2],[103,2],[127,2]] },
    // 46
    { hint: "Row 11 has no tents.",
      set: [[121,2],[123,2],[125,2],[130,2]] },
    // 47
    { hint: "Row 12 needs 6 tents. They must go in the open cells.",
      set: [[132,1],[134,1],[136,1],[138,1],[140,1],[143,1]] },
    // 48
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[80,1]] },
    // 49
    { hint: "Tents may not touch, not even at a corner.",
      set: [[68,2]] },
    // 50
    { hint: "Tents may not touch, not even at a corner.",
      set: [[69,2]] },
    // 51
    { hint: "Tents may not touch, not even at a corner.",
      set: [[92,2]] },
    // 52
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[44,1]] },
    // 53
    { hint: "Row 4 already has its 1 tent. The rest is grass.",
      set: [[37,2],[39,2],[42,2],[45,2],[46,2]] },
    // 54
    { hint: "Column 9 already has its 3 tents. The rest is grass.",
      set: [[8,2],[32,2],[116,2]] },
    // 55
    { hint: "Row 1 needs 3 tents. They must go in the open cells.",
      set: [[0,1],[2,1],[4,1]] },
    // 56
    { hint: "Column 1 already has its 2 tents. The rest is grass.",
      set: [[24,2],[60,2],[84,2]] },
    // 57
    { hint: "Tents may not touch, not even at a corner.",
      set: [[13,2]] },
    // 58
    { hint: "Column 2 needs 2 tents. They must go in the open cells.",
      set: [[73,1],[97,1]] },
    // 59
    { hint: "Tents may not touch, not even at a corner.",
      set: [[15,2]] },
    // 60
    { hint: "Tents may not touch, not even at a corner.",
      set: [[17,2]] },
    // 61
    { hint: "Tents may not touch, not even at a corner.",
      set: [[74,2]] },
    // 62
    { hint: "Tents may not touch, not even at a corner.",
      set: [[86,2]] },
    // 63
    { hint: "Column 3 needs 4 tents. They must go in the open cells.",
      set: [[26,1],[50,1]] },
    // 64
    { hint: "Tents may not touch, not even at a corner.",
      set: [[63,2]] },
    // 65
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[21,1]] },
    // 66
    { hint: "Row 2 already has its 1 tent. The rest is grass.",
      set: [[18,2]] },
    // 67
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[29,1]] },
    // 68
    { hint: "Column 6 already has its 1 tent. The rest is grass.",
      set: [[65,2],[77,2],[89,2],[113,2]] },
    // 69
    { hint: "Tents may not touch, not even at a corner.",
      set: [[28,2]] },
    // 70
    { hint: "Row 3 needs 3 tents. They must go in the open cells.",
      set: [[35,1]] },
    // 71
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[58,1]] },
    // 72
    { hint: "Tents may not touch, not even at a corner.",
      set: [[59,2]] },
    // 73
    { hint: "Row 5 needs 3 tents. They must go in the open cells.",
      set: [[52,1]] },
    // 74
    { hint: "Tents may not touch, not even at a corner.",
      set: [[71,2]] },
    // 75
    { hint: "Row 6 needs 1 tent. They must go in the open cells.",
      set: [[66,1]] },
    // 76
    { hint: "Column 12 needs 3 tents. They must go in the open cells.",
      set: [[119,1]] },
    // 77
    { hint: "Tents may not touch, not even at a corner.",
      set: [[106,2]] },
    // 78
    { hint: "Column 11 needs 2 tents. They must go in the open cells.",
      set: [[82,1]] },
    // 79
    { hint: "Row 7 already has its 3 tents. The rest is grass.",
      set: [[76,2]] },
    // 80
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[87,1]] },
    // 81
    { hint: "Column 4 already has its 1 tent. The rest is grass.",
      set: [[99,2]] },
    // 82
    { hint: "Row 8 already has its 1 tent. The rest is grass.",
      set: [[88,2],[90,2]] },
    // 83
    { hint: "Column 5 needs 4 tents. They must go in the open cells.",
      set: [[112,1]] },
    // 84
    { hint: "Row 9 needs 3 tents. They must go in the open cells.",
      set: [[102,1],[105,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
