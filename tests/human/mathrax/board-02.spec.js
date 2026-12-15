// Mathrax, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NSwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJrIjoiMS4zLi0yLDIuMi4rNyw0LjEuLTEsMy40Lis2LDQuMi4tMyJ9fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[0,2]] },
    // 2
    { hint: "Column B still needs a 1. By row and column alone it could go in cells B1, B2, B3, B4 or B5. Using the corner clues, cells B2, B3, B4 and B5 drop out. So it must go here.",
      set: [[1,1]] },
    // 3
    { hint: "Column B still needs a 3. By row and column alone it could go in cells B2, B3, B4 or B5. Using the corner clues, cells B3, B4 and B5 drop out. So it must go here.",
      set: [[6,3]] },
    // 4
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[12,4]] },
    // 5
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[2,3]] },
    // 6
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[3,4]] },
    // 7
    { hint: "Row 1 has 1, 2, 3, 4. Column E has nothing yet. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[4,5]] },
    // 8
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,2]] },
    // 9
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[11,5]] },
    // 10
    { hint: "Row 3 still needs a 2. By row and column alone it could go in cells D3 or E3. Using the corner clues, cells E3 drop out. So it must go here.",
      set: [[13,2]] },
    // 11
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[19,4]] },
    // 12
    { hint: "Row 2 has 2, 3. Column E has 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[9,1]] },
    // 13
    { hint: "Row 2 has 1, 2, 3. Column D has 2, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[8,5]] },
    // 14
    { hint: "Row 2 has 1, 2, 3, 5. Column A has 2. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[5,4]] },
    // 15
    { hint: "Row 3 has 2, 4, 5. Column E has 1, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[14,3]] },
    // 16
    { hint: "Row 3 has 2, 3, 4, 5. Column A has 2, 4. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[10,1]] },
    // 17
    { hint: "Row 4 has 4. Column B has 1, 3, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[16,2]] },
    // 18
    { hint: "Row 5 has nothing yet. Column B has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[21,4]] },
    // 19
    { hint: "Row 5 has 4. Column E has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[24,2]] },
    // 20
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[17,1]] },
    // 21
    { hint: "Row 4 has 1, 2, 4. Column D has 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[18,3]] },
    // 22
    { hint: "Row 4 has 1, 2, 3, 4. Column A has 1, 2, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[15,5]] },
    // 23
    { hint: "Row 5 has 2, 4. Column A has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[20,3]] },
    // 24
    { hint: "Row 5 has 2, 3, 4. Column C has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[22,5]] },
    // 25
    { hint: "Row 5 has 2, 3, 4, 5. Column D has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
