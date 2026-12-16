// Sign In, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImgiOiIuKysuLS4rKy4tLisrKy4tKy4tLiIsInYiOiIrLi0tLi4rLi0tLi4tLi4rKy4tLiJ9fX0',
  steps: [
    // 1
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,4]] },
    // 2
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[6,4]] },
    // 3
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[0,4]] },
    // 4
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,2]] },
    // 5
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,1]] },
    // 6
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,3]] },
    // 7
    { hint: "Row 1 has 1, 2, 3, 4. Column E has nothing yet. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[4,5]] },
    // 8
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[5,5]] },
    // 9
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,1]] },
    // 10
    { hint: "Row 2 has 1, 4, 5. Column D has 3. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[8,2]] },
    // 11
    { hint: "Row 2 has 1, 2, 4, 5. Column E has 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[9,3]] },
    // 12
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[11,5]] },
    // 13
    { hint: "Row 3 has 4, 5. Column D has 2, 3. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[13,1]] },
    // 14
    { hint: "Row 3 has 1, 4, 5. Column E has 3, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[14,2]] },
    // 15
    { hint: "Row 3 has 1, 2, 4, 5. Column A has 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[10,3]] },
    // 16
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,1]] },
    // 17
    { hint: "Row 4 has 1. Column E has 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[19,4]] },
    // 18
    { hint: "Row 4 has 1, 4. Column D has 1, 2, 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[18,5]] },
    // 19
    { hint: "Row 4 has 1, 4, 5. Column C has 1, 2, 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[17,3]] },
    // 20
    { hint: "Row 4 has 1, 3, 4, 5. Column B has 1, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[16,2]] },
    // 21
    { hint: "Row 5 has nothing yet. Column A has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[20,2]] },
    // 22
    { hint: "Row 5 has 2. Column B has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[21,3]] },
    // 23
    { hint: "Row 5 has 2, 3. Column C has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[22,5]] },
    // 24
    { hint: "Row 5 has 2, 3, 5. Column D has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[23,4]] },
    // 25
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
