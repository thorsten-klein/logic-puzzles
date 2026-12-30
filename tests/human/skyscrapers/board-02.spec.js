// Skyscrapers, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjUsImMiOiIwMDAwNTA0MzAwMDAzMDUwMDAwMCIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here. Look at the view clue for column E (top 5): with the numbers its row and column already hold, no other number works.",
      set: [[4,1]] },
    // 2
    { hint: "Only 2 fits here. Look at the view clue for column E (top 5): with the numbers its row and column already hold, no other number works.",
      set: [[9,2]] },
    // 3
    { hint: "Only 3 fits here. Look at the view clue for column E (top 5): with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 4
    { hint: "Only 4 fits here. Look at the view clue for column E (top 5): with the numbers its row and column already hold, no other number works.",
      set: [[19,4]] },
    // 5
    { hint: "Row 5 has nothing yet. Column E has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[24,5]] },
    // 6
    { hint: "Only 1 fits here. Look at the view clue for row 5 (left 5): with the numbers its row and column already hold, no other number works.",
      set: [[20,1]] },
    // 7
    { hint: "Only 5 fits here. Look at the view clue for column B (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[1,5]] },
    // 8
    { hint: "Only 3 fits here. Look at the view clue for column B (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[16,3]] },
    // 9
    { hint: "Only 2 fits here. Look at the view clue for column B (bottom 4): with the numbers its row and column already hold, no other number works.",
      set: [[21,2]] },
    // 10
    { hint: "Only 2 fits here. Look at the view clue for column C (bottom 3): with the numbers its row and column already hold, no other number works.",
      set: [[2,2]] },
    // 11
    { hint: "Only 5 fits here. Look at the view clue for column C (bottom 3): with the numbers its row and column already hold, no other number works.",
      set: [[7,5]] },
    // 12
    { hint: "Row 4 has 3, 4. Column C has 2, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[17,1]] },
    // 13
    { hint: "Row 3 has 3. Column C has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[12,4]] },
    // 14
    { hint: "Row 3 has 3, 4. Column B has 2, 3, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[11,1]] },
    // 15
    { hint: "Row 2 has 2, 5. Column B has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[6,4]] },
    // 16
    { hint: "Row 2 has 2, 4, 5. Column A has 1. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[5,3]] },
    // 17
    { hint: "Row 1 has 1, 2, 5. Column A has 1, 3. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[0,4]] },
    // 18
    { hint: "Row 1 has 1, 2, 4, 5. Column D has nothing yet. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[3,3]] },
    // 19
    { hint: "Row 2 has 2, 3, 4, 5. Column D has 3. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[8,1]] },
    // 20
    { hint: "Row 5 has 1, 2, 5. Column C has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[22,3]] },
    // 21
    { hint: "Row 5 has 1, 2, 3, 5. Column D has 1, 3. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[23,4]] },
    // 22
    { hint: "Only 2 fits here. Look at the view clue for row 3 (left 3): with the numbers its row and column already hold, no other number works.",
      set: [[10,2]] },
    // 23
    { hint: "Row 3 has 1, 2, 3, 4. Column D has 1, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[13,5]] },
    // 24
    { hint: "Row 4 has 1, 3, 4. Column A has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[15,5]] },
    // 25
    { hint: "Row 4 has 1, 3, 4, 5. Column D has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[18,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
