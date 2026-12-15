// Mathrax, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NiwiZyI6IjAwMDUwMDAwMDAwMDAwMDAwMDYwMDAwMDAwMDAwMDAwMDAwMCIsImsiOiI0LjEuLTEsNC40Li0xLDIuMy4rNywxLjEuLTEsMi41Li00LDMuMy4tMiJ9fQ',
  steps: [
    // 1
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[25,5]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[0,4]] },
    // 3
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,3]] },
    // 4
    { hint: "Row 3 still needs a 4. By row and column alone it could go in cells B3, C3, D3, E3 or F3. Using the corner clues, cells C3, D3, E3 and F3 drop out. So it must go here.",
      set: [[13,4]] },
    // 5
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[1,1]] },
    // 6
    { hint: "Row 4 has 6. Column B has 1, 3, 4, 5. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[19,2]] },
    // 7
    { hint: "Row 6 has nothing yet. Column B has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[31,6]] },
    // 8
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[6,2]] },
    // 9
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[2,3]] },
    // 10
    { hint: "Row 2 still needs a 4. By row and column alone it could go in cells C2, D2, E2 or F2. Using the corner clues, cells D2, E2 and F2 drop out. So it must go here.",
      set: [[8,4]] },
    // 11
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[15,3]] },
    // 12
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[14,6]] },
    // 13
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[9,1]] },
    // 14
    { hint: "Row 4 has 2, 6. Column D has 1, 3, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[21,4]] },
    // 15
    { hint: "Row 6 has 6. Column D has 1, 3, 4, 5. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[33,2]] },
    // 16
    { hint: "Row 5 has 5. Column D has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[27,6]] },
    // 17
    { hint: "Column C still needs a 2, and this is the only cell where it can go.",
      set: [[26,2]] },
    // 18
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[22,5]] },
    // 19
    { hint: "Row 2 has 1, 2, 3, 4. Column E has 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[10,6]] },
    // 20
    { hint: "Row 1 has 1, 3, 4, 5. Column E has 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[4,2]] },
    // 21
    { hint: "Row 1 has 1, 2, 3, 4, 5. Column F has nothing yet. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[5,6]] },
    // 22
    { hint: "Row 2 has 1, 2, 3, 4, 6. Column F has 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[11,5]] },
    // 23
    { hint: "Row 3 has 3, 4, 6. Column E has 2, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[16,1]] },
    // 24
    { hint: "Row 3 has 1, 3, 4, 6. Column A has 2, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[12,5]] },
    // 25
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column F has 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[17,2]] },
    // 26
    { hint: "Row 4 has 2, 4, 5, 6. Column C has 2, 3, 4, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[20,1]] },
    // 27
    { hint: "Row 4 has 1, 2, 4, 5, 6. Column F has 2, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[23,3]] },
    // 28
    { hint: "Row 6 has 2, 6. Column C has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[32,5]] },
    // 29
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[28,3]] },
    // 30
    { hint: "Row 5 has 2, 3, 5, 6. Column A has 2, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[24,1]] },
    // 31
    { hint: "Row 5 has 1, 2, 3, 5, 6. Column F has 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[29,4]] },
    // 32
    { hint: "Row 6 has 2, 5, 6. Column A has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[30,3]] },
    // 33
    { hint: "Row 6 has 2, 3, 5, 6. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[34,4]] },
    // 34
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
