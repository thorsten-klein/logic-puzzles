// Sign In, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwieCI6eyJoIjoiKy4tLisrLi0uLisuLS4tLi4rLi0tLi0uLisuLi4rIiwidiI6Ii0tLi4uLi0tLi4uKy4tKy4uLi4uLi4rLS0rLi4uLiJ9fX0',
  steps: [
    // 1
    { hint: "Row 3 still needs a 6. By row and column alone it could go in cells A3, B3, C3, D3, E3 or F3. Using the signs, cells A3, B3, C3, D3 and F3 drop out. So it must go here.",
      set: [[16,6]] },
    // 2
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[11,4]] },
    // 3
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[6,2]] },
    // 4
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[0,3]] },
    // 5
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,4]] },
    // 6
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,3]] },
    // 7
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,6]] },
    // 8
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,2]] },
    // 9
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,1]] },
    // 10
    { hint: "Row 1 has 1, 2, 3, 4. Column E has 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[4,5]] },
    // 11
    { hint: "Row 1 has 1, 2, 3, 4, 5. Column F has 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[5,6]] },
    // 12
    { hint: "Row 2 has 2, 3, 4, 6. Column D has 1. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[9,5]] },
    // 13
    { hint: "Row 2 has 2, 3, 4, 5, 6. Column E has 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[10,1]] },
    // 14
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,1]] },
    // 15
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[13,2]] },
    // 16
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[14,4]] },
    // 17
    { hint: "Row 3 has 1, 2, 4, 6. Column D has 1, 5. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[15,3]] },
    // 18
    { hint: "Row 3 has 1, 2, 3, 4, 6. Column F has 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[17,5]] },
    // 19
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,1]] },
    // 20
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[20,5]] },
    // 21
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[21,6]] },
    // 22
    { hint: "Row 4 has 1, 5, 6. Column A has 1, 2, 3. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[18,4]] },
    // 23
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[22,3]] },
    // 24
    { hint: "Row 4 has 1, 3, 4, 5, 6. Column F has 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[23,2]] },
    // 25
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[24,6]] },
    // 26
    { hint: "Row 5 has 6. Column B has 1, 2, 3, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[25,5]] },
    // 27
    { hint: "Row 6 has nothing yet. Column A has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[30,5]] },
    // 28
    { hint: "Row 6 has 5. Column B has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[31,6]] },
    // 29
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[26,3]] },
    // 30
    { hint: "Row 5 has 3, 5, 6. Column F has 2, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[29,1]] },
    // 31
    { hint: "Row 6 has 5, 6. Column C has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[32,1]] },
    // 32
    { hint: "Row 6 has 1, 5, 6. Column F has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[35,3]] },
    // 33
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[27,2]] },
    // 34
    { hint: "Row 5 has 1, 2, 3, 5, 6. Column E has 1, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[28,4]] },
    // 35
    { hint: "Row 6 has 1, 3, 5, 6. Column D has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[33,4]] },
    // 36
    { hint: "Row 6 has 1, 3, 4, 5, 6. Column E has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
