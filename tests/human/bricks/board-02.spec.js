// Bricks, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo1LCJnIjoiMCwwLDAsMSwwLDAsMCwyLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMyIsIngiOiIxMDAxMDAwMTAwMTAxMDAwMTAxMDEwMTAwIn19',
  steps: [
    // 1
    { hint: "Row 5 still needs a 1, and this is the only cell where it can go.",
      set: [[22,1]] },
    // 2
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[10,4]] },
    // 3
    { hint: "Only 2 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[13,2]] },
    // 4
    { hint: "Row 3 has 1, 2, 4. Column E has 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[14,5]] },
    // 5
    { hint: "Row 3 has 1, 2, 4, 5. Column C has 1, 2. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[12,3]] },
    // 6
    { hint: "Only 5 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[21,5]] },
    // 7
    { hint: "Row 5 has 1, 2, 3, 5. Column D has 1, 2. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[23,4]] },
    // 8
    { hint: "Row 1 still needs a 3. By row and column alone it could go in cells A1 or B1. Using the bricks, cells B1 drop out. So it must go here.",
      set: [[0,3]] },
    // 9
    { hint: "Row 1 still needs a 5, and this is the only cell where it can go.",
      set: [[2,5]] },
    // 10
    { hint: "Row 4 has nothing yet. Column C has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[17,4]] },
    // 11
    { hint: "Only 3 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[16,3]] },
    // 12
    { hint: "Row 2 has 2. Column B has 1, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[6,4]] },
    // 13
    { hint: "Row 1 has 1, 3, 5. Column B has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[1,2]] },
    // 14
    { hint: "Row 1 has 1, 2, 3, 5. Column E has 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[4,4]] },
    // 15
    { hint: "Row 2 has 2, 4. Column E has 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[9,1]] },
    // 16
    { hint: "Row 2 has 1, 2, 4. Column A has 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[5,5]] },
    // 17
    { hint: "Row 2 has 1, 2, 4, 5. Column D has 1, 2, 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[8,3]] },
    // 18
    { hint: "Row 4 has 3, 4. Column A has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[15,1]] },
    // 19
    { hint: "Row 4 has 1, 3, 4. Column D has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[18,5]] },
    // 20
    { hint: "Row 4 has 1, 3, 4, 5. Column E has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[19,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
