// Skyscrapers, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjcsImMiOiI0MzAwMDAwMDAwMjA0NTIwMDAzMDAwMjAyMDA1IiwiZyI6IjAwMDAwMDAwMDAwMDAwMDUwMDAyMDIzMDEwMDAwMDA3MDAwMDAwMDEwMDEwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only 7 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[35,7]] },
    // 2
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[8,6]] },
    // 3
    { hint: "Only 7 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[43,7]] },
    // 4
    { hint: "Row 6 still needs a 6. By row and column alone it could go in cells C6, D6, F6 or G6. Using the view clues, cells D6, F6 and G6 drop out. So it must go here.",
      set: [[37,6]] },
    // 5
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[45,6]] },
    // 6
    { hint: "Column A still needs a 5. By row and column alone it could go in cells A1, A2 or A5. Using the view clues, cells A1 and A5 drop out. So it must go here.",
      set: [[7,5]] },
    // 7
    { hint: "Column A still needs a 6. By row and column alone it could go in cells A1, A3 or A5. Using the view clues, cells A1 and A5 drop out. So it must go here.",
      set: [[14,6]] },
    // 8
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[28,3]] },
    // 9
    { hint: "Row 1 has nothing yet. Column A has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[0,4]] },
    // 10
    { hint: "Column G still needs a 7. By row and column alone it could go in cells G1, G2, G3 or G4. Using the view clues, cells G1, G2 and G4 drop out. So it must go here.",
      set: [[20,7]] },
    // 11
    { hint: "Row 3 still needs a 1, and this is the only cell where it can go.",
      set: [[16,1]] },
    // 12
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[1,2]] },
    // 13
    { hint: "Row 6 has 1, 6, 7. Column B has 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[36,4]] },
    // 14
    { hint: "Row 5 has 3, 7. Column B has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[29,1]] },
    // 15
    { hint: "Only 7 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[2,7]] },
    // 16
    { hint: "Only 2 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[32,2]] },
    // 17
    { hint: "Only 6 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[33,6]] },
    // 18
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[40,5]] },
    // 19
    { hint: "Column D still needs a 5, and this is the only cell where it can go.",
      set: [[3,5]] },
    // 20
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[41,3]] },
    // 21
    { hint: "Row 6 has 1, 3, 4, 5, 6, 7. Column D has 1, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[38,2]] },
    // 22
    { hint: "Only 2 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[9,2]] },
    // 23
    { hint: "Row 7 still needs a 2, and this is the only cell where it can go.",
      set: [[48,2]] },
    // 24
    { hint: "Column C still needs a 3, and this is the only cell where it can go.",
      set: [[44,3]] },
    // 25
    { hint: "Row 7 has 1, 2, 3, 6, 7. Column F has 2, 5, 6. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[47,4]] },
    // 26
    { hint: "Row 4 has 1, 2, 3. Column F has 2, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[26,7]] },
    // 27
    { hint: "Row 7 has 1, 2, 3, 4, 6, 7. Column E has 1, 2. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[46,5]] },
    // 28
    { hint: "Row 2 still needs a 7, and this is the only cell where it can go.",
      set: [[11,7]] },
    // 29
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[10,3]] },
    // 30
    { hint: "Row 2 has 2, 3, 5, 6, 7. Column F has 2, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[12,1]] },
    // 31
    { hint: "Row 1 has 2, 4, 5, 7. Column F has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[5,3]] },
    // 32
    { hint: "Row 1 has 2, 3, 4, 5, 7. Column E has 1, 2, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[4,6]] },
    // 33
    { hint: "Row 1 has 2, 3, 4, 5, 6, 7. Column G has 2, 3, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[6,1]] },
    // 34
    { hint: "Row 2 has 1, 2, 3, 5, 6, 7. Column G has 1, 2, 3, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[13,4]] },
    // 35
    { hint: "Row 3 has 1, 2, 5, 6, 7. Column D has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[17,4]] },
    // 36
    { hint: "Row 3 has 1, 2, 4, 5, 6, 7. Column E has 1, 2, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[18,3]] },
    // 37
    { hint: "Row 4 has 1, 2, 3, 7. Column E has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[25,4]] },
    // 38
    { hint: "Row 4 has 1, 2, 3, 4, 7. Column C has 1, 2, 3, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[23,5]] },
    // 39
    { hint: "Row 4 has 1, 2, 3, 4, 5, 7. Column G has 1, 2, 3, 4, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[27,6]] },
    // 40
    { hint: "Row 5 has 1, 2, 3, 6, 7. Column C has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[30,4]] },
    // 41
    { hint: "Row 5 has 1, 2, 3, 4, 6, 7. Column G has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[34,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
