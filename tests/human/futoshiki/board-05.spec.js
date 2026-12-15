// Futoshiki, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo4LCJoIjoiPC4uLj4uLj4-Li48Li4uLi4uPi4-Li4uLi4uLjwuLi4uLjwuLi4-Li4uLi4uLj4uLi48Lj48Lj4iLCJ2IjoiLi4udi4uLi4uLi52di52Xi5eLi4uXl4uLnYudi4uLnYuXl52Li4uXi52Li4uLi4udi52Ll4udl4iLCJnIjoiMDAwMDQwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[0,3]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 6.",
      set: [[1,6]] },
    // 3
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[2,5]] },
    // 4
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 7.",
      set: [[3,7]] },
    // 5
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[5,1]] },
    // 6
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[6,2]] },
    // 7
    { hint: "Row 1 has 1, 2, 3, 4, 5, 6, 7. Column H has nothing yet. Together that is 1, 2, 3, 4, 5, 6, 7, so only 8 is left.",
      set: [[7,8]] },
    // 8
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[8,4]] },
    // 9
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[9,3]] },
    // 10
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[10,1]] },
    // 11
    { hint: "Column H still needs a 1. By row and column alone it could go in cells H3, H4, H5, H6, H7 or H8. Using the signs, cells H3, H4, H5, H6 and H8 drop out. So it must go here.",
      set: [[55,1]] },
    // 12
    { hint: "Column D still needs a 1. By row and column alone it could go in cells D3, D4, D5, D6 or D8. Using the signs, cells D4, D5, D6 and D8 drop out. So it must go here.",
      set: [[19,1]] },
    // 13
    { hint: "Column B still needs a 1. By row and column alone it could go in cells B4, B5, B6 or B8. Using the signs, cells B4, B5 and B6 drop out. So it must go here.",
      set: [[57,1]] },
    // 14
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[11,5]] },
    // 15
    { hint: "Row 2 still needs a 2. By row and column alone it could go in cells E2, F2 or H2. Using the signs, cells E2 and F2 drop out. So it must go here.",
      set: [[15,2]] },
    // 16
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 7.",
      set: [[12,7]] },
    // 17
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[13,8]] },
    // 18
    { hint: "Row 2 has 1, 2, 3, 4, 5, 7, 8. Column G has 2. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[14,6]] },
    // 19
    { hint: "Row 5 still needs a 8. By row and column alone it could go in cells A5, B5, C5, D5, E5 or G5. Using the signs, cells A5, B5, C5, D5 and G5 drop out. So it must go here.",
      set: [[36,8]] },
    // 20
    { hint: "Row 8 still needs a 8. By row and column alone it could go in cells A8, C8, D8 or G8. Using the signs, cells A8, C8 and G8 drop out. So it must go here.",
      set: [[59,8]] },
    // 21
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 8.",
      set: [[16,8]] },
    // 22
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 7.",
      set: [[17,7]] },
    // 23
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[25,8]] },
    // 24
    { hint: "Column B still needs a 5. By row and column alone it could go in cells B5, B6 or B7. Using the signs, cells B5 and B7 drop out. So it must go here.",
      set: [[41,5]] },
    // 25
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 6.",
      set: [[18,6]] },
    // 26
    { hint: "Row 3 still needs a 2. By row and column alone it could go in cells E3 or F3. Using the signs, cells E3 drop out. So it must go here.",
      set: [[21,2]] },
    // 27
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[52,5]] },
    // 28
    { hint: "Row 3 has 1, 2, 6, 7, 8. Column E has 4, 5, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[20,3]] },
    // 29
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[22,5]] },
    // 30
    { hint: "Row 3 has 1, 2, 3, 5, 6, 7, 8. Column H has 1, 2, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[23,4]] },
    // 31
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[30,7]] },
    // 32
    { hint: "Only 8 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[54,8]] },
    // 33
    { hint: "Row 6 still needs a 8, and this is the only cell where it can go.",
      set: [[42,8]] },
    // 34
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[60,6]] },
    // 35
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[61,7]] },
    // 36
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[62,4]] },
    // 37
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[63,3]] },
    // 38
    { hint: "Row 8 has 1, 3, 4, 6, 7, 8. Column C has 1, 5, 6, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[58,2]] },
    // 39
    { hint: "Row 8 has 1, 2, 3, 4, 6, 7, 8. Column A has 3, 4, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[56,5]] },
    // 40
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[31,6]] },
    // 41
    { hint: "Row 6 has 5, 8. Column H has 1, 2, 3, 4, 6, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[47,7]] },
    // 42
    { hint: "Row 5 has 8. Column H has 1, 2, 3, 4, 6, 7, 8. Together that is 1, 2, 3, 4, 6, 7, 8, so only 5 is left.",
      set: [[39,5]] },
    // 43
    { hint: "Row 4 still needs a 5, and this is the only cell where it can go.",
      set: [[29,5]] },
    // 44
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[35,3]] },
    // 45
    { hint: "Row 5 has 3, 5, 8. Column G has 2, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[38,1]] },
    // 46
    { hint: "Row 6 has 5, 7, 8. Column G has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[46,3]] },
    // 47
    { hint: "Row 4 still needs a 3, and this is the only cell where it can go.",
      set: [[26,3]] },
    // 48
    { hint: "Row 4 still needs a 4, and this is the only cell where it can go.",
      set: [[27,4]] },
    // 49
    { hint: "Row 6 still needs a 4, and this is the only cell where it can go.",
      set: [[45,4]] },
    // 50
    { hint: "Row 5 has 1, 3, 5, 8. Column F has 1, 2, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[37,6]] },
    // 51
    { hint: "Row 7 has 1, 5, 8. Column F has 1, 2, 4, 5, 6, 7, 8. Together that is 1, 2, 4, 5, 6, 7, 8, so only 3 is left.",
      set: [[53,3]] },
    // 52
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[32,2]] },
    // 53
    { hint: "Row 4 has 3, 4, 5, 6, 7, 8. Column A has 2, 3, 4, 5, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[24,1]] },
    // 54
    { hint: "Row 4 has 1, 3, 4, 5, 6, 7, 8. Column E has 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[28,2]] },
    // 55
    { hint: "Row 5 has 1, 2, 3, 5, 6, 8. Column B has 1, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[33,4]] },
    // 56
    { hint: "Row 5 has 1, 2, 3, 4, 5, 6, 8. Column C has 1, 2, 3, 5, 6, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[34,7]] },
    // 57
    { hint: "Row 6 has 3, 4, 5, 7, 8. Column A has 1, 2, 3, 4, 5, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[40,6]] },
    // 58
    { hint: "Row 6 has 3, 4, 5, 6, 7, 8. Column D has 1, 3, 4, 5, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[43,2]] },
    // 59
    { hint: "Row 6 has 2, 3, 4, 5, 6, 7, 8. Column E has 2, 3, 4, 5, 6, 7, 8. Together that is 2, 3, 4, 5, 6, 7, 8, so only 1 is left.",
      set: [[44,1]] },
    // 60
    { hint: "Row 7 has 1, 3, 5, 8. Column A has 1, 2, 3, 4, 5, 6, 8. Together that is 1, 2, 3, 4, 5, 6, 8, so only 7 is left.",
      set: [[48,7]] },
    // 61
    { hint: "Row 7 has 1, 3, 5, 7, 8. Column B has 1, 3, 4, 5, 6, 7, 8. Together that is 1, 3, 4, 5, 6, 7, 8, so only 2 is left.",
      set: [[49,2]] },
    // 62
    { hint: "Row 7 has 1, 2, 3, 5, 7, 8. Column C has 1, 2, 3, 5, 6, 7, 8. Together that is 1, 2, 3, 5, 6, 7, 8, so only 4 is left.",
      set: [[50,4]] },
    // 63
    { hint: "Row 7 has 1, 2, 3, 4, 5, 7, 8. Column D has 1, 2, 3, 4, 5, 7, 8. Together that is 1, 2, 3, 4, 5, 7, 8, so only 6 is left.",
      set: [[51,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
