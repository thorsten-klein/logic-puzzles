// Mathrax, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NywiZyI6IjAwMDAwMDAwMDAwNzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDciLCJrIjoiNC4zLi0yLDEuMS4tMSwzLjMuKzEwLDIuMS4rNywzLjQuLTEsNS4zLi0zLDUuNS4qNiwxLjIuLTMifX0',
  steps: [
    // 1
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[0,2]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[1,5]] },
    // 3
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[9,2]] },
    // 4
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 6.",
      set: [[2,6]] },
    // 5
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[8,3]] },
    // 6
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,6]] },
    // 7
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[14,4]] },
    // 8
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[15,1]] },
    // 9
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 7.",
      set: [[3,7]] },
    // 10
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[4,4]] },
    // 11
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[5,3]] },
    // 12
    { hint: "Row 1 has 2, 3, 4, 5, 6, 7. Column G has 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[6,1]] },
    // 13
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[10,5]] },
    // 14
    { hint: "Row 2 has 2, 3, 5, 6, 7. Column G has 1, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[13,4]] },
    // 15
    { hint: "Row 2 has 2, 3, 4, 5, 6, 7. Column F has 3. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[12,1]] },
    // 16
    { hint: "Only 7 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[16,7]] },
    // 17
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[17,6]] },
    // 18
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[18,2]] },
    // 19
    { hint: "Row 3 has 1, 2, 4, 6, 7. Column F has 1, 3. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[19,5]] },
    // 20
    { hint: "Row 3 has 1, 2, 4, 5, 6, 7. Column G has 1, 4, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[20,3]] },
    // 21
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[23,4]] },
    // 22
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[24,3]] },
    // 23
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[25,5]] },
    // 24
    { hint: "Row 4 still needs a 1, and this is the only cell where it can go.",
      set: [[21,1]] },
    // 25
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[31,2]] },
    // 26
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[30,1]] },
    // 27
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[32,3]] },
    // 28
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[33,6]] },
    // 29
    { hint: "Row 5 has 1, 2, 3, 6. Column G has 1, 3, 4, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[34,5]] },
    // 30
    { hint: "Row 5 has 1, 2, 3, 5, 6. Column A has 1, 2, 4, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[28,7]] },
    // 31
    { hint: "Row 5 has 1, 2, 3, 5, 6, 7. Column B has 1, 3, 5. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[29,4]] },
    // 32
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[37,5]] },
    // 33
    { hint: "Row 6 has 5. Column A has 1, 2, 4, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[35,3]] },
    // 34
    { hint: "Row 7 has 7. Column A has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[42,5]] },
    // 35
    { hint: "Row 7 has 5, 7. Column C has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[44,3]] },
    // 36
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[38,4]] },
    // 37
    { hint: "Row 7 has 3, 5, 7. Column D has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[45,1]] },
    // 38
    { hint: "Row 7 has 1, 3, 5, 7. Column E has 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[46,6]] },
    // 39
    { hint: "Row 6 has 3, 4, 5. Column E has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[39,1]] },
    // 40
    { hint: "Row 7 has 1, 3, 5, 6, 7. Column B has 1, 3, 4, 5. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[43,2]] },
    // 41
    { hint: "Row 7 has 1, 2, 3, 5, 6, 7. Column F has 1, 3, 5, 6. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[47,4]] },
    // 42
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[40,2]] },
    // 43
    { hint: "Row 4 has 1, 3, 4, 5. Column F has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[26,7]] },
    // 44
    { hint: "Row 4 has 1, 3, 4, 5, 7. Column B has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[22,6]] },
    // 45
    { hint: "Row 4 has 1, 3, 4, 5, 6, 7. Column G has 1, 3, 4, 5, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[27,2]] },
    // 46
    { hint: "Row 6 has 1, 2, 3, 4, 5. Column B has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[36,7]] },
    // 47
    { hint: "Row 6 has 1, 2, 3, 4, 5, 7. Column G has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[41,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
