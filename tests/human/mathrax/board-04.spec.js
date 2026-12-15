// Mathrax, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImsiOiIxLjQuLTMsMy41Li0yLDQuMS4tMiwyLjIuLTMsNC4zLi0zLDEuMS4rNCJ9fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[0,1]] },
    // 2
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[1,2]] },
    // 3
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[6,2]] },
    // 4
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,3]] },
    // 5
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[14,6]] },
    // 6
    { hint: "Row 1 still needs a 6. By row and column alone it could go in cells D1, E1 or F1. Using the corner clues, cells D1 and E1 drop out. So it must go here.",
      set: [[5,6]] },
    // 7
    { hint: "Row 1 still needs a 5. By row and column alone it could go in cells C1, D1 or E1. Using the corner clues, cells D1 and E1 drop out. So it must go here.",
      set: [[2,5]] },
    // 8
    { hint: "Row 2 still needs a 5. By row and column alone it could go in cells D2, E2 or F2. Using the corner clues, cells D2 and E2 drop out. So it must go here.",
      set: [[11,5]] },
    // 9
    { hint: "Row 2 still needs a 4. By row and column alone it could go in cells C2, D2 or E2. Using the corner clues, cells D2 and E2 drop out. So it must go here.",
      set: [[8,4]] },
    // 10
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[13,1]] },
    // 11
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[3,3]] },
    // 12
    { hint: "Row 1 has 1, 2, 3, 5, 6. Column E has nothing yet. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[4,4]] },
    // 13
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[9,1]] },
    // 14
    { hint: "Row 2 has 1, 2, 3, 4, 5. Column E has 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[10,6]] },
    // 15
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[12,5]] },
    // 16
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[15,2]] },
    // 17
    { hint: "Row 3 has 1, 2, 5, 6. Column E has 4, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[16,3]] },
    // 18
    { hint: "Row 3 has 1, 2, 3, 5, 6. Column F has 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[17,4]] },
    // 19
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[22,2]] },
    // 20
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[23,1]] },
    // 21
    { hint: "Row 4 has 1, 2. Column C has 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[20,3]] },
    // 22
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[27,6]] },
    // 23
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[18,6]] },
    // 24
    { hint: "Row 6 still needs a 6, and this is the only cell where it can go.",
      set: [[31,6]] },
    // 25
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[19,5]] },
    // 26
    { hint: "Row 4 has 1, 2, 3, 5, 6. Column D has 1, 2, 3, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[21,4]] },
    // 27
    { hint: "Row 5 has 6. Column B has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[25,4]] },
    // 28
    { hint: "Row 5 has 4, 6. Column A has 1, 2, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[24,3]] },
    // 29
    { hint: "Row 5 has 3, 4, 6. Column F has 1, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[29,2]] },
    // 30
    { hint: "Row 5 has 2, 3, 4, 6. Column C has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[26,1]] },
    // 31
    { hint: "Row 5 has 1, 2, 3, 4, 6. Column E has 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[28,5]] },
    // 32
    { hint: "Row 6 has 6. Column A has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[30,4]] },
    // 33
    { hint: "Row 6 has 4, 6. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[32,2]] },
    // 34
    { hint: "Row 6 has 2, 4, 6. Column D has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[33,5]] },
    // 35
    { hint: "Row 6 has 2, 4, 5, 6. Column E has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[34,1]] },
    // 36
    { hint: "Row 6 has 1, 2, 4, 5, 6. Column F has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[35,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
