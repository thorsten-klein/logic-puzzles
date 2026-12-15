// Renban, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDAsMCwwLDQsMCwwLDAsMCwwLDIsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDUwYTBhMGMwNjBoMDAwMDBhMDYwNjA4MDAwMDBqMDYwNjBnMDAwaTA3MDcwMzAzMGIwZjA3MDcwMzA5MDQwNDAxMGUwZDAyIn19',
  steps: [
    // 1
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 6.",
      set: [[0,6]] },
    // 2
    { hint: "Row 2 still needs a 6. By row and column alone it could go in cells B2, C2, D2 or E2. Using its region, cells C2, D2 and E2 drop out. So it must go here.",
      set: [[7,6]] },
    // 3
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2, C2 or D2. Using its region, cells A2 and D2 drop out. So it must go here.",
      set: [[8,1]] },
    // 4
    { hint: "Row 1 still needs a 1, and this is the only cell where it can go.",
      set: [[3,1]] },
    // 5
    { hint: "Row 1 still needs a 5. By row and column alone it could go in cells B1, C1 or E1. Using its region, cells B1 and C1 drop out. So it must go here.",
      set: [[4,5]] },
    // 6
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[15,2]] },
    // 7
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[18,2]] },
    // 8
    { hint: "Row 4 still needs a 1, and this is the only cell where it can go.",
      set: [[23,1]] },
    // 9
    { hint: "Row 6 still needs a 1, and this is the only cell where it can go.",
      set: [[30,1]] },
    // 10
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[22,3]] },
    // 11
    { hint: "Row 2 has 1, 2, 6. Column E has 1, 3, 5. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[10,4]] },
    // 12
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[9,3]] },
    // 13
    { hint: "Row 2 has 1, 2, 3, 4, 6. Column A has 1, 2, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[6,5]] },
    // 14
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[26,3]] },
    // 15
    { hint: "Row 1 has 1, 4, 5, 6. Column C has 1, 3. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[2,2]] },
    // 16
    { hint: "Row 1 has 1, 2, 4, 5, 6. Column B has 1, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[1,3]] },
    // 17
    { hint: "Row 5 has 1, 3. Column A has 1, 2, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[24,4]] },
    // 18
    { hint: "Row 3 has 1, 2. Column A has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[12,3]] },
    // 19
    { hint: "Row 5 still needs a 2, and this is the only cell where it can go.",
      set: [[28,2]] },
    // 20
    { hint: "Row 6 has 1. Column E has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[34,6]] },
    // 21
    { hint: "Row 6 still needs a 2, and this is the only cell where it can go.",
      set: [[31,2]] },
    // 22
    { hint: "Row 6 still needs a 3, and this is the only cell where it can go.",
      set: [[35,3]] },
    // 23
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[13,4]] },
    // 24
    { hint: "Row 4 has 1, 2, 3. Column B has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[19,5]] },
    // 25
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[27,5]] },
    // 26
    { hint: "Row 5 has 1, 2, 3, 4, 5. Column F has 1, 2, 3, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[29,6]] },
    // 27
    { hint: "Row 3 has 1, 2, 3, 4. Column F has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[17,5]] },
    // 28
    { hint: "Row 3 has 1, 2, 3, 4, 5. Column C has 1, 2, 3. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[14,6]] },
    // 29
    { hint: "Row 4 has 1, 2, 3, 5. Column C has 1, 2, 3, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[20,4]] },
    // 30
    { hint: "Row 4 has 1, 2, 3, 4, 5. Column D has 1, 2, 3, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[21,6]] },
    // 31
    { hint: "Row 6 has 1, 2, 3, 6. Column C has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[32,5]] },
    // 32
    { hint: "Row 6 has 1, 2, 3, 5, 6. Column D has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[33,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
