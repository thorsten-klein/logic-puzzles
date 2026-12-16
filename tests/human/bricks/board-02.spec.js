// Bricks, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo1LCJnIjoiMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAsMywwLDAsMCwwLDAsMCwyLDAsMCw1LDMsMCIsIngiOiIwMTAxMDAxMDEwMTAxMDAxMDAxMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "Row 4 still needs a 3, and this is the only cell where it can go.",
      set: [[15,3]] },
    // 2
    { hint: "Row 2 still needs a 3, and this is the only cell where it can go.",
      set: [[9,3]] },
    // 3
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[16,4]] },
    // 4
    { hint: "Row 4 has 2, 3, 4. Column C has 3, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[17,1]] },
    // 5
    { hint: "Row 4 has 1, 2, 3, 4. Column D has 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[18,5]] },
    // 6
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[21,2]] },
    // 7
    { hint: "Column D still needs a 1. By row and column alone it could go in cells D1, D2 or D3. Using the bricks, cells D2 and D3 drop out. So it must go here.",
      set: [[3,1]] },
    // 8
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[4,4]] },
    // 9
    { hint: "Row 1 has 1, 3, 4. Column C has 1, 3, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[2,2]] },
    // 10
    { hint: "Row 1 has 1, 2, 3, 4. Column A has 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[0,5]] },
    // 11
    { hint: "Row 2 has 3. Column C has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[7,4]] },
    // 12
    { hint: "Row 2 has 3, 4. Column D has 1, 3, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[8,2]] },
    // 13
    { hint: "Row 2 has 2, 3, 4. Column A has 3, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[5,1]] },
    // 14
    { hint: "Row 2 has 1, 2, 3, 4. Column B has 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[6,5]] },
    // 15
    { hint: "Row 3 has 3. Column B has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[11,1]] },
    // 16
    { hint: "Row 3 has 1, 3. Column D has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[13,4]] },
    // 17
    { hint: "Row 3 has 1, 3, 4. Column A has 1, 3, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[10,2]] },
    // 18
    { hint: "Row 3 has 1, 2, 3, 4. Column E has 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[14,5]] },
    // 19
    { hint: "Row 5 has 2, 3, 5. Column A has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[20,4]] },
    // 20
    { hint: "Row 5 has 2, 3, 4, 5. Column E has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
