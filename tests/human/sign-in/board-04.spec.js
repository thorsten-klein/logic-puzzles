// Sign In, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sign-in', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2lnbi1pbiIsImQiOnsibiI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwieCI6eyJoIjoiLS4rKy4uKy4uLi4uLi4uLi4tLi4uLisuLi0uLi4uIiwidiI6IistLi0uLi4uLi4tLSsuLi0uLi4uLi0rLisuLi0uLSJ9fX0',
  steps: [
    // 1
    { hint: "Column D still needs a 6. By row and column alone it could go in cells D1, D2, D3, D4, D5 or D6. Using the signs, cells D1, D2, D4, D5 and D6 drop out. So it must go here.",
      set: [[15,6]] },
    // 2
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[21,5]] },
    // 3
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[20,6]] },
    // 4
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[27,4]] },
    // 5
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[22,1]] },
    // 6
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[26,3]] },
    // 7
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[28,2]] },
    // 8
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[33,3]] },
    // 9
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,1]] },
    // 10
    { hint: "Row 1 has 1. Column D has 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[3,2]] },
    // 11
    { hint: "Row 2 has nothing yet. Column D has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[9,1]] },
    // 12
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,3]] },
    // 13
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[0,5]] },
    // 14
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,4]] },
    // 15
    { hint: "Row 1 has 1, 2, 3, 4, 5. Column F has nothing yet. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[5,6]] },
    // 16
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[6,6]] },
    // 17
    { hint: "Row 5 has 2, 3, 4. Column A has 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[24,1]] },
    // 18
    { hint: "Row 5 has 1, 2, 3, 4. Column F has 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[29,5]] },
    // 19
    { hint: "Row 5 has 1, 2, 3, 4, 5. Column B has 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[25,6]] },
    // 20
    { hint: "Row 6 still needs a 6, and this is the only cell where it can go.",
      set: [[34,6]] },
    // 21
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,3]] },
    // 22
    { hint: "Row 4 has 1, 5, 6. Column B has 3, 4, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[19,2]] },
    // 23
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 24
    { hint: "Row 2 has 1, 3, 4, 6. Column E has 1, 2, 3, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[10,5]] },
    // 25
    { hint: "Row 2 has 1, 3, 4, 5, 6. Column F has 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[11,2]] },
    // 26
    { hint: "Row 3 has 6. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[16,4]] },
    // 27
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,3]] },
    // 28
    { hint: "Row 3 has 3, 4, 6. Column F has 2, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[17,1]] },
    // 29
    { hint: "Row 3 has 1, 3, 4, 6. Column B has 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[13,5]] },
    // 30
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column C has 1, 3, 4, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[14,2]] },
    // 31
    { hint: "Row 4 has 1, 2, 5, 6. Column A has 1, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[18,4]] },
    // 32
    { hint: "Row 4 has 1, 2, 4, 5, 6. Column F has 1, 2, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[23,3]] },
    // 33
    { hint: "Row 6 has 3, 6. Column A has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[30,2]] },
    // 34
    { hint: "Row 6 has 2, 3, 6. Column B has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[31,1]] },
    // 35
    { hint: "Row 6 has 1, 2, 3, 6. Column C has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[32,5]] },
    // 36
    { hint: "Row 6 has 1, 2, 3, 5, 6. Column F has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[35,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
