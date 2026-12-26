// Futoshiki, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo3LCJoIjoiPC48Li4uLi4uLi4uLi4-Li4uLi4uLj4uLj48Lj4-PD4-Lj4-Li48Li48IiwidiI6Ii4uLnZ2LnZeXi4uLnYuLi5eLi4uLi4uXi4uLi4uLi4uLi4uLl4uLnYuLiIsImciOiIwNjAwMDA0MDAwMDAwMDAwMjAwMDAwMDQwNjAwMDA1MDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[17,1]] },
    // 2
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[29,7]] },
    // 3
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[31,6]] },
    // 4
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[37,3]] },
    // 5
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[2,1]] },
    // 6
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[36,4]] },
    // 7
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[38,2]] },
    // 8
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[35,1]] },
    // 9
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[39,7]] },
    // 10
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[40,6]] },
    // 11
    { hint: "Row 6 has 1, 2, 3, 4, 6, 7. Column G has 4. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[41,5]] },
    // 12
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[43,5]] },
    // 13
    { hint: "Row 3 has 1, 2. Column B has 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[15,3]] },
    // 14
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[44,6]] },
    // 15
    { hint: "Row 2 has nothing yet. Column C has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[9,7]] },
    // 16
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,5]] },
    // 17
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,4]] },
    // 18
    { hint: "Row 3 has 1, 2, 3, 4. Column E has 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[18,5]] },
    // 19
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[45,7]] },
    // 20
    { hint: "Column D still needs a 4, and this is the only cell where it can go.",
      set: [[10,4]] },
    // 21
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,5]] },
    // 22
    { hint: "Row 4 has 4, 6. Column D has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[24,3]] },
    // 23
    { hint: "Row 4 still needs a 5, and this is the only cell where it can go.",
      set: [[21,5]] },
    // 24
    { hint: "Row 1 still needs a 7. By row and column alone it could go in cells A1 or F1. Using the signs, cells A1 drop out. So it must go here.",
      set: [[5,7]] },
    // 25
    { hint: "Row 4 still needs a 7, and this is the only cell where it can go.",
      set: [[27,7]] },
    // 26
    { hint: "Row 3 has 1, 2, 3, 4, 5. Column G has 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[20,6]] },
    // 27
    { hint: "Row 3 has 1, 2, 3, 4, 5, 6. Column A has 1, 5. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[14,7]] },
    // 28
    { hint: "Row 2 still needs a 6, and this is the only cell where it can go.",
      set: [[7,6]] },
    // 29
    { hint: "Row 2 still needs a 3. By row and column alone it could go in cells E2 or G2. Using the signs, cells E2 drop out. So it must go here.",
      set: [[13,3]] },
    // 30
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[47,1]] },
    // 31
    { hint: "Row 4 has 3, 4, 5, 6, 7. Column F has 1, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[26,2]] },
    // 32
    { hint: "Row 4 has 2, 3, 4, 5, 6, 7. Column B has 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[22,1]] },
    // 33
    { hint: "Row 2 has 3, 4, 5, 6, 7. Column B has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[8,2]] },
    // 34
    { hint: "Row 2 has 2, 3, 4, 5, 6, 7. Column E has 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[11,1]] },
    // 35
    { hint: "Row 5 has 5, 6, 7. Column F has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[33,3]] },
    // 36
    { hint: "Row 7 has 1, 5, 6, 7. Column G has 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[48,2]] },
    // 37
    { hint: "Row 5 has 3, 5, 6, 7. Column G has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[34,1]] },
    // 38
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[32,4]] },
    // 39
    { hint: "Row 5 has 1, 3, 4, 5, 6, 7. Column A has 1, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[28,2]] },
    // 40
    { hint: "Row 1 has 1, 4, 5, 6, 7. Column A has 1, 2, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[0,3]] },
    // 41
    { hint: "Row 1 has 1, 3, 4, 5, 6, 7. Column E has 1, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[4,2]] },
    // 42
    { hint: "Row 7 has 1, 2, 5, 6, 7. Column A has 1, 2, 3, 5, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[42,4]] },
    // 43
    { hint: "Row 7 has 1, 2, 4, 5, 6, 7. Column E has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[46,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
