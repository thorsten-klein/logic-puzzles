// Mathrax, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NCwiZyI6IjAwMDAwMDAwMDAwMDAwMDAiLCJrIjoiMi4zLis2LDEuMS4rNCwyLjIuKzQifX0',
  steps: [
    // 1
    { hint: "Row 2 still needs a 4. By row and column alone it could go in cells A2, B2, C2 or D2. Using the corner clues, cells A2, B2 and C2 drop out. So it must go here.",
      set: [[7,4]] },
    // 2
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[5,2]] },
    // 3
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[0,2]] },
    // 4
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[6,3]] },
    // 5
    { hint: "Row 2 has 2, 3, 4. Column A has 2. Together that is 2, 3, 4, so only 1 is left.",
      set: [[4,1]] },
    // 6
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[1,3]] },
    // 7
    { hint: "Row 1 has 2, 3. Column D has 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[3,1]] },
    // 8
    { hint: "Row 1 has 1, 2, 3. Column C has 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[2,4]] },
    // 9
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[9,1]] },
    // 10
    { hint: "Row 3 has 1. Column C has 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[10,2]] },
    // 11
    { hint: "Row 3 has 1, 2. Column D has 1, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[11,3]] },
    // 12
    { hint: "Row 3 has 1, 2, 3. Column A has 1, 2. Together that is 1, 2, 3, so only 4 is left.",
      set: [[8,4]] },
    // 13
    { hint: "Row 4 has nothing yet. Column A has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[12,3]] },
    // 14
    { hint: "Row 4 has 3. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[13,4]] },
    // 15
    { hint: "Row 4 has 3, 4. Column C has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[14,1]] },
    // 16
    { hint: "Row 4 has 1, 3, 4. Column D has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
