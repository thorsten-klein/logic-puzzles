// Renban, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo2LCJnIjoiMiwwLDAsMCwwLDUsMCw0LDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDMsMCwwLDAiLCJ4IjoiMDAwOTBjMGMwZzBqMDAwZjA2MDYwZzBnMDAwODAxMDYwYTBhMGgwMjAxMGQwYTBiMDcwNDA1MDMwMzBsMDcwNzBrMDMwaTBlIn19',
  steps: [
    // 1
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[2,4]] },
    // 2
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[3,3]] },
    // 3
    { hint: "Only 1 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[4,1]] },
    // 4
    { hint: "Row 1 has 1, 2, 3, 4, 5. Column B has 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[1,6]] },
    // 5
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[15,4]] },
    // 6
    { hint: "Only 1 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[20,1]] },
    // 7
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2, D2 or F2. Using its region, cells D2 and F2 drop out. So it must go here.",
      set: [[6,1]] },
    // 8
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[12,3]] },
    // 9
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[16,5]] },
    // 10
    { hint: "Row 3 has 2, 3, 4, 5. Column B has 4, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[13,1]] },
    // 11
    { hint: "Row 3 has 1, 2, 3, 4, 5. Column F has 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[17,6]] },
    // 12
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[22,4]] },
    // 13
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[28,3]] },
    // 14
    { hint: "Row 2 still needs a 3, and this is the only cell where it can go.",
      set: [[11,3]] },
    // 15
    { hint: "Row 4 has 1, 4. Column F has 3, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[23,2]] },
    // 16
    { hint: "Row 4 still needs a 3, and this is the only cell where it can go.",
      set: [[19,3]] },
    // 17
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[10,2]] },
    // 18
    { hint: "Row 6 has 3. Column E has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[34,6]] },
    // 19
    { hint: "Only 6 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[24,6]] },
    // 20
    { hint: "Row 4 has 1, 2, 3, 4. Column A has 1, 2, 3, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[18,5]] },
    // 21
    { hint: "Row 4 has 1, 2, 3, 4, 5. Column D has 3, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[21,6]] },
    // 22
    { hint: "Row 2 has 1, 2, 3, 4. Column D has 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[9,5]] },
    // 23
    { hint: "Row 2 has 1, 2, 3, 4, 5. Column C has 1, 2, 3, 4. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[8,6]] },
    // 24
    { hint: "Row 5 has 3, 6. Column C has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[26,5]] },
    // 25
    { hint: "Row 5 has 3, 5, 6. Column B has 1, 3, 4, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[25,2]] },
    // 26
    { hint: "Row 5 has 2, 3, 5, 6. Column D has 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[27,1]] },
    // 27
    { hint: "Row 5 has 1, 2, 3, 5, 6. Column F has 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[29,4]] },
    // 28
    { hint: "Row 6 has 3, 6. Column A has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[30,4]] },
    // 29
    { hint: "Row 6 has 3, 4, 6. Column B has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[31,5]] },
    // 30
    { hint: "Row 6 has 3, 4, 5, 6. Column D has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[33,2]] },
    // 31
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
