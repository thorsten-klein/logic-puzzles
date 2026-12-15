// Sign In, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwieCI6eyJoIjoiLi4uKy4tLi4tLi4uLi0tLi4rLi4rLisrLi4uLi4uIiwidiI6Ii4tLS4uLi4uLi0tLi4uKy0uLS0uLi4uLi4tLisuLSJ9fX0',
  steps: [
    // 1
    { hint: "Column D still needs a 1. By row and column alone it could go in cells D1, D2, D3, D4, D5 or D6. Using the signs, cells D2, D3, D4, D5 and D6 drop out. So it must go here.",
      set: [[3,1]] },
    // 2
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,2]] },
    // 3
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2, B2, C2, E2 or F2. Using the signs, cells A2, B2, C2 and E2 drop out. So it must go here.",
      set: [[11,1]] },
    // 4
    { hint: "Column D still needs a 2. By row and column alone it could go in cells D2, D3, D4, D5 or D6. Using the signs, cells D2, D3, D4 and D6 drop out. So it must go here.",
      set: [[27,2]] },
    // 5
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[21,4]] },
    // 6
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[9,6]] },
    // 7
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,5]] },
    // 8
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[14,2]] },
    // 9
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 10
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,3]] },
    // 11
    { hint: "Row 2 has 1, 4, 5, 6. Column B has 3. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[7,2]] },
    // 12
    { hint: "Row 2 has 1, 2, 4, 5, 6. Column A has nothing yet. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[6,3]] },
    // 13
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,5]] },
    // 14
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[0,6]] },
    // 15
    { hint: "Row 1 has 1, 2, 3, 5, 6. Column F has 1. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[5,4]] },
    // 16
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,5]] },
    // 17
    { hint: "Row 6 has nothing yet. Column D has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[33,3]] },
    // 18
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,1]] },
    // 19
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[16,4]] },
    // 20
    { hint: "Row 3 has 1, 2, 4, 5. Column B has 2, 3. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[13,6]] },
    // 21
    { hint: "Row 3 has 1, 2, 4, 5, 6. Column F has 1, 4. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[17,3]] },
    // 22
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[18,5]] },
    // 23
    { hint: "Row 4 has 4, 5. Column B has 2, 3, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[19,1]] },
    // 24
    { hint: "Row 5 has 2. Column A has 1, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[24,4]] },
    // 25
    { hint: "Row 5 has 2, 4. Column B has 1, 2, 3, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[25,5]] },
    // 26
    { hint: "Row 5 has 2, 4, 5. Column F has 1, 3, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[29,6]] },
    // 27
    { hint: "Row 4 has 1, 4, 5. Column F has 1, 3, 4, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[23,2]] },
    // 28
    { hint: "Row 6 has 3. Column A has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[30,2]] },
    // 29
    { hint: "Row 6 has 2, 3. Column B has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[31,4]] },
    // 30
    { hint: "Row 6 has 2, 3, 4. Column F has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[35,5]] },
    // 31
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[20,3]] },
    // 32
    { hint: "Row 4 has 1, 2, 3, 4, 5. Column E has 2, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[22,6]] },
    // 33
    { hint: "Row 5 has 2, 4, 5, 6. Column C has 2, 3, 4, 5. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[26,1]] },
    // 34
    { hint: "Row 5 has 1, 2, 4, 5, 6. Column E has 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[28,3]] },
    // 35
    { hint: "Row 6 has 2, 3, 4, 5. Column C has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[32,6]] },
    // 36
    { hint: "Row 6 has 2, 3, 4, 5, 6. Column E has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
