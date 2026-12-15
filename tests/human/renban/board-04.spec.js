// Renban, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo2LCJnIjoiMSw0LDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCw2LDAsNCwwLDAsMCwwLDAiLCJ4IjoiMDEwZzBtMG8wazBoMGkwNTBtMDMwYzBoMGkwbDBkMDMwbjBqMDQwMDBmMDkwOTA3MDQwMDAwMDAwMjA2MDQwZTBhMDgwMjBiIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[22,1]] },
    // 2
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[34,5]] },
    // 3
    { hint: "Row 5 still needs a 1. By row and column alone it could go in cells B5, C5, D5 or F5. Using its region, cells B5, C5 and D5 drop out. So it must go here.",
      set: [[29,1]] },
    // 4
    { hint: "Row 3 still needs a 1. By row and column alone it could go in cells C3 or D3. Using its region, cells D3 drop out. So it must go here.",
      set: [[14,1]] },
    // 5
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells B2 or D2. Using its region, cells D2 drop out. So it must go here.",
      set: [[7,1]] },
    // 6
    { hint: "Row 6 still needs a 1, and this is the only cell where it can go.",
      set: [[33,1]] },
    // 7
    { hint: "Row 2 still needs a 2. By row and column alone it could go in cells A2, C2, E2 or F2. Using its region, cells A2, C2 and F2 drop out. So it must go here.",
      set: [[10,2]] },
    // 8
    { hint: "Row 3 has 1, 3. Column E has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[16,4]] },
    // 9
    { hint: "Column D still needs a 3. By row and column alone it could go in cells D2 or D5. Using its region, cells D2 drop out. So it must go here.",
      set: [[27,3]] },
    // 10
    { hint: "Row 5 still needs a 4, and this is the only cell where it can go.",
      set: [[26,4]] },
    // 11
    { hint: "Row 4 still needs a 4, and this is the only cell where it can go.",
      set: [[23,4]] },
    // 12
    { hint: "Row 2 still needs a 4, and this is the only cell where it can go.",
      set: [[9,4]] },
    // 13
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[15,5]] },
    // 14
    { hint: "Row 1 has 1, 3, 4. Column D has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[3,6]] },
    // 15
    { hint: "Row 2 still needs a 5. By row and column alone it could go in cells A2, C2 or F2. Using its region, cells C2 and F2 drop out. So it must go here.",
      set: [[6,5]] },
    // 16
    { hint: "Row 5 has 1, 3, 4, 6. Column A has 1, 4, 5. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[24,2]] },
    // 17
    { hint: "Row 3 has 1, 3, 4, 5. Column A has 1, 2, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[12,6]] },
    // 18
    { hint: "Row 3 has 1, 3, 4, 5, 6. Column F has 1, 4. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[17,2]] },
    // 19
    { hint: "Row 1 has 1, 3, 4, 6. Column F has 1, 2, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[5,5]] },
    // 20
    { hint: "Row 1 has 1, 3, 4, 5, 6. Column C has 1, 4. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[2,2]] },
    // 21
    { hint: "Row 4 has 1, 2, 4. Column A has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[18,3]] },
    // 22
    { hint: "Row 5 has 1, 2, 3, 4, 6. Column B has 1, 3, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[25,5]] },
    // 23
    { hint: "Row 4 has 1, 2, 3, 4. Column B has 1, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[19,6]] },
    // 24
    { hint: "Row 4 has 1, 2, 3, 4, 6. Column C has 1, 2, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[20,5]] },
    // 25
    { hint: "Row 6 has 1, 4, 5. Column B has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[31,2]] },
    // 26
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[8,3]] },
    // 27
    { hint: "Row 2 has 1, 2, 3, 4, 5. Column F has 1, 2, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[11,6]] },
    // 28
    { hint: "Row 6 has 1, 2, 4, 5. Column C has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[32,6]] },
    // 29
    { hint: "Row 6 has 1, 2, 4, 5, 6. Column F has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[35,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
