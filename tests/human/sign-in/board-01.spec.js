// Sign In, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NCwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImgiOiIrLi0uLi0rLi4rLi0iLCJ2IjoiLi0tLS4uLi4rKysuIn19fQ',
  steps: [
    // 1
    { hint: "Row 1 still needs a 1. By row and column alone it could go in cells A1, B1, C1 or D1. Using the signs, cells B1, C1 and D1 drop out. So it must go here.",
      set: [[0,1]] },
    // 2
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,2]] },
    // 3
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,4]] },
    // 4
    { hint: "Row 1 has 1, 2, 4. Column D has nothing yet. Together that is 1, 2, 4, so only 3 is left.",
      set: [[3,3]] },
    // 5
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[5,1]] },
    // 6
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[6,3]] },
    // 7
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,4]] },
    // 8
    { hint: "Row 2 has 1, 3, 4. Column D has 3. Together that is 1, 3, 4, so only 2 is left.",
      set: [[7,2]] },
    // 9
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,2]] },
    // 10
    { hint: "Row 3 has 2. Column C has 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[10,1]] },
    // 11
    { hint: "Row 3 has 1, 2. Column D has 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[11,4]] },
    // 12
    { hint: "Row 3 has 1, 2, 4. Column B has 1, 2. Together that is 1, 2, 4, so only 3 is left.",
      set: [[9,3]] },
    // 13
    { hint: "Row 4 has nothing yet. Column A has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[12,3]] },
    // 14
    { hint: "Row 4 has 3. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[13,4]] },
    // 15
    { hint: "Row 4 has 3, 4. Column C has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[14,2]] },
    // 16
    { hint: "Row 4 has 2, 3, 4. Column D has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
