// Skyscrapers, board 06 (size 5, Special rule: clues are sums of the heights seen), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 6, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjUsInMiOjEsImMiOiIwLDAsMCwwLDEwLDAsMCwxMywxMSwwLDAsMTAsMCwwLDUsMCwwLDUsMCwwIiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only 3 fits here. Look at the view clue for column C (bottom 13): with the numbers its row and column already hold, no other number works.",
      set: [[17,3]] },
    // 2
    { hint: "Only 1 fits here. Look at the view clue for column C (bottom 13): with the numbers its row and column already hold, no other number works.",
      set: [[22,1]] },
    // 3
    { hint: "Only 2 fits here. Look at the view clue for column D (bottom 11): with the numbers its row and column already hold, no other number works.",
      set: [[23,2]] },
    // 4
    { hint: "Only 5 fits here. Look at the view clue for row 5 (left 5): with the numbers its row and column already hold, no other number works.",
      set: [[20,5]] },
    // 5
    { hint: "Only 5 fits here. Look at the view clue for row 3 (right 5): with the numbers its row and column already hold, no other number works.",
      set: [[14,5]] },
    // 6
    { hint: "Row 4 still needs a 5. By row and column alone it could go in cells B4 or D4. Using the view clue for column D (bottom 11), cells D4 drop out. So it must go here.",
      set: [[16,5]] },
    // 7
    { hint: "Column C still needs a 4. By row and column alone it could go in cells C1, C2 or C3. Using the view clues for column C (bottom 13) and row 2 (left 10), cells C1 and C2 drop out. So it must go here.",
      set: [[12,4]] },
    // 8
    { hint: "Only 4 fits here. Look at the view clue for column D (bottom 11): with the numbers its row and column already hold, no other number works.",
      set: [[18,4]] },
    // 9
    { hint: "Column A still needs a 4. By row and column alone it could go in cells A1 or A2. Using the view clue for row 2 (left 10), cells A2 drop out. So it must go here.",
      set: [[0,4]] },
    // 10
    { hint: "Column A still needs a 3. By row and column alone it could go in cells A2 or A3. Using the view clue for row 2 (left 10), cells A2 drop out. So it must go here.",
      set: [[10,3]] },
    // 11
    { hint: "Row 3 has 3, 4, 5. Column D has 2, 4. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[13,1]] },
    // 12
    { hint: "Row 3 has 1, 3, 4, 5. Column B has 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[11,2]] },
    // 13
    { hint: "Only 1 fits here. Look at the view clue for row 2 (left 10): with the numbers its row and column already hold, no other number works.",
      set: [[5,1]] },
    // 14
    { hint: "Row 4 has 3, 4, 5. Column A has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[15,2]] },
    // 15
    { hint: "Row 4 has 2, 3, 4, 5. Column E has 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[19,1]] },
    // 16
    { hint: "Row 1 still needs a 1, and this is the only cell where it can go.",
      set: [[1,1]] },
    // 17
    { hint: "Only 2 fits here. Look at the view clue for column E (top 10): with the numbers its row and column already hold, no other number works.",
      set: [[4,2]] },
    // 18
    { hint: "Row 1 has 1, 2, 4. Column C has 1, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[2,5]] },
    // 19
    { hint: "Row 1 has 1, 2, 4, 5. Column D has 1, 2, 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[3,3]] },
    // 20
    { hint: "Row 2 has 1. Column C has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[7,2]] },
    // 21
    { hint: "Row 2 has 1, 2. Column D has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[8,5]] },
    // 22
    { hint: "Only 3 fits here. Look at the view clue for column E (top 10): with the numbers its row and column already hold, no other number works.",
      set: [[9,3]] },
    // 23
    { hint: "Row 2 has 1, 2, 3, 5. Column B has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[6,4]] },
    // 24
    { hint: "Row 5 has 1, 2, 5. Column B has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[21,3]] },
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
