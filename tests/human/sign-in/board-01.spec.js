// Sign In, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NCwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImgiOiIuKy4rLi0tLisuLS4iLCJ2IjoiLisuLS4rLi0uKy4tIn19fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[5,2]] },
    // 2
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,1]] },
    // 3
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,2]] },
    // 4
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,4]] },
    // 5
    { hint: "Row 1 has 1, 2, 4. Column A has nothing yet. Together that is 1, 2, 4, so only 3 is left.",
      set: [[0,3]] },
    // 6
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,1]] },
    // 7
    { hint: "Row 2 has 1, 2. Column D has 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[7,3]] },
    // 8
    { hint: "Row 2 has 1, 2, 3. Column C has 2. Together that is 1, 2, 3, so only 4 is left.",
      set: [[6,4]] },
    // 9
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 10
    { hint: "Row 3 has 4. Column B has 1, 2. Together that is 1, 2, 4, so only 3 is left.",
      set: [[9,3]] },
    // 11
    { hint: "Row 3 has 3, 4. Column C has 2, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[10,1]] },
    // 12
    { hint: "Row 3 has 1, 3, 4. Column D has 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[11,2]] },
    // 13
    { hint: "Row 4 has nothing yet. Column A has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[12,2]] },
    // 14
    { hint: "Row 4 has 2. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[13,4]] },
    // 15
    { hint: "Row 4 has 2, 4. Column C has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[14,3]] },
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
