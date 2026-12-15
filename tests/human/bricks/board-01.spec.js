// Bricks, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo0LCJnIjoiMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDMsMCwwLDQsMCIsIngiOiIxMDEwMDEwMDAxMDAwMTAwIn19',
  steps: [
    // 1
    { hint: "Row 4 still needs a 3, and this is the only cell where it can go.",
      set: [[12,3]] },
    // 2
    { hint: "Row 2 still needs a 3, and this is the only cell where it can go.",
      set: [[6,3]] },
    // 3
    { hint: "Only 1 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[13,1]] },
    // 4
    { hint: "Row 4 has 1, 3, 4. Column D has 3. Together that is 1, 3, 4, so only 2 is left.",
      set: [[15,2]] },
    // 5
    { hint: "Only 1 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[10,1]] },
    // 6
    { hint: "Row 1 has 3. Column C has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[2,2]] },
    // 7
    { hint: "Only 4 fits here. Look at the bricks: with the numbers its row and column already hold, no other number works.",
      set: [[0,4]] },
    // 8
    { hint: "Row 1 has 2, 3, 4. Column D has 2, 3. Together that is 2, 3, 4, so only 1 is left.",
      set: [[3,1]] },
    // 9
    { hint: "Row 2 has 3. Column D has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[7,4]] },
    // 10
    { hint: "Row 2 has 3, 4. Column B has 1, 3. Together that is 1, 3, 4, so only 2 is left.",
      set: [[5,2]] },
    // 11
    { hint: "Row 2 has 2, 3, 4. Column A has 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[4,1]] },
    // 12
    { hint: "Row 3 has 1, 3. Column A has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[8,2]] },
    // 13
    { hint: "Row 3 has 1, 2, 3. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[9,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
