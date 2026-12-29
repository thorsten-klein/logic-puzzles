// Skyscrapers, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjQsImMiOiIwMzAyMDAwMDAyMDAwMDAxIiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only 3 fits here. Look at the view clues for column B (top 3), column D (top 2) and row 2 (left 2): with the numbers its row and column already hold, no other number works.",
      set: [[4,3]] },
    // 2
    { hint: "Only 3 fits here. Look at the view clues for column B (top 3) and row 4 (right 1): with the numbers its row and column already hold, no other number works.",
      set: [[13,3]] },
    // 3
    { hint: "Only 1 fits here. Look at the view clue for column B (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[1,1]] },
    // 4
    { hint: "Only 2 fits here. Look at the view clue for column B (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[5,2]] },
    // 5
    { hint: "Row 3 has nothing yet. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[9,4]] },
    // 6
    { hint: "Only 4 fits here. Look at the view clue for row 4 (right 1): with the numbers its row and column already hold, no other number works.",
      set: [[15,4]] },
    // 7
    { hint: "Row 2 has 2, 3. Column D has 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[7,1]] },
    // 8
    { hint: "Row 2 has 1, 2, 3. Column C has nothing yet. Together that is 1, 2, 3, so only 4 is left.",
      set: [[6,4]] },
    // 9
    { hint: "Row 1 still needs a 4, and this is the only cell where it can go.",
      set: [[0,4]] },
    // 10
    { hint: "Only 3 fits here. Look at the view clue for column D (top 2): with the numbers its row and column already hold, no other number works.",
      set: [[3,3]] },
    // 11
    { hint: "Row 1 has 1, 3, 4. Column C has 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[2,2]] },
    // 12
    { hint: "Row 3 has 4. Column D has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[11,2]] },
    // 13
    { hint: "Row 3 has 2, 4. Column A has 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[8,1]] },
    // 14
    { hint: "Row 3 has 1, 2, 4. Column C has 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[10,3]] },
    // 15
    { hint: "Row 4 has 3, 4. Column A has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[12,2]] },
    // 16
    { hint: "Row 4 has 2, 3, 4. Column C has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
