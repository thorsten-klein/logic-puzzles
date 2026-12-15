// Bricks, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo3LCJnIjoiNywwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw3LDAsNCwwLDAsMCwwLDAsMSwwLDAsMCwxLDMsMCwwLDAsMCw0LDIsMSwwLDAsMCwwLDAsMCw1LDAsNiwwLDAsMCIsIngiOiIxMDEwMTAwMDEwMDAxMDEwMTAxMDAwMTAxMDAwMDEwMDEwMDAxMDEwMDAwMDEwMTAwIn19',
  steps: [
    // 1
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[17,2]] },
    // 2
    { hint: "Row 3 has 2, 4, 7. Column B has 1, 3, 5. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[15,6]] },
    // 3
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[3,4]] },
    // 4
    { hint: "Row 1 has 3, 4, 7. Column B has 1, 3, 5, 6. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[1,2]] },
    // 5
    { hint: "Only 6 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[39,6]] },
    // 6
    { hint: "Only 6 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[5,6]] },
    // 7
    { hint: "Row 5 still needs a 6, and this is the only cell where it can go.",
      set: [[30,6]] },
    // 8
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[25,2]] },
    // 9
    { hint: "Row 5 still needs a 2, and this is the only cell where it can go.",
      set: [[33,2]] },
    // 10
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[37,4]] },
    // 11
    { hint: "Row 4 has 1, 2. Column C has 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[23,5]] },
    // 12
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[22,4]] },
    // 13
    { hint: "Row 2 has nothing yet. Column B has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[8,7]] },
    // 14
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[9,2]] },
    // 15
    { hint: "Row 7 has 5, 6. Column C has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[44,1]] },
    // 16
    { hint: "Row 7 still needs a 2, and this is the only cell where it can go.",
      set: [[48,2]] },
    // 17
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[47,4]] },
    // 18
    { hint: "Row 7 has 1, 2, 4, 5, 6. Column A has 1, 2, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[42,3]] },
    // 19
    { hint: "Row 3 has 2, 4, 6, 7. Column A has 1, 2, 3, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[14,5]] },
    // 20
    { hint: "Row 4 has 1, 2, 4, 5. Column A has 1, 2, 3, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[21,6]] },
    // 21
    { hint: "Row 2 has 2, 7. Column A has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[7,4]] },
    // 22
    { hint: "Row 7 has 1, 2, 3, 4, 5, 6. Column E has 2, 4, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[46,7]] },
    // 23
    { hint: "Row 5 has 1, 2, 3, 4, 6. Column E has 2, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[32,5]] },
    // 24
    { hint: "Row 1 has 2, 3, 4, 6, 7. Column E has 2, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[4,1]] },
    // 25
    { hint: "Row 1 has 1, 2, 3, 4, 6, 7. Column G has 2, 4. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[6,5]] },
    // 26
    { hint: "Row 2 has 2, 4, 7. Column E has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[11,3]] },
    // 27
    { hint: "Row 2 has 2, 3, 4, 7. Column D has 1, 2, 4, 6. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[10,5]] },
    // 28
    { hint: "Row 2 has 2, 3, 4, 5, 7. Column F has 2, 4, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[12,1]] },
    // 29
    { hint: "Row 2 has 1, 2, 3, 4, 5, 7. Column G has 2, 4, 5. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[13,6]] },
    // 30
    { hint: "Row 3 has 2, 4, 5, 6, 7. Column F has 1, 2, 4, 6. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[19,3]] },
    // 31
    { hint: "Row 3 has 2, 3, 4, 5, 6, 7. Column G has 2, 4, 5, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[20,1]] },
    // 32
    { hint: "Row 4 has 1, 2, 4, 5, 6. Column F has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[26,7]] },
    // 33
    { hint: "Row 4 has 1, 2, 4, 5, 6, 7. Column G has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[27,3]] },
    // 34
    { hint: "Row 5 has 1, 2, 3, 4, 5, 6. Column D has 1, 2, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[31,7]] },
    // 35
    { hint: "Row 6 has 1, 2, 4, 6. Column D has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[38,3]] },
    // 36
    { hint: "Row 6 has 1, 2, 3, 4, 6. Column F has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[40,5]] },
    // 37
    { hint: "Row 6 has 1, 2, 3, 4, 5, 6. Column G has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[41,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
