// Futoshiki, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo3LCJoIjoiPi4uLj4uPC4uLi48Li4-Pi4uLi48Li4uLi4uPC4-LjwuPC4uPi4uLi4uIiwidiI6Il4uLi5edi4uLi4uLnYuLl4uLnYuLi4uLl4udl4uLi4uLi4udnZ2Li52diIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Row 6 still needs a 1. By row and column alone it could go in cells A6, B6, C6, D6, E6, F6 or G6. Using the signs, cells A6, B6, C6, E6, F6 and G6 drop out. So it must go here.",
      set: [[38,1]] },
    // 2
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2, B2, C2, E2, F2 or G2. Using the signs, cells A2, B2, E2, F2 and G2 drop out. So it must go here.",
      set: [[9,1]] },
    // 3
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 5.",
      set: [[0,5]] },
    // 4
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[7,6]] },
    // 5
    { hint: "Only 7 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[8,7]] },
    // 6
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 1.",
      set: [[1,1]] },
    // 7
    { hint: "Row 5 still needs a 1. By row and column alone it could go in cells A5, E5, F5 or G5. Using the signs, cells E5, F5 and G5 drop out. So it must go here.",
      set: [[28,1]] },
    // 8
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 6.",
      set: [[2,6]] },
    // 9
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[3,2]] },
    // 10
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,4]] },
    // 11
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[5,3]] },
    // 12
    { hint: "Row 1 has 1, 2, 3, 4, 5, 6. Column G has nothing yet. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[6,7]] },
    // 13
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[11,5]] },
    // 14
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,2]] },
    // 15
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[19,1]] },
    // 16
    { hint: "Column D still needs a 7. By row and column alone it could go in cells D3, D4, D5 or D7. Using the signs, cells D3, D4 and D5 drop out. So it must go here.",
      set: [[45,7]] },
    // 17
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[10,3]] },
    // 18
    { hint: "Row 2 has 1, 2, 3, 5, 6, 7. Column G has 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[13,4]] },
    // 19
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[14,2]] },
    // 20
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[18,3]] },
    // 21
    { hint: "Row 3 still needs a 7, and this is the only cell where it can go.",
      set: [[16,7]] },
    // 22
    { hint: "Row 5 still needs a 7. By row and column alone it could go in cells E5 or F5. Using the signs, cells F5 drop out. So it must go here.",
      set: [[32,7]] },
    // 23
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[15,4]] },
    // 24
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[36,3]] },
    // 25
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[43,2]] },
    // 26
    { hint: "Column D still needs a 4. By row and column alone it could go in cells D4 or D5. Using the signs, cells D5 drop out. So it must go here.",
      set: [[24,4]] },
    // 27
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 6.",
      set: [[17,6]] },
    // 28
    { hint: "Row 3 has 1, 2, 3, 4, 6, 7. Column G has 4, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[20,5]] },
    // 29
    { hint: "Row 5 has 1, 7. Column D has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[31,5]] },
    // 30
    { hint: "Row 5 has 1, 5, 7. Column B has 1, 2, 3, 4, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[29,6]] },
    // 31
    { hint: "Row 4 has 4. Column B has 1, 2, 3, 4, 6, 7. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[22,5]] },
    // 32
    { hint: "Row 5 has 1, 5, 6, 7. Column F has 1, 2, 3. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[33,4]] },
    // 33
    { hint: "Row 4 still needs a 6. By row and column alone it could go in cells E4, F4 or G4. Using the signs, cells E4 and G4 drop out. So it must go here.",
      set: [[26,6]] },
    // 34
    { hint: "Row 7 has 2, 7. Column F has 1, 2, 3, 4, 6. Together that is 1, 2, 3, 4, 6, 7, so only 5 is left.",
      set: [[47,5]] },
    // 35
    { hint: "Row 6 has 1, 3. Column F has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[40,7]] },
    // 36
    { hint: "Row 6 has 1, 3, 7. Column A has 1, 2, 5, 6. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[35,4]] },
    // 37
    { hint: "Row 7 has 2, 5, 7. Column A has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[42,3]] },
    // 38
    { hint: "Row 4 has 4, 5, 6. Column A has 1, 2, 3, 4, 5, 6. Together that is 1, 2, 3, 4, 5, 6, so only 7 is left.",
      set: [[21,7]] },
    // 39
    { hint: "Row 7 has 2, 3, 5, 7. Column C has 1, 6, 7. Together that is 1, 2, 3, 5, 6, 7, so only 4 is left.",
      set: [[44,4]] },
    // 40
    { hint: "Row 6 still needs a 5, and this is the only cell where it can go.",
      set: [[37,5]] },
    // 41
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[48,1]] },
    // 42
    { hint: "Row 7 has 1, 2, 3, 4, 5, 7. Column E has 3, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[46,6]] },
    // 43
    { hint: "Row 6 has 1, 3, 4, 5, 7. Column E has 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[39,2]] },
    // 44
    { hint: "Row 4 has 4, 5, 6, 7. Column E has 2, 3, 4, 5, 6, 7. Together that is 2, 3, 4, 5, 6, 7, so only 1 is left.",
      set: [[25,1]] },
    // 45
    { hint: "Row 6 has 1, 2, 3, 4, 5, 7. Column G has 1, 4, 5, 7. Together that is 1, 2, 3, 4, 5, 7, so only 6 is left.",
      set: [[41,6]] },
    // 46
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[27,2]] },
    // 47
    { hint: "Row 4 has 1, 2, 4, 5, 6, 7. Column C has 1, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[23,3]] },
    // 48
    { hint: "Row 5 has 1, 4, 5, 6, 7. Column C has 1, 3, 4, 5, 6, 7. Together that is 1, 3, 4, 5, 6, 7, so only 2 is left.",
      set: [[30,2]] },
    // 49
    { hint: "Row 5 has 1, 2, 4, 5, 6, 7. Column G has 1, 2, 4, 5, 6, 7. Together that is 1, 2, 4, 5, 6, 7, so only 3 is left.",
      set: [[34,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
