// Renban, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo3LCJnIjoiMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCw1LDAsMCwyLDAsMCwwLDAsMCwwLDAsMCw2LDAsMCwwLDAsNSw3LDAsMCwwLDAsMCwwLDAsMSwwLDAsNiwwLDAsMCwwLDAsMCIsIngiOiIwaDBqMG0wZjA0MDkwOTBlMDIwMjAyMGIwYjBiMGQwcDBjMDIwbjA3MGkwZDBkMGMwNjA2MHEwMTAzMGQwMDA2MDgwODBrMDMwYTAwMG8wODA4MGcwMzByMDAwNTA1MDUwbCJ9fQ',
  steps: [
    // 1
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[24,5]] },
    // 2
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[28,4]] },
    // 3
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[22,4]] },
    // 4
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[35,5]] },
    // 5
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[40,4]] },
    // 6
    { hint: "Row 2 still needs a 6. By row and column alone it could go in cells B2, C2, D2 or F2. Using its region, cells B2, C2 and D2 drop out. So it must go here.",
      set: [[12,6]] },
    // 7
    { hint: "Row 5 still needs a 6. By row and column alone it could go in cells B5 or G5. Using its region, cells B5 drop out. So it must go here.",
      set: [[34,6]] },
    // 8
    { hint: "Row 3 still needs a 6. By row and column alone it could go in cells B3 or D3. Using its region, cells D3 drop out. So it must go here.",
      set: [[15,6]] },
    // 9
    { hint: "Row 5 still needs a 1. By row and column alone it could go in cells B5 or F5. Using its region, cells F5 drop out. So it must go here.",
      set: [[29,1]] },
    // 10
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[14,3]] },
    // 11
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[21,2]] },
    // 12
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[0,1]] },
    // 13
    { hint: "Row 2 has 5, 6. Column A has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[7,7]] },
    // 14
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[5,3]] },
    // 15
    { hint: "Row 5 has 1, 4, 5, 6, 7. Column F has 3, 4, 6. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[33,2]] },
    // 16
    { hint: "Row 5 has 1, 2, 4, 5, 6, 7. Column E has 1, 6. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[32,3]] },
    // 17
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[11,4]] },
    // 18
    { hint: "Column E still needs a 2, and this is the only cell where it can go.",
      set: [[46,2]] },
    // 19
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[17,4]] },
    // 20
    { hint: "Row 1 has 1, 2, 3. Column D has 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[3,6]] },
    // 21
    { hint: "Row 1 still needs a 4, and this is the only cell where it can go.",
      set: [[2,4]] },
    // 22
    { hint: "Row 6 still needs a 6, and this is the only cell where it can go.",
      set: [[37,6]] },
    // 23
    { hint: "Row 7 still needs a 4, and this is the only cell where it can go.",
      set: [[48,4]] },
    // 24
    { hint: "Only 7 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[44,7]] },
    // 25
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[45,3]] },
    // 26
    { hint: "Row 6 has 1, 4, 5, 6. Column D has 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[38,2]] },
    // 27
    { hint: "Row 2 has 4, 5, 6, 7. Column D has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[10,1]] },
    // 28
    { hint: "Row 2 has 1, 4, 5, 6, 7. Column C has 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[9,3]] },
    // 29
    { hint: "Row 2 has 1, 3, 4, 5, 6, 7. Column B has 1, 4, 6. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[8,2]] },
    // 30
    { hint: "Row 4 has 2, 4, 5, 6. Column C has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[23,1]] },
    // 31
    { hint: "Row 4 has 1, 2, 4, 5, 6. Column F has 2, 3, 4, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[26,7]] },
    // 32
    { hint: "Row 4 has 1, 2, 4, 5, 6, 7. Column G has 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[27,3]] },
    // 33
    { hint: "Row 6 has 1, 2, 4, 5, 6. Column G has 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[41,7]] },
    // 34
    { hint: "Row 3 has 2, 3, 4, 6. Column G has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[20,1]] },
    // 35
    { hint: "Row 3 has 1, 2, 3, 4, 6. Column F has 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[19,5]] },
    // 36
    { hint: "Row 3 has 1, 2, 3, 4, 5, 6. Column E has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[18,7]] },
    // 37
    { hint: "Row 1 has 1, 2, 3, 4, 6. Column E has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[4,5]] },
    // 38
    { hint: "Row 1 has 1, 2, 3, 4, 5, 6. Column B has 1, 2, 4, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[1,7]] },
    // 39
    { hint: "Row 6 has 1, 2, 4, 5, 6, 7. Column B has 1, 2, 4, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[36,3]] },
    // 40
    { hint: "Row 7 has 2, 3, 4, 6, 7. Column B has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[43,5]] },
    // 41
    { hint: "Row 7 has 2, 3, 4, 5, 6, 7. Column F has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
