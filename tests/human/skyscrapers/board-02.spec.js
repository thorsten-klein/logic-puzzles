// Skyscrapers, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('skyscrapers', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2t5c2NyYXBlcnMiLCJkIjp7Im4iOjUsImMiOiIwMDIwMzQzMjAwMDEwMDMwMzMwMCIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[5,5]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[0,1]] },
    // 3
    { hint: "Only 4 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[10,4]] },
    // 4
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[15,3]] },
    // 5
    { hint: "Row 5 has nothing yet. Column A has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[20,2]] },
    // 6
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[1,5]] },
    // 7
    { hint: "Only 5 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[12,5]] },
    // 8
    { hint: "Only 1 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[21,1]] },
    // 9
    { hint: "Only 4 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[8,4]] },
    // 10
    { hint: "Column B still needs a 4, and this is the only cell where it can go.",
      set: [[16,4]] },
    // 11
    { hint: "Only 2 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[4,2]] },
    // 12
    { hint: "Row 1 has 1, 2, 5. Column D has 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[3,3]] },
    // 13
    { hint: "Row 1 has 1, 2, 3, 5. Column C has 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[2,4]] },
    // 14
    { hint: "Row 5 has 1, 2. Column C has 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[22,3]] },
    // 15
    { hint: "Row 5 has 1, 2, 3. Column D has 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[23,5]] },
    // 16
    { hint: "Row 5 has 1, 2, 3, 5. Column E has 2. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[24,4]] },
    // 17
    { hint: "Row 4 still needs a 5, and this is the only cell where it can go.",
      set: [[19,5]] },
    // 18
    { hint: "Only 3 fits here. Look at the view clues: with the numbers its row and column already hold, no other number works.",
      set: [[11,3]] },
    // 19
    { hint: "Row 2 has 4, 5. Column B has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[6,2]] },
    // 20
    { hint: "Row 2 has 2, 4, 5. Column C has 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[7,1]] },
    // 21
    { hint: "Row 2 has 1, 2, 4, 5. Column E has 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[9,3]] },
    // 22
    { hint: "Row 3 has 3, 4, 5. Column E has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[14,1]] },
    // 23
    { hint: "Row 3 has 1, 3, 4, 5. Column D has 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[13,2]] },
    // 24
    { hint: "Row 4 has 3, 4, 5. Column C has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[17,2]] },
    // 25
    { hint: "Row 4 has 2, 3, 4, 5. Column D has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
