// Futoshiki, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo4LCJoIjoiLi4uPi4-Li4-Pjw8Li4uLi4uLi4-Li4uPi4uLjwuLj4uLi4uLi4-Li4uLi4uLi48Li4-Li4uLi4iLCJ2IjoidnYuLnYuLnYuXi4uLi5eLi4udnYudl5edi5eLnYuLi4uLl4uLi52Li5eXi4uLi4uXnYuLi4uLl4iLCJnIjoiODcyMDAwMDAwMDAwMDA2MDAwMDAwMDA0MDAzMDYwMDAwMDAwMDAwMDYwNzAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,8]] },
    // 2
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[22,7]] },
    // 3
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[27,7]] },
    // 4
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[30,8]] },
    // 5
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[31,5]] },
    // 6
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[50,8]] },
    // 7
    { hint: "Row 1 still needs a 1. By row and column alone it could go in cells D1, E1, F1, G1 or H1. Using the signs, cells D1, E1, F1 and H1 drop out. So it must go here.",
      set: [[6,1]] },
    // 8
    { hint: "Row 2 still needs a 8. By row and column alone it could go in cells B2, E2, F2 or H2. Using the signs, cells B2, E2 and H2 drop out. So it must go here.",
      set: [[13,8]] },
    // 9
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,4]] },
    // 10
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[9,5]] },
    // 11
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[17,6]] },
    // 12
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[18,5]] },
    // 13
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[34,6]] },
    // 14
    { hint: "Row 8 has nothing yet. Column C has 2, 3, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[58,1]] },
    // 15
    { hint: "Row 2 still needs a 7. By row and column alone it could go in cells A2, E2 or H2. Using the signs, cells E2 and H2 drop out. So it must go here.",
      set: [[8,7]] },
    // 16
    { hint: "Row 6 still needs a 8. By row and column alone it could go in cells B6, E6 or H6. Using the signs, cells B6 and E6 drop out. So it must go here.",
      set: [[47,8]] },
    // 17
    { hint: "Row 5 still needs a 8. By row and column alone it could go in cells B5 or E5. Using the signs, cells E5 drop out. So it must go here.",
      set: [[33,8]] },
    // 18
    { hint: "Row 8 still needs a 8, and this is the only cell where it can go.",
      set: [[60,8]] },
    // 19
    { hint: "Row 7 still needs a 7. By row and column alone it could go in cells E7, F7 or H7. Using the signs, cells F7 and H7 drop out. So it must go here.",
      set: [[52,7]] },
    // 20
    { hint: "Column A still needs a 5. By row and column alone it could go in cells A5, A7 or A8. Using the signs, cells A5 and A7 drop out. So it must go here.",
      set: [[56,5]] },
    // 21
    { hint: "Column E still needs a 5. By row and column alone it could go in cells E1, E5 or E6. Using the signs, cells E5 and E6 drop out. So it must go here.",
      set: [[4,5]] },
    // 22
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,6]] },
    // 23
    { hint: "Row 1 has 1, 2, 5, 6, 7, 8. Column H has 4, 5, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[7,3]] },
    // 24
    { hint: "Row 1 has 1, 2, 3, 5, 6, 7, 8. Column F has 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[5,4]] },
    // 25
    { hint: "Row 2 still needs a 3. By row and column alone it could go in cells D2 or E2. Using the signs, cells D2 drop out. So it must go here.",
      set: [[12,3]] },
    // 26
    { hint: "Row 7 still needs a 6. By row and column alone it could go in cells F7 or H7. Using the signs, cells F7 drop out. So it must go here.",
      set: [[55,6]] },
    // 27
    { hint: "Row 8 still needs a 6, and this is the only cell where it can go.",
      set: [[61,6]] },
    // 28
    { hint: "Row 8 still needs a 7, and this is the only cell where it can go.",
      set: [[63,7]] },
    // 29
    { hint: "Row 5 still needs a 7, and this is the only cell where it can go.",
      set: [[37,7]] },
    // 30
    { hint: "Column F still needs a 5. By row and column alone it could go in cells F6 or F7. Using the signs, cells F7 drop out. So it must go here.",
      set: [[45,5]] },
    // 31
    { hint: "Column E still needs a 4. By row and column alone it could go in cells E5 or E6. Using the signs, cells E6 drop out. So it must go here.",
      set: [[36,4]] },
    // 32
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[35,5]] },
    // 33
    { hint: "Row 7 still needs a 5, and this is the only cell where it can go.",
      set: [[54,5]] },
    // 34
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[38,3]] },
    // 35
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[46,2]] },
    // 36
    { hint: "Row 6 has 2, 5, 6, 7, 8. Column E has 3, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[44,1]] },
    // 37
    { hint: "Row 3 has 4, 5, 6, 7, 8. Column E has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[20,2]] },
    // 38
    { hint: "Row 8 has 1, 5, 6, 7, 8. Column G has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[62,4]] },
    // 39
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[21,3]] },
    // 40
    { hint: "Row 3 has 2, 3, 4, 5, 6, 7, 8. Column A has 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[16,1]] },
    // 41
    { hint: "Row 5 has 3, 4, 5, 6, 7, 8. Column A has 1, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[32,2]] },
    // 42
    { hint: "Row 4 has 3, 5, 6, 7, 8. Column A has 1, 2, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[24,4]] },
    // 43
    { hint: "Row 5 has 2, 3, 4, 5, 6, 7, 8. Column H has 3, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[39,1]] },
    // 44
    { hint: "Row 2 has 3, 4, 5, 6, 7, 8. Column H has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[15,2]] },
    // 45
    { hint: "Row 2 has 2, 3, 4, 5, 6, 7, 8. Column D has 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[11,1]] },
    // 46
    { hint: "Row 7 has 5, 6, 7, 8. Column A has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[48,3]] },
    // 47
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[41,3]] },
    // 48
    { hint: "Row 6 has 1, 2, 3, 5, 6, 7, 8. Column D has 1, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[43,4]] },
    // 49
    { hint: "Row 7 has 3, 5, 6, 7, 8. Column D has 1, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[51,2]] },
    // 50
    { hint: "Row 7 has 2, 3, 5, 6, 7, 8. Column F has 3, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[53,1]] },
    // 51
    { hint: "Row 4 has 3, 4, 5, 6, 7, 8. Column F has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[29,2]] },
    // 52
    { hint: "Row 4 has 2, 3, 4, 5, 6, 7, 8. Column B has 3, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[25,1]] },
    // 53
    { hint: "Row 7 has 1, 2, 3, 5, 6, 7, 8. Column B has 1, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[49,4]] },
    // 54
    { hint: "Row 8 has 1, 4, 5, 6, 7, 8. Column B has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[57,2]] },
    // 55
    { hint: "Row 8 has 1, 2, 4, 5, 6, 7, 8. Column D has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[59,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
