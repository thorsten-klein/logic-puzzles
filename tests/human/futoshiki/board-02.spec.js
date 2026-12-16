// Futoshiki, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo1LCJoIjoiLi48Li4-LjwuLi4uLj4uLi4uLjwiLCJ2IjoiXi4udi4uXnYuLi52Ll52Li4uLi4iLCJnIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2, B2, C2, D2 or E2. Using the signs, cells A2, B2, C2 and E2 drop out. So it must go here.",
      set: [[8,1]] },
    // 2
    { hint: "Column C still needs a 5. By row and column alone it could go in cells C1, C2, C3, C4 or C5. Using the signs, cells C1, C2, C3 and C4 drop out. So it must go here.",
      set: [[22,5]] },
    // 3
    { hint: "Column C can not follow the rules with 1, 2 or 3 at C1. So C1 is 4.",
      set: [[2,4]] },
    // 4
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[3,5]] },
    // 5
    { hint: "Row 4 still needs a 5. By row and column alone it could go in cells A4, B4 or E4. Using the signs, cells B4 and E4 drop out. So it must go here.",
      set: [[15,5]] },
    // 6
    { hint: "Row 2 still needs a 5. By row and column alone it could go in cells B2 or E2. Using the signs, cells B2 drop out. So it must go here.",
      set: [[9,5]] },
    // 7
    { hint: "Row 3 still needs a 5, and this is the only cell where it can go.",
      set: [[11,5]] },
    // 8
    { hint: "Column D still needs a 4. By row and column alone it could go in cells D3, D4 or D5. Using the signs, cells D3 and D5 drop out. So it must go here.",
      set: [[18,4]] },
    // 9
    { hint: "Column C still needs a 3. By row and column alone it could go in cells C2, C3 or C4. Using the signs, cells C3 and C4 drop out. So it must go here.",
      set: [[7,3]] },
    // 10
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[6,4]] },
    // 11
    { hint: "Row 2 has 1, 3, 4, 5. Column A has 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[5,2]] },
    // 12
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[0,1]] },
    // 13
    { hint: "Row 3 still needs a 1. By row and column alone it could go in cells C3 or E3. Using the signs, cells E3 drop out. So it must go here.",
      set: [[12,1]] },
    // 14
    { hint: "Row 4 has 4, 5. Column C has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[17,2]] },
    // 15
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[16,3]] },
    // 16
    { hint: "Row 1 has 1, 4, 5. Column B has 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[1,2]] },
    // 17
    { hint: "Row 1 has 1, 2, 4, 5. Column E has 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[4,3]] },
    // 18
    { hint: "Row 4 has 2, 3, 4, 5. Column E has 3, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[19,1]] },
    // 19
    { hint: "Row 5 has 5. Column B has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[21,1]] },
    // 20
    { hint: "Only 4 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[24,4]] },
    // 21
    { hint: "Row 3 has 1, 5. Column E has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[14,2]] },
    // 22
    { hint: "Row 3 has 1, 2, 5. Column D has 1, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[13,3]] },
    // 23
    { hint: "Row 3 has 1, 2, 3, 5. Column A has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[10,4]] },
    // 24
    { hint: "Row 5 has 1, 4, 5. Column A has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[20,3]] },
    // 25
    { hint: "Row 5 has 1, 3, 4, 5. Column D has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[23,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
