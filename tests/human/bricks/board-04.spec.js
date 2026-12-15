// Bricks, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo3LCJnIjoiNCwwLDAsMCwwLDAsMSwwLDAsMCwyLDMsMCwwLDAsMCwwLDAsMCwwLDQsMCw2LDAsMywwLDAsMCwwLDAsMSwwLDAsNywwLDAsMCwwLDAsNiwwLDUsMCwwLDcsMCwwLDAsMCIsIngiOiIwMDEwMDAwMDEwMTAxMDAxMDAxMDAwMTAxMDEwMTAxMDEwMDAxMDEwMDAwMDEwMTAwIn19',
  steps: [
    // 1
    { hint: "Only 5 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[23,5]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[1,2]] },
    // 3
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 6.",
      set: [[2,6]] },
    // 4
    { hint: "Row 2 has 2, 3. Column C has 1, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[9,4]] },
    // 5
    { hint: "Row 1 still needs a 3, and this is the only cell where it can go.",
      set: [[5,3]] },
    // 6
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[16,2]] },
    // 7
    { hint: "Row 6 has 5, 6. Column C has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[37,3]] },
    // 8
    { hint: "Only 6 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[19,6]] },
    // 9
    { hint: "Only 6 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[13,6]] },
    // 10
    { hint: "Column G still needs a 7, and this is the only cell where it can go.",
      set: [[27,7]] },
    // 11
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[36,4]] },
    // 12
    { hint: "Row 4 still needs a 1. By row and column alone it could go in cells A4, E4 or F4. Using the bricks, cells E4 and F4 drop out. So it must go here.",
      set: [[21,1]] },
    // 13
    { hint: "Row 5 still needs a 5. By row and column alone it could go in cells A5, B5, D5 or E5. Using the bricks, cells A5, D5 and E5 drop out. So it must go here.",
      set: [[29,5]] },
    // 14
    { hint: "Row 5 still needs a 3. By row and column alone it could go in cells A5 or G5. Using the bricks, cells A5 drop out. So it must go here.",
      set: [[34,3]] },
    // 15
    { hint: "Row 7 has 7. Column G has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[48,2]] },
    // 16
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[3,5]] },
    // 17
    { hint: "Row 1 has 1, 2, 3, 4, 5, 6. Column E has 3, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[4,7]] },
    // 18
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 7.",
      set: [[7,7]] },
    // 19
    { hint: "Row 2 has 2, 3, 4, 6, 7. Column B has 2, 4, 5, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[8,1]] },
    // 20
    { hint: "Row 2 has 1, 2, 3, 4, 6, 7. Column F has 3, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[12,5]] },
    // 21
    { hint: "Row 6 has 3, 4, 5, 6. Column A has 1, 4, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[35,2]] },
    // 22
    { hint: "Row 5 has 1, 3, 5, 7. Column A has 1, 2, 4, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[28,6]] },
    // 23
    { hint: "Row 5 has 1, 3, 5, 6, 7. Column D has 2, 3, 5. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[31,4]] },
    // 24
    { hint: "Row 5 has 1, 3, 4, 5, 6, 7. Column E has 3, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[32,2]] },
    // 25
    { hint: "Row 4 has 1, 3, 5, 6, 7. Column E has 2, 3, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[25,4]] },
    // 26
    { hint: "Row 4 has 1, 3, 4, 5, 6, 7. Column F has 3, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[26,2]] },
    // 27
    { hint: "Row 6 has 2, 3, 4, 5, 6. Column F has 2, 3, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[40,1]] },
    // 28
    { hint: "Row 6 has 1, 2, 3, 4, 5, 6. Column D has 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[38,7]] },
    // 29
    { hint: "Row 3 has 2, 4, 6. Column D has 2, 3, 4, 5, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[17,1]] },
    // 30
    { hint: "Row 3 has 1, 2, 4, 6. Column E has 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[18,5]] },
    // 31
    { hint: "Row 3 has 1, 2, 4, 5, 6. Column A has 1, 2, 4, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[14,3]] },
    // 32
    { hint: "Row 3 has 1, 2, 3, 4, 5, 6. Column B has 1, 2, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[15,7]] },
    // 33
    { hint: "Row 7 has 2, 7. Column A has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[42,5]] },
    // 34
    { hint: "Row 7 has 2, 5, 7. Column B has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[43,3]] },
    // 35
    { hint: "Row 7 has 2, 3, 5, 7. Column D has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[45,6]] },
    // 36
    { hint: "Row 7 has 2, 3, 5, 6, 7. Column E has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[46,1]] },
    // 37
    { hint: "Row 7 has 1, 2, 3, 5, 6, 7. Column F has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[47,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
