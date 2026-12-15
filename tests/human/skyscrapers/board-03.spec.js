// Skyscrapers, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjYsImMiOiIwMzAwMjAwMDMxMDIwMDA0NDIwNTQwMjAiLCJnIjoiMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[6,6]] },
    // 2
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,5]] },
    // 3
    { hint: "Only 4 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 4
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[10,3]] },
    // 5
    { hint: "Row 2 has 1, 3, 4, 5, 6. Column F has nothing yet. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[11,2]] },
    // 6
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[28,6]] },
    // 7
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[23,6]] },
    // 8
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[33,6]] },
    // 9
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[13,6]] },
    // 10
    { hint: "Row 1 still needs a 6, and this is the only cell where it can go.",
      set: [[2,6]] },
    // 11
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[0,3]] },
    // 12
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[1,1]] },
    // 13
    { hint: "Row 1 still needs a 2. By row and column alone it could go in cells D1 or E1. Using the view clues, cells E1 drop out. So it must go here.",
      set: [[3,2]] },
    // 14
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[4,5]] },
    // 15
    { hint: "Row 1 has 1, 2, 3, 5, 6. Column F has 2, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[5,4]] },
    // 16
    { hint: "Column F still needs a 5. By row and column alone it could go in cells F3, F5 or F6. Using the view clues, cells F3 and F5 drop out. So it must go here.",
      set: [[35,5]] },
    // 17
    { hint: "Only 4 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[30,4]] },
    // 18
    { hint: "Column A still needs a 5. By row and column alone it could go in cells A3, A4 or A5. Using the view clues, cells A4 and A5 drop out. So it must go here.",
      set: [[12,5]] },
    // 19
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 20
    { hint: "Row 3 has 3, 5, 6. Column D has 1, 2, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[15,4]] },
    // 21
    { hint: "Row 3 has 3, 4, 5, 6. Column F has 2, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[17,1]] },
    // 22
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column E has 3, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[16,2]] },
    // 23
    { hint: "Row 5 has 6. Column F has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[29,3]] },
    // 24
    { hint: "Row 5 has 3, 6. Column D has 1, 2, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[27,5]] },
    // 25
    { hint: "Row 4 has 6. Column D has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[21,3]] },
    // 26
    { hint: "Row 6 has 4, 5, 6. Column E has 2, 3, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[34,1]] },
    // 27
    { hint: "Row 4 has 3, 6. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[22,4]] },
    // 28
    { hint: "Row 4 has 3, 4, 6. Column B has 1, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[19,2]] },
    // 29
    { hint: "Row 4 has 2, 3, 4, 6. Column A has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[18,1]] },
    // 30
    { hint: "Row 4 has 1, 2, 3, 4, 6. Column C has 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[20,5]] },
    // 31
    { hint: "Row 5 has 3, 5, 6. Column A has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[24,2]] },
    // 32
    { hint: "Row 5 has 2, 3, 5, 6. Column B has 1, 2, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[25,4]] },
    // 33
    { hint: "Row 5 has 2, 3, 4, 5, 6. Column C has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[26,1]] },
    // 34
    { hint: "Row 6 has 1, 4, 5, 6. Column B has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[31,3]] },
    // 35
    { hint: "Row 6 has 1, 3, 4, 5, 6. Column C has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[32,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
