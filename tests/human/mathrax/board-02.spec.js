// Mathrax, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NSwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJrIjoiMi4yLi0xLDQuMy4rNyw0LjIuKzUsMS4zLis1LDMuNC5PIn19',
  steps: [
    // 1
    { hint: "Column C still needs a 5. By row and column alone it could go in cells C1, C2, C3, C4 or C5. Using the corner clues, cells C1, C2, C4 and C5 drop out. So it must go here.",
      set: [[12,5]] },
    // 2
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[6,4]] },
    // 3
    { hint: "Row 3 still needs a 4. By row and column alone it could go in cells A3, D3 or E3. Using the corner clues, cells D3 and E3 drop out. So it must go here.",
      set: [[10,4]] },
    // 4
    { hint: "Row 3 still needs a 2. By row and column alone it could go in cells B3, D3 or E3. Using the corner clues, cells D3 and E3 drop out. So it must go here.",
      set: [[11,2]] },
    // 5
    { hint: "Row 4 still needs a 4. By row and column alone it could go in cells C4, D4 or E4. Using the corner clues, cells D4 and E4 drop out. So it must go here.",
      set: [[17,4]] },
    // 6
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[16,3]] },
    // 7
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[18,5]] },
    // 8
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[19,1]] },
    // 9
    { hint: "Row 3 has 2, 4, 5. Column E has 1. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[14,3]] },
    // 10
    { hint: "Row 3 has 2, 3, 4, 5. Column D has 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[13,1]] },
    // 11
    { hint: "Row 4 has 1, 3, 4, 5. Column A has 4. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[15,2]] },
    // 12
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[21,1]] },
    // 13
    { hint: "Row 1 has nothing yet. Column B has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[1,5]] },
    // 14
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[22,2]] },
    // 15
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[2,3]] },
    // 16
    { hint: "Row 1 has 3, 5. Column A has 2, 4. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[0,1]] },
    // 17
    { hint: "Row 2 has 4. Column C has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[7,1]] },
    // 18
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[3,4]] },
    // 19
    { hint: "Row 1 has 1, 3, 4, 5. Column E has 1, 3. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[4,2]] },
    // 20
    { hint: "Row 2 has 1, 4. Column E has 1, 2, 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[9,5]] },
    // 21
    { hint: "Row 2 has 1, 4, 5. Column A has 1, 2, 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[5,3]] },
    // 22
    { hint: "Row 2 has 1, 3, 4, 5. Column D has 1, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[8,2]] },
    // 23
    { hint: "Row 5 has 1, 2. Column A has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[20,5]] },
    // 24
    { hint: "Row 5 has 1, 2, 5. Column D has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[23,3]] },
    // 25
    { hint: "Row 5 has 1, 2, 3, 5. Column E has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
