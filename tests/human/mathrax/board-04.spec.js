// Mathrax, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImsiOiI1LjMuTywzLjQuLTIsNC4zLis5LDIuMi4qMTIsMS41Lis1LDQuMi4tNCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[19,1]] },
    // 2
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[20,6]] },
    // 3
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[21,4]] },
    // 4
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[25,2]] },
    // 5
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[26,5]] },
    // 6
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[27,3]] },
    // 7
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[22,3]] },
    // 8
    { hint: "Column E still needs a 5. By row and column alone it could go in cells E1, E2, E3 or E6. Using the corner clues, cells E1, E2 and E3 drop out. So it must go here.",
      set: [[34,5]] },
    // 9
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[33,1]] },
    // 10
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[15,5]] },
    // 11
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[32,3]] },
    // 12
    { hint: "Row 2 still needs a 5. By row and column alone it could go in cells A2, B2 or F2. Using the corner clues, cells B2 and F2 drop out. So it must go here.",
      set: [[6,5]] },
    // 13
    { hint: "Row 4 has 1, 3, 4, 6. Column A has 5. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[18,2]] },
    // 14
    { hint: "Row 4 has 1, 2, 3, 4, 6. Column F has nothing yet. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[23,5]] },
    // 15
    { hint: "Row 1 still needs a 5, and this is the only cell where it can go.",
      set: [[1,5]] },
    // 16
    { hint: "Row 6 still needs a 2, and this is the only cell where it can go.",
      set: [[35,2]] },
    // 17
    { hint: "Column B still needs a 4. By row and column alone it could go in cells B2, B3 or B6. Using the corner clues, cells B2 and B3 drop out. So it must go here.",
      set: [[31,4]] },
    // 18
    { hint: "Row 6 has 1, 2, 3, 4, 5. Column A has 2, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[30,6]] },
    // 19
    { hint: "Row 1 still needs a 6. By row and column alone it could go in cells D1, E1 or F1. Using the corner clues, cells E1 and F1 drop out. So it must go here.",
      set: [[3,6]] },
    // 20
    { hint: "Row 2 has 5. Column D has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[9,2]] },
    // 21
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 22
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[5,4]] },
    // 23
    { hint: "Row 1 still needs a 3, and this is the only cell where it can go.",
      set: [[0,3]] },
    // 24
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[4,2]] },
    // 25
    { hint: "Row 1 has 2, 3, 4, 5, 6. Column C has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[2,1]] },
    // 26
    { hint: "Row 3 has 5. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[14,2]] },
    // 27
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,6]] },
    // 28
    { hint: "Row 2 has 2, 4, 5, 6. Column E has 2, 3, 5. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[10,1]] },
    // 29
    { hint: "Row 2 has 1, 2, 4, 5, 6. Column F has 2, 4, 5. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[11,3]] },
    // 30
    { hint: "Row 3 has 2, 5. Column B has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[13,3]] },
    // 31
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[16,6]] },
    // 32
    { hint: "Row 3 has 2, 3, 5, 6. Column F has 2, 3, 4, 5. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[17,1]] },
    // 33
    { hint: "Row 3 has 1, 2, 3, 5, 6. Column A has 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[12,4]] },
    // 34
    { hint: "Row 5 has 2, 3, 5. Column A has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[24,1]] },
    // 35
    { hint: "Row 5 has 1, 2, 3, 5. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[28,4]] },
    // 36
    { hint: "Row 5 has 1, 2, 3, 4, 5. Column F has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[29,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
