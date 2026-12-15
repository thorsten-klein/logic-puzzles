// Renban, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo3LCJnIjoiNSwwLDEsMCwwLDAsMCwwLDMsMCwwLDAsMCw1LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDcsNCwwLDAsMCwwLDAsMiwwLDAsMCwwLDAsMywwLDAsMCwwLDAsMCwwLDAsMCIsIngiOiIwdzBoMDAwMDBzMGEwYzBlMDgwMDAwMGcwajBjMDIwMjAyMDQwNDBrMHEwOTA5MDIwNDBwMGswbjA3MDcwcjBtMDUwZjBiMGkwdDB1MDMwNTBkMGwwbzB2MDMwMzAxMDYwNiJ9fQ',
  steps: [
    // 1
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[3,3]] },
    // 2
    { hint: "Only 6 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[6,6]] },
    // 3
    { hint: "Row 1 has 1, 3, 5, 6. Column F has 2, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[5,4]] },
    // 4
    { hint: "Only 6 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[19,6]] },
    // 5
    { hint: "Row 2 has 3, 5. Column F has 2, 4, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[12,1]] },
    // 6
    { hint: "Row 6 has 3. Column F has 1, 2, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[40,5]] },
    // 7
    { hint: "Row 7 has nothing yet. Column F has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[47,3]] },
    // 8
    { hint: "Only 6 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[24,6]] },
    // 9
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[32,4]] },
    // 10
    { hint: "Only 6 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[44,6]] },
    // 11
    { hint: "Column E still needs a 6, and this is the only cell where it can go.",
      set: [[11,6]] },
    // 12
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[45,5]] },
    // 13
    { hint: "Only 5 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[18,5]] },
    // 14
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[48,2]] },
    // 15
    { hint: "Row 2 still needs a 7. By row and column alone it could go in cells A2, C2 or D2. Using its region, cells C2 and D2 drop out. So it must go here.",
      set: [[7,7]] },
    // 16
    { hint: "Only 6 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[28,6]] },
    // 17
    { hint: "Row 6 still needs a 6, and this is the only cell where it can go.",
      set: [[36,6]] },
    // 18
    { hint: "Row 4 still needs a 5. By row and column alone it could go in cells B4 or C4. Using its region, cells B4 drop out. So it must go here.",
      set: [[23,5]] },
    // 19
    { hint: "Row 4 still needs a 3, and this is the only cell where it can go.",
      set: [[21,3]] },
    // 20
    { hint: "Row 5 still needs a 5, and this is the only cell where it can go.",
      set: [[29,5]] },
    // 21
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[16,3]] },
    // 22
    { hint: "Row 5 has 2, 4, 5, 6. Column C has 1, 3, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[30,7]] },
    // 23
    { hint: "Row 5 has 2, 4, 5, 6, 7. Column D has 3, 5, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[31,1]] },
    // 24
    { hint: "Row 5 has 1, 2, 4, 5, 6, 7. Column G has 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[34,3]] },
    // 25
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[22,2]] },
    // 26
    { hint: "Row 1 has 1, 3, 4, 5, 6. Column B has 2, 3, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[1,7]] },
    // 27
    { hint: "Row 1 has 1, 3, 4, 5, 6, 7. Column E has 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[4,2]] },
    // 28
    { hint: "Row 4 has 2, 3, 4, 5, 6, 7. Column E has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[25,1]] },
    // 29
    { hint: "Row 7 has 2, 3, 5, 6. Column E has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[46,7]] },
    // 30
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[14,2]] },
    // 31
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[15,4]] },
    // 32
    { hint: "Row 3 has 2, 3, 4, 5, 6. Column D has 1, 3, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[17,7]] },
    // 33
    { hint: "Row 3 has 2, 3, 4, 5, 6, 7. Column G has 2, 3, 4, 5, 6. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[20,1]] },
    // 34
    { hint: "Row 6 has 3, 5, 6. Column G has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[41,7]] },
    // 35
    { hint: "Row 7 has 2, 3, 5, 6, 7. Column B has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[43,1]] },
    // 36
    { hint: "Row 7 has 1, 2, 3, 5, 6, 7. Column A has 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[42,4]] },
    // 37
    { hint: "Row 6 has 3, 5, 6, 7. Column A has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[35,1]] },
    // 38
    { hint: "Only 4 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[38,4]] },
    // 39
    { hint: "Row 2 has 1, 3, 5, 6, 7. Column D has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[10,2]] },
    // 40
    { hint: "Row 2 has 1, 2, 3, 5, 6, 7. Column C has 1, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[9,4]] },
    // 41
    { hint: "Row 6 has 1, 3, 4, 5, 6, 7. Column C has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[37,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
