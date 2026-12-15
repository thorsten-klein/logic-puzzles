// Mathrax, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NCwiZyI6IjAwNDAwMDAwMDAwMDAwMDAiLCJrIjoiMi4yLis1LDEuMy4rNSwxLjEuLTIifX0',
  steps: [
    // 1
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,1]] },
    // 2
    { hint: "Row 1 still needs a 3. By row and column alone it could go in cells A1, B1 or D1. Using the corner clues, cells A1 and B1 drop out. So it must go here.",
      set: [[3,3]] },
    // 3
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[6,2]] },
    // 4
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[0,2]] },
    // 5
    { hint: "Row 1 has 2, 3, 4. Column B has nothing yet. Together that is 2, 3, 4, so only 1 is left.",
      set: [[1,1]] },
    // 6
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[4,3]] },
    // 7
    { hint: "Row 2 has 1, 2, 3. Column B has 1. Together that is 1, 2, 3, so only 4 is left.",
      set: [[5,4]] },
    // 8
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[9,3]] },
    // 9
    { hint: "Row 3 has 3. Column C has 2, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[10,1]] },
    // 10
    { hint: "Row 3 has 1, 3. Column A has 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[8,4]] },
    // 11
    { hint: "Row 3 has 1, 3, 4. Column D has 1, 3. Together that is 1, 3, 4, so only 2 is left.",
      set: [[11,2]] },
    // 12
    { hint: "Row 4 has nothing yet. Column A has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[12,1]] },
    // 13
    { hint: "Row 4 has 1. Column B has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[13,2]] },
    // 14
    { hint: "Row 4 has 1, 2. Column C has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[14,3]] },
    // 15
    { hint: "Row 4 has 1, 2, 3. Column D has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[15,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
