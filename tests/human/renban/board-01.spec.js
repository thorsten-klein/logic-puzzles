// Renban, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo0LCJnIjoiMCwyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCIsIngiOiIwNzAxMDEwMTA1MDIwNDAzMDIwMjAwMDMwMjAwMDAwNiJ9fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[0,1]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[2,4]] },
    // 3
    { hint: "Row 1 has 1, 2, 4. Column D has nothing yet. Together that is 1, 2, 4, so only 3 is left.",
      set: [[3,3]] },
    // 4
    { hint: "Column D still needs a 4. By row and column alone it could go in cells D2, D3 or D4. Using its region, cells D2 and D3 drop out. So it must go here.",
      set: [[15,4]] },
    // 5
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[4,4]] },
    // 6
    { hint: "Row 3 still needs a 4, and this is the only cell where it can go.",
      set: [[9,4]] },
    // 7
    { hint: "Only 1 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[5,1]] },
    // 8
    { hint: "Row 2 has 1, 4. Column D has 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[7,2]] },
    // 9
    { hint: "Row 2 has 1, 2, 4. Column C has 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[6,3]] },
    // 10
    { hint: "Row 3 has 4. Column D has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[11,1]] },
    // 11
    { hint: "Row 3 has 1, 4. Column C has 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[10,2]] },
    // 12
    { hint: "Row 3 has 1, 2, 4. Column A has 1, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[8,3]] },
    // 13
    { hint: "Row 4 has 4. Column A has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[12,2]] },
    // 14
    { hint: "Row 4 has 2, 4. Column B has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[13,3]] },
    // 15
    { hint: "Row 4 has 2, 3, 4. Column C has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
