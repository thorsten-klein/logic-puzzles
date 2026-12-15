// Tents, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tents', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoidGVudHMiLCJkIjp7Im4iOjEwLCJ0IjoiMDAwMDEwMDAxMDAxMDAwMDAxMDAwMDAxMDAxMDAwMDAwMDAwMDAwMTEwMDEwMDAwMDAwMDAxMTAwMDAwMDAwMDAwMTAwMTAxMDEwMTAwMDAwMDAwMDAwMTAxMDAxMDAwMDAwMCIsInIiOiIzLDAsMiwxLDIsMywyLDIsMSwzIiwiYyI6IjIsMiwyLDEsMywxLDIsMiwxLDMifX0',
  steps: [
    // 1
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[0,2]] },
    // 2
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[2,2]] },
    // 3
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[6,2]] },
    // 4
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[15,2]] },
    // 5
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[19,2]] },
    // 6
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[20,2]] },
    // 7
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[28,2]] },
    // 8
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[31,2]] },
    // 9
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[32,2]] },
    // 10
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[34,2]] },
    // 11
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[35,2]] },
    // 12
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[37,2]] },
    // 13
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[45,2]] },
    // 14
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[46,2]] },
    // 15
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[47,2]] },
    // 16
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[48,2]] },
    // 17
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[51,2]] },
    // 18
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[57,2]] },
    // 19
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[58,2]] },
    // 20
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[60,2]] },
    // 21
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[62,2]] },
    // 22
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[78,2]] },
    // 23
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[80,2]] },
    // 24
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[84,2]] },
    // 25
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[90,2]] },
    // 26
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[94,2]] },
    // 27
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[95,2]] },
    // 28
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[96,2]] },
    // 29
    { hint: "No tree is next to this cell, so no tent can go here.",
      set: [[98,2]] },
    // 30
    { hint: "Row 2 has no tents.",
      set: [[10,2],[12,2],[13,2],[14,2],[16,2],[18,2]] },
    // 31
    { hint: "Suppose B5 is a tent.\nThen A4, C5, A6 and C6 are empty cells, since tents may not touch, not even at a corner.\nThen D7 is a tent, since this tree needs a tent next to it, and only one side is left.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8, A9 and A10: Column 1 already has its 2 tents. The rest is grass.\nThat is not possible, so B5 must stay empty.",
      set: [[41,2]] },
    // 32
    { hint: "Suppose B7 is a tent.\nThen A6, C6, A8 and C8 are empty cells, since tents may not touch, not even at a corner.\nThen A4 and D7 are tents, since this tree needs a tent next to it, and only one side is left.\nNow a rule is broken at A1, A2, A3, A4, A5, A6, A7, A8, A9 and A10: Column 1 already has its 2 tents. The rest is grass.\nThat is not possible, so B7 must stay empty.",
      set: [[61,2]] },
    // 33
    { hint: "Suppose E3 is an empty cell.\nThen E5, E7 and E8 are tents, since column 5 needs 3 tents. They must go in the open cells.\nThen D4, F6, D7 and F7 are empty cells, since tents may not touch, not even at a corner.\nNow a rule is broken at D7, E7, D8 and E8: Tents may not touch, not even at a corner.\nThat is not possible, so E3 must be a tent.",
      set: [[24,1]] },
    // 34
    { hint: "Tents may not touch, not even at a corner.",
      set: [[25,2]] },
    // 35
    { hint: "Tents may not touch, not even at a corner.",
      set: [[33,2]] },
    // 36
    { hint: "Suppose I4 is a tent.\nThen A4 and G4 are empty cells, since row 4 already has its 1 tent. The rest is grass.\nThen I7 and I9 are empty cells, since column 9 already has its 1 tent. The rest is grass.\nThen H3, J3 and J5 are empty cells, since tents may not touch, not even at a corner.\nThen H1 is a tent, since this tree needs a tent next to it, and only one side is left.\nNow a rule is broken at G2, G4, F3 and H3: This tree needs a tent next to it, and only one side is left.\nThat is not possible, so I4 must stay empty.",
      set: [[38,2]] },
    // 37
    { hint: "Suppose J8 is a tent.\nThen I7 and I9 are empty cells, since tents may not touch, not even at a corner.\nNow a rule is broken at I1, I2, I3, I4, I5, I6, I7, I8, I9 and I10: Column 9 already has its 1 tent. The rest is grass.\nThat is not possible, so J8 must stay empty.",
      set: [[79,2]] },
    // 38
    { hint: "Suppose J10 is an empty cell.\nThen B10, D10 and H10 are tents, since row 10 needs 3 tents. They must go in the open cells.\nThen B9, C9, D9, G9 and I9 are empty cells, since tents may not touch, not even at a corner.\nNow a rule is broken at J8, J10 and I9: This tree needs a tent next to it, and only one side is left.\nThat is not possible, so J10 must be a tent.",
      set: [[99,1]] },
    // 39
    { hint: "Tents may not touch, not even at a corner.",
      set: [[88,2]] },
    // 40
    { hint: "Column 9 needs 1 tent. They must go in the open cells.",
      set: [[68,1]] },
    // 41
    { hint: "Tents may not touch, not even at a corner.",
      set: [[67,2]] },
    // 42
    { hint: "Tents may not touch, not even at a corner.",
      set: [[59,2]] },
    // 43
    { hint: "Tents may not touch, not even at a corner.",
      set: [[77,2]] },
    // 44
    { hint: "Suppose C6 is an empty cell.\nThen A6, F6 and G6 are tents, since row 6 needs 3 tents. They must go in the open cells.\nThen F1, F7 and F9 are empty cells, since column 6 already has its 1 tent. The rest is grass.\nThen E5 is an empty cell, since tents may not touch, not even at a corner.\nNow a rule is broken at F5, G5, F6 and G6: Tents may not touch, not even at a corner.\nThat is not possible, so C6 must be a tent.",
      set: [[52,1]] },
    // 45
    { hint: "Tents may not touch, not even at a corner.",
      set: [[42,2]] },
    // 46
    { hint: "Row 5 needs 2 tents. They must go in the open cells.",
      set: [[44,1],[49,1]] },
    // 47
    { hint: "Tents may not touch, not even at a corner.",
      set: [[55,2]] },
    // 48
    { hint: "Row 6 needs 3 tents. They must go in the open cells.",
      set: [[50,1],[56,1]] },
    // 49
    { hint: "Tents may not touch, not even at a corner.",
      set: [[63,2]] },
    // 50
    { hint: "Tents may not touch, not even at a corner.",
      set: [[65,2]] },
    // 51
    { hint: "Row 7 needs 2 tents. They must go in the open cells.",
      set: [[64,1]] },
    // 52
    { hint: "Column 5 already has its 3 tents. The rest is grass.",
      set: [[74,2]] },
    // 53
    { hint: "Suppose B9 is a tent.\nThen C9, D9, F9 and G9 are empty cells, since row 9 already has its 1 tent. The rest is grass.\nThen A8, C8 and B10 are empty cells, since tents may not touch, not even at a corner.\nNow a rule is broken at D7, D9, C8 and E8: This tree needs a tent next to it, and only one side is left.\nThat is not possible, so B9 must stay empty.",
      set: [[81,2]] },
    // 54
    { hint: "Suppose C9 is a tent.\nThen C3 and C8 are empty cells, since column 3 already has its 2 tents. The rest is grass.\nThen A8 and G8 are tents, since row 8 needs 2 tents. They must go in the open cells.\nThen D9, F9 and G9 are empty cells, since row 9 already has its 1 tent. The rest is grass.\nThen B10 and D10 are empty cells, since tents may not touch, not even at a corner.\nNow a rule is broken at D7, D9, C8 and E8: This tree needs a tent next to it, and only one side is left.\nThat is not possible, so C9 must stay empty.",
      set: [[82,2]] },
    // 55
    { hint: "Suppose G9 is a tent.\nThen G4 and G8 are empty cells, since column 7 already has its 2 tents. The rest is grass.\nThen A8 and C8 are tents, since row 8 needs 2 tents. They must go in the open cells.\nThen D9 and F9 are empty cells, since row 9 already has its 1 tent. The rest is grass.\nThen H10 is an empty cell, since tents may not touch, not even at a corner.\nThen H3 is a tent, since this tree needs a tent next to it, and only one side is left.\nNow a rule is broken at F7, F9, E8 and G8: This tree needs a tent next to it, and only one side is left.\nThat is not possible, so G9 must stay empty.",
      set: [[86,2]] },
    // 56
    { hint: "This tree needs a tent next to it, and only one side is left.",
      set: [[97,1]] },
    // 57
    { hint: "Suppose D1 is an empty cell.\nThen F1 is a tent, since this tree needs a tent next to it, and only one side is left.\nThen F9 is an empty cell, since column 6 already has its 1 tent. The rest is grass.\nThen D9 is a tent, since row 9 needs 1 tent. They must go in the open cells.\nThen C8 and D10 are empty cells, since tents may not touch, not even at a corner.\nThen A8, G8 and B10 are tents, since this tree needs a tent next to it, and only one side is left.\nThen A4 is an empty cell, since column 1 already has its 2 tents. The rest is grass.\nThen C3 is a tent, since column 3 needs 2 tents. They must go in the open cells.\nThen G4 is a tent, since row 4 needs 1 tent. They must go in the open cells.\nNow a rule is broken at G1, G2, G3, G4, G5, G6, G7, G8, G9 and G10: Column 7 already has its 2 tents. The rest is grass.\nThat is not possible, so D1 must be a tent.",
      set: [[3,1]] },
    // 58
    { hint: "Column 4 already has its 1 tent. The rest is grass.",
      set: [[83,2],[93,2]] },
    // 59
    { hint: "Row 9 needs 1 tent. They must go in the open cells.",
      set: [[85,1]] },
    // 60
    { hint: "Column 6 already has its 1 tent. The rest is grass.",
      set: [[5,2]] },
    // 61
    { hint: "Row 10 needs 3 tents. They must go in the open cells.",
      set: [[91,1]] },
    // 62
    { hint: "Tents may not touch, not even at a corner.",
      set: [[76,2]] },
    // 63
    { hint: "Column 7 needs 2 tents. They must go in the open cells.",
      set: [[36,1]] },
    // 64
    { hint: "Row 4 already has its 1 tent. The rest is grass.",
      set: [[30,2]] },
    // 65
    { hint: "Column 1 needs 2 tents. They must go in the open cells.",
      set: [[70,1]] },
    // 66
    { hint: "Row 8 needs 2 tents. They must go in the open cells.",
      set: [[72,1]] },
    // 67
    { hint: "Column 3 already has its 2 tents. The rest is grass.",
      set: [[22,2]] },
    // 68
    { hint: "Tents may not touch, not even at a corner.",
      set: [[27,2]] },
    // 69
    { hint: "Column 8 needs 2 tents. They must go in the open cells.",
      set: [[7,1]] },
    // 70
    { hint: "Suppose B1 is a tent.\nThen J1 is an empty cell, since row 1 already has its 3 tents. The rest is grass.\nThen B3 is an empty cell, since column 2 already has its 2 tents. The rest is grass.\nThen J3 is a tent, since row 3 needs 2 tents. They must go in the open cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must stay empty.",
      set: [[1,2]] },
    // 71
    { hint: "Row 1 needs 3 tents. They must go in the open cells.",
      set: [[9,1]] },
    // 72
    { hint: "Column 2 needs 2 tents. They must go in the open cells.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
