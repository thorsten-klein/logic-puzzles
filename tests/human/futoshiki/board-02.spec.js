// Futoshiki, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo1LCJoIjoiLi48Ljw-Li4uLi4uLi4uPD4uLi4iLCJ2Ijoidi4uLi4uLl4udi52LnZeLi52Li4iLCJnIjoiMDAwMDAwMDAwMDAwMDAzMDAwMDAwMjAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 3 still needs a 1. By row and column alone it could go in cells A3, B3, C3 or D3. Using the signs, cells B3, C3 and D3 drop out. So it must go here.",
      set: [[10,1]] },
    // 2
    { hint: "Column E still needs a 2. By row and column alone it could go in cells E1, E2 or E4. Using the signs, cells E2 and E4 drop out. So it must go here.",
      set: [[4,2]] },
    // 3
    { hint: "Column E still needs a 1. By row and column alone it could go in cells E2, E4 or E5. Using the signs, cells E2 and E4 drop out. So it must go here.",
      set: [[24,1]] },
    // 4
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[0,4]] },
    // 5
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[1,1]] },
    // 6
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,3]] },
    // 7
    { hint: "Row 1 has 1, 2, 3, 4. Column D has nothing yet. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[3,5]] },
    // 8
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[17,5]] },
    // 9
    { hint: "Row 4 has 5. Column E has 1, 2, 3. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[19,4]] },
    // 10
    { hint: "Row 2 has nothing yet. Column E has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[9,5]] },
    // 11
    { hint: "Row 4 has 4, 5. Column B has 1, 2. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[16,3]] },
    // 12
    { hint: "Row 2 has 5. Column B has 1, 2, 3. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[6,4]] },
    // 13
    { hint: "Row 3 has 1, 3. Column B has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[11,5]] },
    // 14
    { hint: "Row 4 has 3, 4, 5. Column A has 1, 4. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[15,2]] },
    // 15
    { hint: "Row 2 has 4, 5. Column A has 1, 2, 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[5,3]] },
    // 16
    { hint: "Row 4 has 2, 3, 4, 5. Column D has 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[18,1]] },
    // 17
    { hint: "Row 2 has 3, 4, 5. Column D has 1, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[8,2]] },
    // 18
    { hint: "Row 2 has 2, 3, 4, 5. Column C has 3, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[7,1]] },
    // 19
    { hint: "Row 3 has 1, 3, 5. Column D has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[13,4]] },
    // 20
    { hint: "Row 3 has 1, 3, 4, 5. Column C has 1, 3, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[12,2]] },
    // 21
    { hint: "Row 5 has 1, 2. Column A has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[20,5]] },
    // 22
    { hint: "Row 5 has 1, 2, 5. Column C has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[22,4]] },
    // 23
    { hint: "Row 5 has 1, 2, 4, 5. Column D has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[23,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
