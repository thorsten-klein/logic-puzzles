// Mathrax, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mathrax', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWF0aHJheCIsImQiOnsibiI6NiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImsiOiIxLjIuKjQsMy4yLis5LDMuNC4vMywyLjMuKzgsNS4zLi00LDIuNS4tMiw0LjMuLTMifX0',
  steps: [
    // 1
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[8,2]] },
    // 2
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[1,2]] },
    // 3
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[15,6]] },
    // 4
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[21,3]] },
    // 5
    { hint: "Only 3 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[11,3]] },
    // 6
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[16,1]] },
    // 7
    { hint: "Only 2 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[22,2]] },
    // 8
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[26,6]] },
    // 9
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[20,4]] },
    // 10
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[2,1]] },
    // 11
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[7,4]] },
    // 12
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[9,5]] },
    // 13
    { hint: "Row 1 has 1, 2. Column D has 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[3,4]] },
    // 14
    { hint: "Row 2 has 2, 3, 4, 5. Column E has 1, 2. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[10,6]] },
    // 15
    { hint: "Row 2 has 2, 3, 4, 5, 6. Column A has nothing yet. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[6,1]] },
    // 16
    { hint: "Only 5 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[13,5]] },
    // 17
    { hint: "Row 3 has 1, 5, 6. Column C has 1, 2, 4, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[14,3]] },
    // 18
    { hint: "Row 6 has nothing yet. Column C has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[32,5]] },
    // 19
    { hint: "Only 4 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[17,4]] },
    // 20
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column A has 1. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[12,2]] },
    // 21
    { hint: "Only 6 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[19,6]] },
    // 22
    { hint: "Row 4 has 2, 3, 4, 6. Column A has 1, 2. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[18,5]] },
    // 23
    { hint: "Row 4 has 2, 3, 4, 5, 6. Column F has 3, 4. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[23,1]] },
    // 24
    { hint: "Only 1 fits here. Look at the corner clues: with the numbers its row and column already hold, no other number works.",
      set: [[27,1]] },
    // 25
    { hint: "Row 5 has 1, 6. Column B has 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[25,3]] },
    // 26
    { hint: "Row 5 has 1, 3, 6. Column A has 1, 2, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[24,4]] },
    // 27
    { hint: "Row 5 has 1, 3, 4, 6. Column E has 1, 2, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[28,5]] },
    // 28
    { hint: "Row 1 has 1, 2, 4. Column E has 1, 2, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[4,3]] },
    // 29
    { hint: "Row 1 has 1, 2, 3, 4. Column A has 1, 2, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[0,6]] },
    // 30
    { hint: "Row 1 has 1, 2, 3, 4, 6. Column F has 1, 3, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[5,5]] },
    // 31
    { hint: "Row 5 has 1, 3, 4, 5, 6. Column F has 1, 3, 4, 5. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[29,2]] },
    // 32
    { hint: "Row 6 has 5. Column A has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[30,3]] },
    // 33
    { hint: "Row 6 has 3, 5. Column B has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[31,1]] },
    // 34
    { hint: "Row 6 has 1, 3, 5. Column D has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[33,2]] },
    // 35
    { hint: "Row 6 has 1, 2, 3, 5. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[34,4]] },
    // 36
    { hint: "Row 6 has 1, 2, 3, 4, 5. Column F has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[35,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
