// Renban, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo2LCJnIjoiMCwwLDAsMiwwLDAsMCwwLDAsMCwwLDUsMCwwLDEsMCwwLDAsMCwwLDAsMCw2LDAsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDYwMTAxMGQwZDAzMGIwbjBoMGowOTA3MDAwMjA0MDQwYzBjMG0wNDA0MGUwYzBmMGkwNTA1MGEwODBnMGswNTA1MDUwODBsIn19',
  steps: [
    // 1
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[16,5]] },
    // 2
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[17,4]] },
    // 3
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[15,3]] },
    // 4
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[19,4]] },
    // 5
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[20,2]] },
    // 6
    { hint: "Row 1 still needs a 4. By row and column alone it could go in cells A1 or E1. Using its region, cells E1 drop out. So it must go here.",
      set: [[0,4]] },
    // 7
    { hint: "Row 6 still needs a 4. By row and column alone it could go in cells D6 or E6. Using its region, cells D6 drop out. So it must go here.",
      set: [[34,4]] },
    // 8
    { hint: "Row 2 still needs a 4, and this is the only cell where it can go.",
      set: [[9,4]] },
    // 9
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[28,3]] },
    // 10
    { hint: "Row 1 has 2, 4. Column E has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[4,1]] },
    // 11
    { hint: "Row 2 has 4, 5. Column E has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[10,2]] },
    // 12
    { hint: "Row 1 still needs a 3. By row and column alone it could go in cells B1, C1 or F1. Using its region, cells B1 and C1 drop out. So it must go here.",
      set: [[5,3]] },
    // 13
    { hint: "Row 4 has 2, 4, 6. Column F has 3, 4, 5. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[23,1]] },
    // 14
    { hint: "Row 4 has 1, 2, 4, 6. Column D has 2, 3, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[21,5]] },
    // 15
    { hint: "Row 4 has 1, 2, 4, 5, 6. Column A has 4. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[18,3]] },
    // 16
    { hint: "Column B still needs a 1. By row and column alone it could go in cells B2, B5 or B6. Using its region, cells B5 and B6 drop out. So it must go here.",
      set: [[7,1]] },
    // 17
    { hint: "Row 2 has 1, 2, 4, 5. Column A has 3, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[6,6]] },
    // 18
    { hint: "Row 2 has 1, 2, 4, 5, 6. Column C has 1, 2, 4. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[8,3]] },
    // 19
    { hint: "Row 3 has 1, 3, 4, 5. Column A has 3, 4, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[12,2]] },
    // 20
    { hint: "Row 3 has 1, 2, 3, 4, 5. Column B has 1, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[13,6]] },
    // 21
    { hint: "Row 1 has 1, 2, 3, 4. Column B has 1, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[1,5]] },
    // 22
    { hint: "Row 1 has 1, 2, 3, 4, 5. Column C has 1, 2, 3, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[2,6]] },
    // 23
    { hint: "Row 5 has 3, 4. Column B has 1, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[25,2]] },
    // 24
    { hint: "Row 5 has 2, 3, 4. Column F has 1, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[29,6]] },
    // 25
    { hint: "Row 5 has 2, 3, 4, 6. Column D has 2, 3, 4, 5. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[27,1]] },
    // 26
    { hint: "Row 5 has 1, 2, 3, 4, 6. Column A has 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[24,5]] },
    // 27
    { hint: "Row 6 has 4. Column A has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[30,1]] },
    // 28
    { hint: "Row 6 has 1, 4. Column B has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[31,3]] },
    // 29
    { hint: "Row 6 has 1, 3, 4. Column C has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[32,5]] },
    // 30
    { hint: "Row 6 has 1, 3, 4, 5. Column D has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[33,6]] },
    // 31
    { hint: "Row 6 has 1, 3, 4, 5, 6. Column F has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
