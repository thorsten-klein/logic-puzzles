// Renban, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo1LCJnIjoiMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCIsIngiOiIwODBhMDIwMjA2MDEwMTAzMDQwNDAxMDUwNTA0MDQwMTAxMDAwMDA0MDkwNzA3MDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 3 still needs a 1. By row and column alone it could go in cells A3, C3 or E3. Using its region, cells A3 and C3 drop out. So it must go here.",
      set: [[14,1]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[0,1]] },
    // 3
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[1,3]] },
    // 4
    { hint: "Row 1 still needs a 2. By row and column alone it could go in cells C1 or E1. Using its region, cells C1 drop out. So it must go here.",
      set: [[4,2]] },
    // 5
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[17,2]] },
    // 6
    { hint: "Row 2 still needs a 2, and this is the only cell where it can go.",
      set: [[5,2]] },
    // 7
    { hint: "Row 4 still needs a 1, and this is the only cell where it can go.",
      set: [[18,1]] },
    // 8
    { hint: "Row 5 still needs a 1, and this is the only cell where it can go.",
      set: [[22,1]] },
    // 9
    { hint: "Row 5 still needs a 2, and this is the only cell where it can go.",
      set: [[21,2]] },
    // 10
    { hint: "Row 5 still needs a 5. By row and column alone it could go in cells A5, D5 or E5. Using its region, cells D5 and E5 drop out. So it must go here.",
      set: [[20,5]] },
    // 11
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[16,5]] },
    // 12
    { hint: "Row 3 has 1, 2. Column B has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[11,4]] },
    // 13
    { hint: "Row 3 has 1, 2, 4. Column A has 1, 2, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[10,3]] },
    // 14
    { hint: "Row 3 has 1, 2, 3, 4. Column C has 1, 2. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[12,5]] },
    // 15
    { hint: "Row 1 has 1, 2, 3. Column C has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[2,4]] },
    // 16
    { hint: "Row 1 has 1, 2, 3, 4. Column D has 1, 2. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[3,5]] },
    // 17
    { hint: "Row 2 has 1, 2. Column C has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[7,3]] },
    // 18
    { hint: "Row 2 has 1, 2, 3. Column D has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[8,4]] },
    // 19
    { hint: "Row 2 has 1, 2, 3, 4. Column E has 1, 2. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[9,5]] },
    // 20
    { hint: "Row 4 has 1, 2, 5. Column A has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[15,4]] },
    // 21
    { hint: "Row 4 has 1, 2, 4, 5. Column E has 1, 2, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[19,3]] },
    // 22
    { hint: "Row 5 has 1, 2, 5. Column D has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[23,3]] },
    // 23
    { hint: "Row 5 has 1, 2, 3, 5. Column E has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
