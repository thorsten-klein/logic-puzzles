// Sign In, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwieCI6eyJoIjoiLisuLisuLi4tLi4tLi0tLS4uLS4uLi4uLisuLisuIiwidiI6Ii4tLi0rLi4tKy4uLSsuKy0tLi4rLi4uLisuLSsuLiJ9fX0',
  steps: [
    // 1
    { hint: "Row 2 still needs a 6. By row and column alone it could go in cells A2, B2, C2, D2, E2 or F2. Using the signs, cells B2, C2, D2, E2 and F2 drop out. So it must go here.",
      set: [[6,6]] },
    // 2
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells B2, C2, D2, E2 or F2. Using the signs, cells B2, D2, E2 and F2 drop out. So it must go here.",
      set: [[8,1]] },
    // 3
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,4]] },
    // 4
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,5]] },
    // 5
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,6]] },
    // 6
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,4]] },
    // 7
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,1]] },
    // 8
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[5,2]] },
    // 9
    { hint: "Row 1 has 1, 2, 4, 5, 6. Column A has 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[0,3]] },
    // 10
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[9,3]] },
    // 11
    { hint: "Row 2 has 1, 3, 4, 6. Column F has 2. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[11,5]] },
    // 12
    { hint: "Row 2 has 1, 3, 4, 5, 6. Column E has 1. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[10,2]] },
    // 13
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,1]] },
    // 14
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[13,3]] },
    // 15
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[14,2]] },
    // 16
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,6]] },
    // 17
    { hint: "Row 3 has 1, 2, 3, 6. Column F has 2, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[17,4]] },
    // 18
    { hint: "Row 3 has 1, 2, 3, 4, 6. Column E has 1, 2. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[16,5]] },
    // 19
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[18,2]] },
    // 20
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,1]] },
    // 21
    { hint: "Row 4 has 1, 2. Column D has 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[21,5]] },
    // 22
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[20,3]] },
    // 23
    { hint: "Row 4 has 1, 2, 3, 5. Column F has 2, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[23,6]] },
    // 24
    { hint: "Row 4 has 1, 2, 3, 5, 6. Column E has 1, 2, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[22,4]] },
    // 25
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[24,4]] },
    // 26
    { hint: "Row 5 has 4. Column C has 1, 2, 3, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[26,5]] },
    // 27
    { hint: "Row 6 has nothing yet. Column A has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[30,5]] },
    // 28
    { hint: "Row 6 has 5. Column C has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[32,4]] },
    // 29
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[25,2]] },
    // 30
    { hint: "Row 5 has 2, 4, 5. Column D has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[27,1]] },
    // 31
    { hint: "Row 5 has 1, 2, 4, 5. Column F has 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[29,3]] },
    // 32
    { hint: "Row 5 has 1, 2, 3, 4, 5. Column E has 1, 2, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[28,6]] },
    // 33
    { hint: "Row 6 has 4, 5. Column B has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[31,6]] },
    // 34
    { hint: "Row 6 has 4, 5, 6. Column D has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[33,2]] },
    // 35
    { hint: "Row 6 has 2, 4, 5, 6. Column E has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[34,3]] },
    // 36
    { hint: "Row 6 has 2, 3, 4, 5, 6. Column F has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
