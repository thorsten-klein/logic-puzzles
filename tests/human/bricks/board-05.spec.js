// Bricks, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo4LCJnIjoiMCw2LDAsNSw4LDAsMCwwLDAsMCw0LDAsMCwwLDMsMCwwLDAsMCw3LDAsMCwwLDEsMCwwLDAsMCwxLDgsMCw3LDAsNywwLDIsMCwwLDYsMCw1LDAsMCwwLDAsMCwwLDAsMCw4LDAsMCw1LDAsMCwwLDMsMCwyLDAsNCwwLDAsMCIsIngiOiIxMDAxMDEwMDAwMDEwMDEwMDEwMTAxMDAwMDEwMTAxMDEwMDEwMTAwMDEwMTAxMDAwMTAxMDEwMDAxMDEwMTAwIn19',
  steps: [
    // 1
    { hint: "Row 5 has 2, 6, 7. Column E has 1, 4, 5, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[36,3]] },
    // 2
    { hint: "Only 1 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[59,1]] },
    // 3
    { hint: "Row 8 has 1, 2, 3, 4. Column B has 6, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[57,5]] },
    // 4
    { hint: "Only 7 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[12,7]] },
    // 5
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[43,3]] },
    // 6
    { hint: "Column D still needs a 8, and this is the only cell where it can go.",
      set: [[11,8]] },
    // 7
    { hint: "Row 2 still needs a 5. By row and column alone it could go in cells F2 or H2. Using the bricks, cells H2 drop out. So it must go here.",
      set: [[13,5]] },
    // 8
    { hint: "Column H still needs a 5, and this is the only cell where it can go.",
      set: [[39,5]] },
    // 9
    { hint: "Only 1 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[37,1]] },
    // 10
    { hint: "Row 5 has 1, 2, 3, 5, 6, 7. Column C has 2, 4. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[34,8]] },
    // 11
    { hint: "Row 5 has 1, 2, 3, 5, 6, 7, 8. Column A has 3, 5. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[32,4]] },
    // 12
    { hint: "Column A still needs a 8, and this is the only cell where it can go.",
      set: [[16,8]] },
    // 13
    { hint: "Row 4 still needs a 5. By row and column alone it could go in cells C4 or G4. Using the bricks, cells G4 drop out. So it must go here.",
      set: [[26,5]] },
    // 14
    { hint: "Row 3 still needs a 5, and this is the only cell where it can go.",
      set: [[22,5]] },
    // 15
    { hint: "Row 4 still needs a 3, and this is the only cell where it can go.",
      set: [[25,3]] },
    // 16
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[18,3]] },
    // 17
    { hint: "Column C still needs a 6. By row and column alone it could go in cells C6 or C7. Using the bricks, cells C7 drop out. So it must go here.",
      set: [[42,6]] },
    // 18
    { hint: "Row 6 has 3, 5, 6. Column E has 1, 3, 4, 5, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[44,2]] },
    // 19
    { hint: "Row 3 has 1, 3, 5, 7, 8. Column E has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[20,6]] },
    // 20
    { hint: "Only 1 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[41,1]] },
    // 21
    { hint: "Row 2 has 3, 4, 5, 7, 8. Column B has 1, 3, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[9,2]] },
    // 22
    { hint: "Row 2 has 2, 3, 4, 5, 7, 8. Column H has 1, 5, 7. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[15,6]] },
    // 23
    { hint: "Row 2 has 2, 3, 4, 5, 6, 7, 8. Column A has 3, 4, 5, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[8,1]] },
    // 24
    { hint: "Row 3 has 1, 3, 5, 6, 7, 8. Column B has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[17,4]] },
    // 25
    { hint: "Row 3 has 1, 3, 4, 5, 6, 7, 8. Column F has 1, 5, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[21,2]] },
    // 26
    { hint: "Row 8 has 1, 2, 3, 4, 5. Column H has 1, 5, 6, 7. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[63,8]] },
    // 27
    { hint: "Row 6 has 1, 2, 3, 5, 6. Column H has 1, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[47,4]] },
    // 28
    { hint: "Row 6 has 1, 2, 3, 4, 5, 6. Column F has 1, 2, 5, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[45,7]] },
    // 29
    { hint: "Row 6 has 1, 2, 3, 4, 5, 6, 7. Column G has 3, 5, 6. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[46,8]] },
    // 30
    { hint: "Row 8 has 1, 2, 3, 4, 5, 8. Column F has 1, 2, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[61,6]] },
    // 31
    { hint: "Row 8 has 1, 2, 3, 4, 5, 6, 8. Column G has 3, 5, 6, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[62,7]] },
    // 32
    { hint: "Only 7 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[0,7]] },
    // 33
    { hint: "Row 1 has 5, 6, 7, 8. Column C has 2, 3, 4, 5, 6, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[2,1]] },
    // 34
    { hint: "Row 7 has 5, 8. Column C has 1, 2, 3, 4, 5, 6, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[50,7]] },
    // 35
    { hint: "Row 7 still needs a 1, and this is the only cell where it can go.",
      set: [[54,1]] },
    // 36
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[5,3]] },
    // 37
    { hint: "Row 1 has 1, 3, 5, 6, 7, 8. Column H has 1, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[7,2]] },
    // 38
    { hint: "Row 1 has 1, 2, 3, 5, 6, 7, 8. Column G has 1, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[6,4]] },
    // 39
    { hint: "Row 4 has 1, 3, 5, 7, 8. Column G has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[30,2]] },
    // 40
    { hint: "Row 4 has 1, 2, 3, 5, 7, 8. Column A has 1, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[24,6]] },
    // 41
    { hint: "Row 4 has 1, 2, 3, 5, 6, 7, 8. Column D has 1, 2, 3, 5, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[27,4]] },
    // 42
    { hint: "Row 7 has 1, 5, 7, 8. Column A has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[48,2]] },
    // 43
    { hint: "Row 7 has 1, 2, 5, 7, 8. Column D has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[51,6]] },
    // 44
    { hint: "Row 7 has 1, 2, 5, 6, 7, 8. Column F has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[53,4]] },
    // 45
    { hint: "Row 7 has 1, 2, 4, 5, 6, 7, 8. Column H has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[55,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
