// Calcudoku, board 06 (size 5, Special rule: operations are hidden), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('calcudoku', 6, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2FsY3Vkb2t1IiwiZCI6eyJuIjo1LCJjIjoiMDQwNzA3MDYwNjA4MDIwNzA2MDAwODAyMDkwNjAwMDUwOTA5MDEwMTA1MDUwMzAzMDEiLCJvIjoiPzIsPzYsPzUsPzIwLD01LD8xMiw_MTEsPzcsPzQsPzExIn19',
  steps: [
    // 1
    { hint: "Only 5 fits here. Look at its 5 cage: with the numbers its row and column already hold, no other number works.",
      set: [[0,5]] },
    // 2
    { hint: "Column A still needs a 2. By row and column alone it could go in cells A2, A3, A4 or A5. Using its 12 cage, cells A2, A3 and A5 drop out. So it must go here.",
      set: [[15,2]] },
    // 3
    { hint: "Only 3 fits here. Look at its 12 cage: with the numbers its row and column already hold, no other number works.",
      set: [[20,3]] },
    // 4
    { hint: "Only 2 fits here. Look at its 12 cage: with the numbers its row and column already hold, no other number works.",
      set: [[21,2]] },
    // 5
    { hint: "Only 1 fits here. Look at its 6 cage: with the numbers its row and column already hold, no other number works.",
      set: [[18,1]] },
    // 6
    { hint: "Only 4 fits here. Look at its 6 cage: with the numbers its row and column already hold, no other number works.",
      set: [[19,4]] },
    // 7
    { hint: "Only 3 fits here. Look at its 11 cage: with the numbers its row and column already hold, no other number works.",
      set: [[12,3]] },
    // 8
    { hint: "Row 4 has 1, 2, 4. Column C has 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[17,5]] },
    // 9
    { hint: "Row 4 has 1, 2, 4, 5. Column B has 2. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[16,3]] },
    // 10
    { hint: "Only 4 fits here. Look at its 20 cage: with the numbers its row and column already hold, no other number works.",
      set: [[22,4]] },
    // 11
    { hint: "Row 5 has 2, 3, 4. Column D has 1. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[23,5]] },
    // 12
    { hint: "Row 5 has 2, 3, 4, 5. Column E has 4. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[24,1]] },
    // 13
    { hint: "Only 4 fits here. Look at its 7 cage: with the numbers its row and column already hold, no other number works.",
      set: [[1,4]] },
    // 14
    { hint: "Row 1 still needs a 1, and this is the only cell where it can go.",
      set: [[2,1]] },
    // 15
    { hint: "Row 2 has nothing yet. Column C has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[7,2]] },
    // 16
    { hint: "Only 3 fits here. Look at its 11 cage: with the numbers its row and column already hold, no other number works.",
      set: [[3,3]] },
    // 17
    { hint: "Row 1 has 1, 3, 4, 5. Column E has 1, 4. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[4,2]] },
    // 18
    { hint: "Row 2 has 2. Column D has 1, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[8,4]] },
    // 19
    { hint: "Row 2 has 2, 4. Column A has 2, 3, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[5,1]] },
    // 20
    { hint: "Row 2 has 1, 2, 4. Column B has 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[6,5]] },
    // 21
    { hint: "Row 2 has 1, 2, 4, 5. Column E has 1, 2, 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[9,3]] },
    // 22
    { hint: "Row 3 has 3. Column A has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[10,4]] },
    // 23
    { hint: "Row 3 has 3, 4. Column B has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[11,1]] },
    // 24
    { hint: "Row 3 has 1, 3, 4. Column D has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[13,2]] },
    // 25
    { hint: "Row 3 has 1, 2, 3, 4. Column E has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[14,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
