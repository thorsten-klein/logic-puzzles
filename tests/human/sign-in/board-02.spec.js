// Sign In, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImgiOiIrLi4rKy4tLSsuKy4uKysrKysrLiIsInYiOiIuLi4uKy4uLi4uLi4rKy0uLi4uLiJ9fX0',
  steps: [
    // 1
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,2]] },
    // 2
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,1]] },
    // 3
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 4
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,5]] },
    // 5
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,3]] },
    // 6
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[0,4]] },
    // 7
    { hint: "Row 1 has 1, 2, 3, 4. Column B has nothing yet. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[1,5]] },
    // 8
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[9,3]] },
    // 9
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[5,1]] },
    // 10
    { hint: "Row 2 has 1, 3, 4, 5. Column B has 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[6,2]] },
    // 11
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,3]] },
    // 12
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[11,4]] },
    // 13
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,1]] },
    // 14
    { hint: "Row 3 has 1, 3, 4. Column E has 2, 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[14,5]] },
    // 15
    { hint: "Row 3 has 1, 3, 4, 5. Column D has 1, 4. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[13,2]] },
    // 16
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,5]] },
    // 17
    { hint: "Row 4 has 5. Column D has 1, 2, 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[18,3]] },
    // 18
    { hint: "Row 4 has 3, 5. Column B has 2, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[16,1]] },
    // 19
    { hint: "Row 4 has 1, 3, 5. Column E has 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[19,4]] },
    // 20
    { hint: "Row 4 has 1, 3, 4, 5. Column C has 1, 3, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[17,2]] },
    // 21
    { hint: "Row 5 has nothing yet. Column A has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[20,2]] },
    // 22
    { hint: "Row 5 has 2. Column B has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[21,3]] },
    // 23
    { hint: "Row 5 has 2, 3. Column C has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[22,4]] },
    // 24
    { hint: "Row 5 has 2, 3, 4. Column D has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[23,5]] },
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
