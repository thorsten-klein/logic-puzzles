// Skyscrapers, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjYsImMiOiIwMDEwMDAwMDQwMDMwMjAyNTAwMzQwMDQiLCJnIjoiMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[2,6]] },
    // 2
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[28,6]] },
    // 3
    { hint: "Column F still needs a 6. By row and column alone it could go in cells F2, F3, F4 or F6. Using the view clues, cells F2, F3 and F6 drop out. So it must go here.",
      set: [[23,6]] },
    // 4
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[18,5]] },
    // 5
    { hint: "Only 1 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[24,1]] },
    // 6
    { hint: "Column D still needs a 6. By row and column alone it could go in cells D2, D3 or D6. Using the view clues, cells D3 and D6 drop out. So it must go here.",
      set: [[9,6]] },
    // 7
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[10,5]] },
    // 8
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[14,5]] },
    // 9
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[0,4]] },
    // 10
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[6,3]] },
    // 11
    { hint: "Only 4 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[11,4]] },
    // 12
    { hint: "Only 4 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[26,4]] },
    // 13
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[27,5]] },
    // 14
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[5,5]] },
    // 15
    { hint: "Row 6 still needs a 5, and this is the only cell where it can go.",
      set: [[31,5]] },
    // 16
    { hint: "Row 6 still needs a 6, and this is the only cell where it can go.",
      set: [[30,6]] },
    // 17
    { hint: "Row 3 has 5. Column A has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[12,2]] },
    // 18
    { hint: "Row 3 still needs a 6, and this is the only cell where it can go.",
      set: [[13,6]] },
    // 19
    { hint: "Column B still needs a 4, and this is the only cell where it can go.",
      set: [[19,4]] },
    // 20
    { hint: "Column E still needs a 2. By row and column alone it could go in cells E4 or E6. Using the view clues, cells E6 drop out. So it must go here.",
      set: [[22,2]] },
    // 21
    { hint: "Column E still needs a 3. By row and column alone it could go in cells E1, E3 or E6. Using the view clues, cells E3 and E6 drop out. So it must go here.",
      set: [[4,3]] },
    // 22
    { hint: "Row 1 has 2, 3, 4, 5, 6. Column B has 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[1,1]] },
    // 23
    { hint: "Row 2 has 3, 4, 5, 6. Column B has 1, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[7,2]] },
    // 24
    { hint: "Row 2 has 2, 3, 4, 5, 6. Column C has 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[8,1]] },
    // 25
    { hint: "Row 4 has 2, 4, 5, 6. Column C has 1, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[20,3]] },
    // 26
    { hint: "Row 4 has 2, 3, 4, 5, 6. Column D has 2, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[21,1]] },
    // 27
    { hint: "Row 5 has 1, 4, 5, 6. Column B has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[25,3]] },
    // 28
    { hint: "Row 5 has 1, 3, 4, 5, 6. Column F has 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[29,2]] },
    // 29
    { hint: "Row 6 has 5, 6. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[32,2]] },
    // 30
    { hint: "Only 4 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[15,4]] },
    // 31
    { hint: "Row 3 has 2, 4, 5, 6. Column E has 2, 3, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[16,1]] },
    // 32
    { hint: "Row 3 has 1, 2, 4, 5, 6. Column F has 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[17,3]] },
    // 33
    { hint: "Row 6 has 2, 5, 6. Column D has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[33,3]] },
    // 34
    { hint: "Row 6 has 2, 3, 5, 6. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[34,4]] },
    // 35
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
