// Calcudoku, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('calcudoku', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2FsY3Vkb2t1IiwiZCI6eyJuIjo0LCJjIjoiMDEwNzAzMDMwOTA1MDYwNjAyMDUwNDAwMDIwMjA4MDAiLCJvIjoiLTMsPTIsKjEyLC0xLD0zLCo2LC8yLD0xLD0yLD00In19',
  steps: [
    // 1
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[0,2]] },
    // 2
    { hint: "Only 1 fits here. Look at its 1 cage: with the numbers its row and column already hold, no other number works.",
      set: [[1,1]] },
    // 3
    { hint: "Only 4 fits here. Look at its 4 cage: with the numbers its row and column already hold, no other number works.",
      set: [[4,4]] },
    // 4
    { hint: "Only 3 fits here. Look at its 3 cage: with the numbers its row and column already hold, no other number works.",
      set: [[10,3]] },
    // 5
    { hint: "Row 1 has 1, 2. Column C has 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[2,4]] },
    // 6
    { hint: "Row 1 has 1, 2, 4. Column D has nothing yet. Together that is 1, 2, 4, so only 3 is left.",
      set: [[3,3]] },
    // 7
    { hint: "Row 3 has 3. Column A has 2, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[8,1]] },
    // 8
    { hint: "Row 4 has nothing yet. Column A has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[12,3]] },
    // 9
    { hint: "Row 2 still needs a 3, and this is the only cell where it can go.",
      set: [[5,3]] },
    // 10
    { hint: "Only 2 fits here. Look at its 6× cage: with the numbers its row and column already hold, no other number works.",
      set: [[9,2]] },
    // 11
    { hint: "Row 3 has 1, 2, 3. Column D has 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[11,4]] },
    // 12
    { hint: "Row 4 has 3. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[13,4]] },
    // 13
    { hint: "Only 2 fits here. Look at its 2 cage: with the numbers its row and column already hold, no other number works.",
      set: [[14,2]] },
    // 14
    { hint: "Row 2 has 3, 4. Column C has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[6,1]] },
    // 15
    { hint: "Row 2 has 1, 3, 4. Column D has 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[7,2]] },
    // 16
    { hint: "Row 4 has 2, 3, 4. Column D has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
