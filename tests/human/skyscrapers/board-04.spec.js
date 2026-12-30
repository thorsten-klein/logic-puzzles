// Skyscrapers, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjYsImMiOiIzMzAzMDAxMDMwMzAwMDA1MDAwMDAwMzIiLCJnIjoiMDAwMDAwMDAwMDAwMDAwMjAwMDAwMTAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 6 fits here. Look at the view clue for column A (bottom 1): with the numbers its row and column already hold, no other number works.",
      set: [[30,6]] },
    // 2
    { hint: "Only 6 fits here. Look at the view clue for column D (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[27,6]] },
    // 3
    { hint: "Only 2 fits here. Look at the view clue for row 4 (left 5): with the numbers its row and column already hold, no other number works.",
      set: [[18,2]] },
    // 4
    { hint: "Only 3 fits here. Look at the view clue for row 4 (left 5): with the numbers its row and column already hold, no other number works.",
      set: [[19,3]] },
    // 5
    { hint: "Only 6 fits here. Look at the view clue for column B (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[13,6]] },
    // 6
    { hint: "Only 4 fits here. Look at the view clue for row 4 (left 5): with the numbers its row and column already hold, no other number works.",
      set: [[20,4]] },
    // 7
    { hint: "Only 5 fits here. Look at the view clue for row 4 (left 5): with the numbers its row and column already hold, no other number works.",
      set: [[22,5]] },
    // 8
    { hint: "Row 4 has 1, 2, 3, 4, 5. Column F has nothing yet. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[23,6]] },
    // 9
    { hint: "Only 5 fits here. Look at the view clue for row 6 (right 2): with the numbers its row and column already hold, no other number works.",
      set: [[35,5]] },
    // 10
    { hint: "Only 5 fits here. Look at the view clue for column D (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[9,5]] },
    // 11
    { hint: "Only 5 fits here. Look at the view clue for column B (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[25,5]] },
    // 12
    { hint: "Only 5 fits here. Look at the view clue for column A (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[12,5]] },
    // 13
    { hint: "Row 1 still needs a 5, and this is the only cell where it can go.",
      set: [[2,5]] },
    // 14
    { hint: "Row 1 still needs a 6, and this is the only cell where it can go.",
      set: [[4,6]] },
    // 15
    { hint: "Row 2 still needs a 6, and this is the only cell where it can go.",
      set: [[8,6]] },
    // 16
    { hint: "Only 4 fits here. Look at the view clues for column E (bottom 3) and row 5 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[24,4]] },
    // 17
    { hint: "Only 3 fits here. Look at the view clue for column A (top 3): with the numbers its row and column already hold, no other number works.",
      set: [[0,3]] },
    // 18
    { hint: "Row 1 has 3, 5, 6. Column D has 1, 2, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[3,4]] },
    // 19
    { hint: "Row 2 has 5, 6. Column A has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[6,1]] },
    // 20
    { hint: "Row 6 has 5, 6. Column D has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[33,3]] },
    // 21
    { hint: "Only 3 fits here. Look at the view clue for column C (bottom 3): with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 22
    { hint: "Only 1 fits here. Look at the view clue for column C (bottom 3): with the numbers its row and column already hold, no other number works.",
      set: [[26,1]] },
    // 23
    { hint: "Row 6 has 3, 5, 6. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[32,2]] },
    // 24
    { hint: "Only 1 fits here. Look at the view clue for column E (bottom 3): with the numbers its row and column already hold, no other number works.",
      set: [[16,1]] },
    // 25
    { hint: "Row 3 has 1, 2, 3, 5, 6. Column F has 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[17,4]] },
    // 26
    { hint: "Row 6 has 2, 3, 5, 6. Column E has 1, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[34,4]] },
    // 27
    { hint: "Row 6 has 2, 3, 4, 5, 6. Column B has 3, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[31,1]] },
    // 28
    { hint: "Row 1 has 3, 4, 5, 6. Column B has 1, 3, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[1,2]] },
    // 29
    { hint: "Row 1 has 2, 3, 4, 5, 6. Column F has 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[5,1]] },
    // 30
    { hint: "Row 2 has 1, 5, 6. Column B has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[7,4]] },
    // 31
    { hint: "Only 3 fits here. Look at the view clue for row 5 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[28,3]] },
    // 32
    { hint: "Row 2 has 1, 4, 5, 6. Column E has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[10,2]] },
    // 33
    { hint: "Row 2 has 1, 2, 4, 5, 6. Column F has 1, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[11,3]] },
    // 34
    { hint: "Row 5 has 1, 3, 4, 5, 6. Column F has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[29,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
