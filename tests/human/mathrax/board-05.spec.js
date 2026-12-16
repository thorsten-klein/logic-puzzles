// Mathrax, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NywiZyI6IjAwMDAwMDMwMDA3MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAiLCJrIjoiNS4zLis4LDIuNi4tMSw2LjEuKzEwLDQuMi4tNCw0LjYuLTMsNi4zLi0xLDIuMS4vMiw0LjMuKzEyIn19',
  steps: [
    // 1
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[24,6]] },
    // 2
    { hint: "Only 7 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[23,7]] },
    // 3
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[29,3]] },
    // 4
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[30,6]] },
    // 5
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[22,2]] },
    // 6
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[31,5]] },
    // 7
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[37,3]] },
    // 8
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[38,2]] },
    // 9
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[44,1]] },
    // 10
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[45,4]] },
    // 11
    { hint: "Row 1 has 3. Column D has 2, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[3,1]] },
    // 12
    { hint: "Row 3 has nothing yet. Column D has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[17,3]] },
    // 13
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[14,2]] },
    // 14
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,3]] },
    // 15
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[15,6]] },
    // 16
    { hint: "Column B still needs a 1, and this is the only cell where it can go.",
      set: [[8,1]] },
    // 17
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[35,5]] },
    // 18
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[36,4]] },
    // 19
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[42,6]] },
    // 20
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[43,5]] },
    // 21
    { hint: "Row 1 has 1, 3. Column B has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[1,7]] },
    // 22
    { hint: "Row 1 has 1, 3, 7. Column A has 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[0,4]] },
    // 23
    { hint: "Row 4 has 2, 6, 7. Column A has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[21,1]] },
    // 24
    { hint: "Row 5 has 3, 5, 6. Column A has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[28,7]] },
    // 25
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[27,5]] },
    // 26
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[26,4]] },
    // 27
    { hint: "Row 4 has 1, 2, 4, 5, 6, 7. Column E has nothing yet. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[25,3]] },
    // 28
    { hint: "Row 5 has 3, 5, 6, 7. Column F has 1, 4. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[33,2]] },
    // 29
    { hint: "Row 7 still needs a 3, and this is the only cell where it can go.",
      set: [[47,3]] },
    // 30
    { hint: "Column F still needs a 7, and this is the only cell where it can go.",
      set: [[19,7]] },
    // 31
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[12,5]] },
    // 32
    { hint: "Row 1 has 1, 3, 4, 7. Column F has 1, 2, 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[5,6]] },
    // 33
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[13,6]] },
    // 34
    { hint: "Row 6 has 1, 2, 3, 4, 5. Column G has 3, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[41,7]] },
    // 35
    { hint: "Row 6 has 1, 2, 3, 4, 5, 7. Column E has 3. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[39,6]] },
    // 36
    { hint: "Row 7 has 1, 3, 4, 5, 6. Column G has 3, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[48,2]] },
    // 37
    { hint: "Row 7 has 1, 2, 3, 4, 5, 6. Column E has 3, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[46,7]] },
    // 38
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[20,4]] },
    // 39
    { hint: "Row 3 has 2, 3, 4, 6, 7. Column C has 1, 3, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[16,5]] },
    // 40
    { hint: "Row 1 has 1, 3, 4, 6, 7. Column C has 1, 3, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[2,2]] },
    // 41
    { hint: "Row 1 has 1, 2, 3, 4, 6, 7. Column E has 3, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[4,5]] },
    // 42
    { hint: "Row 2 has 1, 3, 5, 6, 7. Column C has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[9,4]] },
    // 43
    { hint: "Row 2 has 1, 3, 4, 5, 6, 7. Column E has 3, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[11,2]] },
    // 44
    { hint: "Row 3 has 2, 3, 4, 5, 6, 7. Column E has 2, 3, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[18,1]] },
    // 45
    { hint: "Row 5 has 2, 3, 5, 6, 7. Column E has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[32,4]] },
    // 46
    { hint: "Row 5 has 2, 3, 4, 5, 6, 7. Column G has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
