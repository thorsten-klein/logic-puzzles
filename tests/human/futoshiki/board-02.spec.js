// Futoshiki, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo1LCJoIjoiLi4-Li48Li4uPDwuLi4uPjw-Pi4iLCJ2IjoiXi4uLi5eLi52Li4uLi4uXi4uLi4iLCJnIjoiMDAwMDAwMDA0MDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only 3 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[13,3]] },
    // 2
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[12,2]] },
    // 3
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[11,1]] },
    // 4
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2, C2 or E2. Using the signs, cells A2 and C2 drop out. So it must go here.",
      set: [[9,1]] },
    // 5
    { hint: "Only 5 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[18,5]] },
    // 6
    { hint: "Row 2 still needs a 5. By row and column alone it could go in cells A2, B2 or C2. Using the signs, cells A2 and B2 drop out. So it must go here.",
      set: [[7,5]] },
    // 7
    { hint: "Row 5 still needs a 1. By row and column alone it could go in cells A5, C5 or D5. Using the signs, cells A5 and C5 drop out. So it must go here.",
      set: [[23,1]] },
    // 8
    { hint: "Row 1 has nothing yet. Column D has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[3,2]] },
    // 9
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[0,1]] },
    // 10
    { hint: "Row 4 still needs a 1, and this is the only cell where it can go.",
      set: [[17,1]] },
    // 11
    { hint: "Row 5 still needs a 2. By row and column alone it could go in cells A5, B5 or E5. Using the signs, cells A5 and B5 drop out. So it must go here.",
      set: [[24,2]] },
    // 12
    { hint: "Row 5 still needs a 5. By row and column alone it could go in cells A5 or B5. Using the signs, cells A5 drop out. So it must go here.",
      set: [[21,5]] },
    // 13
    { hint: "Row 1 still needs a 5, and this is the only cell where it can go.",
      set: [[4,5]] },
    // 14
    { hint: "Row 3 has 1, 2, 3. Column E has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[14,4]] },
    // 15
    { hint: "Row 3 has 1, 2, 3, 4. Column A has 1. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[10,5]] },
    // 16
    { hint: "Row 4 has 1, 5. Column E has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[19,3]] },
    // 17
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[15,2]] },
    // 18
    { hint: "Row 2 has 1, 4, 5. Column A has 1, 2, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[5,3]] },
    // 19
    { hint: "Row 2 has 1, 3, 4, 5. Column B has 1, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[6,2]] },
    // 20
    { hint: "Row 4 has 1, 2, 3, 5. Column B has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[16,4]] },
    // 21
    { hint: "Row 1 has 1, 2, 5. Column B has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[1,3]] },
    // 22
    { hint: "Row 1 has 1, 2, 3, 5. Column C has 1, 2, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[2,4]] },
    // 23
    { hint: "Row 5 has 1, 2, 5. Column A has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[20,4]] },
    // 24
    { hint: "Row 5 has 1, 2, 4, 5. Column C has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[22,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
