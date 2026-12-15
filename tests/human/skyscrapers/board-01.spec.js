// Skyscrapers, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjQsImMiOiIyMDAwMDIyMDAwMDAwMDAwIiwiZyI6IjAwMDAwMDIwMDAwMDAwMDIifX0',
  steps: [
    // 1
    { hint: "Row 4 still needs a 4. By row and column alone it could go in cells A4, B4 or C4. Using the view clues, cells B4 and C4 drop out. So it must go here.",
      set: [[12,4]] },
    // 2
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[0,3]] },
    // 3
    { hint: "Row 2 has 2. Column A has 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[4,1]] },
    // 4
    { hint: "Row 3 has nothing yet. Column A has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[8,2]] },
    // 5
    { hint: "Row 1 still needs a 2, and this is the only cell where it can go.",
      set: [[1,2]] },
    // 6
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 7
    { hint: "Row 4 has 2, 3, 4. Column B has 2. Together that is 2, 3, 4, so only 1 is left.",
      set: [[13,1]] },
    // 8
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[5,3]] },
    // 9
    { hint: "Row 2 has 1, 2, 3. Column D has 2. Together that is 1, 2, 3, so only 4 is left.",
      set: [[7,4]] },
    // 10
    { hint: "Row 1 has 2, 3. Column D has 2, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[3,1]] },
    // 11
    { hint: "Row 1 has 1, 2, 3. Column C has 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[2,4]] },
    // 12
    { hint: "Row 3 has 2. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[9,4]] },
    // 13
    { hint: "Row 3 has 2, 4. Column C has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[10,1]] },
    // 14
    { hint: "Row 3 has 1, 2, 4. Column D has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[11,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
