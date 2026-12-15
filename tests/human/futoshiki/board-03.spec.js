// Futoshiki, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo2LCJoIjoiPC48Lj4uLi48Li4uLi4uPi48Lj48Li4uLi4uLi4-IiwidiI6Ii5edi4udl4uLi4uLl4uLi4udi4udnYuLi5eLi4uLiIsImciOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Row 1 still needs a 1. By row and column alone it could go in cells A1, B1, C1, D1, E1 or F1. Using the signs, cells B1, C1, D1, E1 and F1 drop out. So it must go here.",
      set: [[0,1]] },
    // 2
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 2.",
      set: [[1,2]] },
    // 3
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[2,3]] },
    // 4
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 4.",
      set: [[3,4]] },
    // 5
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[4,6]] },
    // 6
    { hint: "Row 1 has 1, 2, 3, 4, 6. Column F has nothing yet. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[5,5]] },
    // 7
    { hint: "Row 2 still needs a 6. By row and column alone it could go in cells A2, B2, C2, D2 or F2. Using the signs, cells A2, C2, D2 and F2 drop out. So it must go here.",
      set: [[7,6]] },
    // 8
    { hint: "Row 5 still needs a 6. By row and column alone it could go in cells A5, C5, D5 or F5. Using the signs, cells A5, C5 and D5 drop out. So it must go here.",
      set: [[29,6]] },
    // 9
    { hint: "No one-step deduction is left from what is on the board; this needs a longer chain of steps. This cell is 3.",
      set: [[6,3]] },
    // 10
    { hint: "Row 2 still needs a 5. By row and column alone it could go in cells C2, D2 or E2. Using the signs, cells C2 and D2 drop out. So it must go here.",
      set: [[10,5]] },
    // 11
    { hint: "Row 2 still needs a 4. By row and column alone it could go in cells C2 or F2. Using the signs, cells C2 drop out. So it must go here.",
      set: [[11,4]] },
    // 12
    { hint: "Row 5 still needs a 5. By row and column alone it could go in cells A5, B5, C5 or D5. Using the signs, cells A5, B5 and C5 drop out. So it must go here.",
      set: [[27,5]] },
    // 13
    { hint: "Only 6 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[21,6]] },
    // 14
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,4]] },
    // 15
    { hint: "Row 5 has 5, 6. Column A has 1, 3, 4. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[24,2]] },
    // 16
    { hint: "Row 4 has 6. Column A has 1, 2, 3, 4. Together that is 1, 2, 3, 4, 6, so only 5 is left.",
      set: [[18,5]] },
    // 17
    { hint: "Row 6 has nothing yet. Column A has 1, 2, 3, 4, 5. Together that is 1, 2, 3, 4, 5, so only 6 is left.",
      set: [[30,6]] },
    // 18
    { hint: "Row 3 still needs a 6, and this is the only cell where it can go.",
      set: [[14,6]] },
    // 19
    { hint: "Row 3 still needs a 5, and this is the only cell where it can go.",
      set: [[13,5]] },
    // 20
    { hint: "Row 6 still needs a 5, and this is the only cell where it can go.",
      set: [[32,5]] },
    // 21
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[25,3]] },
    // 22
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[26,1]] },
    // 23
    { hint: "Row 2 has 3, 4, 5, 6. Column C has 1, 3, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[8,2]] },
    // 24
    { hint: "Row 2 has 2, 3, 4, 5, 6. Column D has 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[9,1]] },
    // 25
    { hint: "Row 4 has 5, 6. Column C has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[20,4]] },
    // 26
    { hint: "Row 4 has 4, 5, 6. Column B has 2, 3, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[19,1]] },
    // 27
    { hint: "Row 5 has 1, 2, 3, 5, 6. Column E has 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[28,4]] },
    // 28
    { hint: "Row 6 has 5, 6. Column B has 1, 2, 3, 5, 6. Together that is 1, 2, 3, 5, 6, so only 4 is left.",
      set: [[31,4]] },
    // 29
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[17,3]] },
    // 30
    { hint: "Row 3 has 3, 4, 5, 6. Column D has 1, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[15,2]] },
    // 31
    { hint: "Row 3 has 2, 3, 4, 5, 6. Column E has 4, 5, 6. Together that is 2, 3, 4, 5, 6, so only 1 is left.",
      set: [[16,1]] },
    // 32
    { hint: "Row 4 has 1, 4, 5, 6. Column F has 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[23,2]] },
    // 33
    { hint: "Row 4 has 1, 2, 4, 5, 6. Column E has 1, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[22,3]] },
    // 34
    { hint: "Row 6 has 4, 5, 6. Column D has 1, 2, 4, 5, 6. Together that is 1, 2, 4, 5, 6, so only 3 is left.",
      set: [[33,3]] },
    // 35
    { hint: "Row 6 has 3, 4, 5, 6. Column E has 1, 3, 4, 5, 6. Together that is 1, 3, 4, 5, 6, so only 2 is left.",
      set: [[34,2]] },
    // 36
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
