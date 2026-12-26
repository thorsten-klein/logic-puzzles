// Futoshiki, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo0LCJoIjoiLi4uLj4uLi4uLi4uIiwidiI6Il4uLl4uLi52LnZediIsImciOiIwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Row 2 still needs a 1. By row and column alone it could go in cells A2, B2, C2 or D2. Using the signs, cells A2, B2 and D2 drop out. So it must go here.",
      set: [[6,1]] },
    // 2
    { hint: "Row 3 still needs a 1. By row and column alone it could go in cells A3, B3 or D3. Using the signs, cells B3 and D3 drop out. So it must go here.",
      set: [[8,1]] },
    // 3
    { hint: "Row 2 still needs a 2. By row and column alone it could go in cells A2, B2 or D2. Using the signs, cells A2 and D2 drop out. So it must go here.",
      set: [[5,2]] },
    // 4
    { hint: "Row 3 still needs a 4. By row and column alone it could go in cells B3, C3 or D3. Using the signs, cells C3 and D3 drop out. So it must go here.",
      set: [[9,4]] },
    // 5
    { hint: "Row 1 still needs a 4. By row and column alone it could go in cells A1, C1 or D1. Using the signs, cells A1 and D1 drop out. So it must go here.",
      set: [[2,4]] },
    // 6
    { hint: "Only 2 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[10,2]] },
    // 7
    { hint: "Row 3 has 1, 2, 4. Column D has nothing yet. Together that is 1, 2, 4, so only 3 is left.",
      set: [[11,3]] },
    // 8
    { hint: "Row 2 has 1, 2. Column D has 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[7,4]] },
    // 9
    { hint: "Row 2 has 1, 2, 4. Column A has 1. Together that is 1, 2, 4, so only 3 is left.",
      set: [[4,3]] },
    // 10
    { hint: "Row 1 has 4. Column A has 1, 3. Together that is 1, 3, 4, so only 2 is left.",
      set: [[0,2]] },
    // 11
    { hint: "Row 1 has 2, 4. Column D has 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[3,1]] },
    // 12
    { hint: "Row 1 has 1, 2, 4. Column B has 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[1,3]] },
    // 13
    { hint: "Row 4 has nothing yet. Column A has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[12,4]] },
    // 14
    { hint: "Row 4 has 4. Column B has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[13,1]] },
    // 15
    { hint: "Row 4 has 1, 4. Column C has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[14,3]] },
    // 16
    { hint: "Row 4 has 1, 3, 4. Column D has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[15,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
