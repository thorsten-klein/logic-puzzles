// Bricks, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo4LCJnIjoiMCwwLDAsMCw4LDAsMCw1LDMsMCwwLDQsMCwwLDgsMCwwLDYsMCwwLDAsMiwwLDAsMCwyLDAsMCw3LDAsMSwwLDQsMCwwLDAsMCwxLDAsMCw1LDAsMCwwLDAsMCw3LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw3LDMsMCw0LDUsMCIsIngiOiIxMDAwMTAwMDAxMDEwMDEwMTAwMDEwMDAwMTAwMTAxMDEwMTAxMDEwMDEwMDEwMTAxMDEwMTAxMDAxMDAxMDEwIn19',
  steps: [
    // 1
    { hint: "Only 8 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[57,8]] },
    // 2
    { hint: "Only 1 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[60,1]] },
    // 3
    { hint: "Only 5 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[12,5]] },
    // 4
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[20,3]] },
    // 5
    { hint: "Row 3 has 2, 3, 6. Column G has 1, 5, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[22,4]] },
    // 6
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[45,3]] },
    // 7
    { hint: "Only 7 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[5,7]] },
    // 8
    { hint: "Row 2 has 3, 4, 5, 8. Column F has 1, 2, 3, 4, 7. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[13,6]] },
    // 9
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[10,2]] },
    // 10
    { hint: "Only 8 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[29,8]] },
    // 11
    { hint: "Row 4 has 1, 2, 7, 8. Column A has 3, 4, 5. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[24,6]] },
    // 12
    { hint: "Row 4 has 1, 2, 6, 7, 8. Column D has 3, 4. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[27,5]] },
    // 13
    { hint: "Row 7 has nothing yet. Column F has 1, 2, 3, 4, 6, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[53,5]] },
    // 14
    { hint: "Row 8 has 1, 3, 4, 5, 7, 8. Column A has 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[56,2]] },
    // 15
    { hint: "Row 1 has 5, 7, 8. Column A has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[0,1]] },
    // 16
    { hint: "Row 8 has 1, 2, 3, 4, 5, 7, 8. Column H has 5. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[63,6]] },
    // 17
    { hint: "Row 3 still needs a 5, and this is the only cell where it can go.",
      set: [[18,5]] },
    // 18
    { hint: "Row 5 still needs a 5, and this is the only cell where it can go.",
      set: [[33,5]] },
    // 19
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[1,4]] },
    // 20
    { hint: "Row 6 has 3, 5, 7. Column B has 2, 4, 5, 6, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[41,1]] },
    // 21
    { hint: "Row 2 has 2, 3, 4, 5, 6, 8. Column B has 1, 2, 4, 5, 6, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[9,7]] },
    // 22
    { hint: "Row 2 has 2, 3, 4, 5, 6, 7, 8. Column H has 5, 6. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[15,1]] },
    // 23
    { hint: "Row 7 has 5. Column B has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[49,3]] },
    // 24
    { hint: "Row 3 still needs a 1, and this is the only cell where it can go.",
      set: [[19,1]] },
    // 25
    { hint: "Row 7 still needs a 1, and this is the only cell where it can go.",
      set: [[50,1]] },
    // 26
    { hint: "Only 7 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[16,7]] },
    // 27
    { hint: "Row 3 has 1, 2, 3, 4, 5, 6, 7. Column H has 1, 5, 6. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[23,8]] },
    // 28
    { hint: "Row 7 has 1, 3, 5. Column A has 1, 2, 3, 4, 5, 6, 7. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[48,8]] },
    // 29
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[26,3]] },
    // 30
    { hint: "Row 1 has 1, 4, 5, 7, 8. Column C has 1, 2, 3, 5, 7. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[2,6]] },
    // 31
    { hint: "Row 1 has 1, 4, 5, 6, 7, 8. Column D has 1, 3, 4, 5. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[3,2]] },
    // 32
    { hint: "Row 1 has 1, 2, 4, 5, 6, 7, 8. Column G has 1, 4, 5, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[6,3]] },
    // 33
    { hint: "Row 4 has 1, 2, 3, 5, 6, 7, 8. Column H has 1, 5, 6, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[31,4]] },
    // 34
    { hint: "Row 5 has 1, 4, 5. Column C has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[34,8]] },
    // 35
    { hint: "Row 6 has 1, 3, 5, 7. Column C has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[42,4]] },
    // 36
    { hint: "Row 6 has 1, 3, 4, 5, 7. Column H has 1, 4, 5, 6, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[47,2]] },
    // 37
    { hint: "Row 6 has 1, 2, 3, 4, 5, 7. Column E has 1, 3, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[44,6]] },
    // 38
    { hint: "Row 5 has 1, 4, 5, 8. Column E has 1, 3, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[36,2]] },
    // 39
    { hint: "Row 5 has 1, 2, 4, 5, 8. Column G has 1, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[38,6]] },
    // 40
    { hint: "Row 5 has 1, 2, 4, 5, 6, 8. Column D has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[35,7]] },
    // 41
    { hint: "Row 5 has 1, 2, 4, 5, 6, 7, 8. Column H has 1, 2, 4, 5, 6, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[39,3]] },
    // 42
    { hint: "Row 6 has 1, 2, 3, 4, 5, 6, 7. Column D has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[43,8]] },
    // 43
    { hint: "Row 7 has 1, 3, 5, 8. Column D has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[51,6]] },
    // 44
    { hint: "Row 7 has 1, 3, 5, 6, 8. Column E has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[52,4]] },
    // 45
    { hint: "Row 7 has 1, 3, 4, 5, 6, 8. Column G has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[54,2]] },
    // 46
    { hint: "Row 7 has 1, 2, 3, 4, 5, 6, 8. Column H has 1, 2, 3, 4, 5, 6, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[55,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
