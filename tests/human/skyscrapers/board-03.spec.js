// Skyscrapers, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjYsImMiOiIxMDAwMjAwMDIwMDAwMzAwNDAzMDMwMDMiLCJnIjoiMDAwMDAzMDAwMDE1MDAwMDAwMDAwMzAwMDAwMDAwMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 6 fits here. Look at the view clue for column A (top 1): with the numbers its row and column already hold, no other number works.",
      set: [[0,6]] },
    // 2
    { hint: "Only 6 fits here. Look at the view clues for column C (bottom 2) and row 6 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[33,6]] },
    // 3
    { hint: "Only 6 fits here. Look at the view clue for row 2 (left 3): with the numbers its row and column already hold, no other number works.",
      set: [[8,6]] },
    // 4
    { hint: "Only 6 fits here. Look at the view clue for row 3 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[13,6]] },
    // 5
    { hint: "Only 5 fits here. Look at the view clues for column E (top 2) and row 1 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[4,5]] },
    // 6
    { hint: "Only 5 fits here. Look at the view clues for column C (bottom 2) and row 5 (left 4): with the numbers its row and column already hold, no other number works.",
      set: [[27,5]] },
    // 7
    { hint: "Column B still needs a 5, and this is the only cell where it can go.",
      set: [[19,5]] },
    // 8
    { hint: "Only 5 fits here. Look at the view clues for column C (bottom 2) and row 3 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[12,5]] },
    // 9
    { hint: "Row 6 still needs a 5, and this is the only cell where it can go.",
      set: [[32,5]] },
    // 10
    { hint: "Only 3 fits here. Look at the view clue for row 3 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 11
    { hint: "Only 4 fits here. Look at the view clue for row 3 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[16,4]] },
    // 12
    { hint: "Only 4 fits here. Look at the view clue for row 6 (right 3): with the numbers its row and column already hold, no other number works.",
      set: [[30,4]] },
    // 13
    { hint: "Row 6 has 1, 4, 5, 6. Column F has 3, 5. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[35,2]] },
    // 14
    { hint: "Row 3 has 3, 4, 5, 6. Column F has 2, 3, 5. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[17,1]] },
    // 15
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column D has 3, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[15,2]] },
    // 16
    { hint: "Row 2 has 1, 5, 6. Column D has 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[9,4]] },
    // 17
    { hint: "Row 1 has 3, 5, 6. Column D has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[3,1]] },
    // 18
    { hint: "Row 6 has 1, 2, 4, 5, 6. Column E has 1, 4, 5. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[34,3]] },
    // 19
    { hint: "Only 2 fits here. Look at the view clue for row 2 (left 3): with the numbers its row and column already hold, no other number works.",
      set: [[6,2]] },
    // 20
    { hint: "Row 2 has 1, 2, 4, 5, 6. Column B has 1, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[7,3]] },
    // 21
    { hint: "Row 4 has 3, 5. Column A has 2, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[18,1]] },
    // 22
    { hint: "Row 5 has 5. Column A has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[24,3]] },
    // 23
    { hint: "Row 5 still needs a 1, and this is the only cell where it can go.",
      set: [[26,1]] },
    // 24
    { hint: "Only 4 fits here. Look at the view clue for row 5 (left 4): with the numbers its row and column already hold, no other number works.",
      set: [[25,4]] },
    // 25
    { hint: "Row 1 has 1, 3, 5, 6. Column B has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[1,2]] },
    // 26
    { hint: "Row 1 has 1, 2, 3, 5, 6. Column C has 1, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[2,4]] },
    // 27
    { hint: "Row 4 has 1, 3, 5. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[20,2]] },
    // 28
    { hint: "Row 4 has 1, 2, 3, 5. Column E has 1, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[22,6]] },
    // 29
    { hint: "Row 4 has 1, 2, 3, 5, 6. Column F has 1, 2, 3, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[23,4]] },
    // 30
    { hint: "Row 5 has 1, 3, 4, 5. Column E has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[28,2]] },
    // 31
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
