// Renban, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renban', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmVuYmFuIiwiZCI6eyJuIjo0LCJnIjoiMCwwLDAsMCwwLDMsMCwwLDAsMCwwLDIsMCwwLDEsMCIsIngiOiIwYzA0MDIwMzA3MDQwYTA4MDkwNDA2MDYwNTAwMDEwYiJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[1,2]] },
    // 2
    { hint: "Row 4 has 1. Column B has 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[13,4]] },
    // 3
    { hint: "Row 3 has 2. Column B has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[9,1]] },
    // 4
    { hint: "Row 4 has 1, 4. Column D has 2. Together that is 1, 2, 4, so only 3 is left.",
      set: [[15,3]] },
    // 5
    { hint: "Row 4 has 1, 3, 4. Column A has nothing yet. Together that is 1, 3, 4, so only 2 is left.",
      set: [[12,2]] },
    // 6
    { hint: "Row 2 still needs a 2, and this is the only cell where it can go.",
      set: [[6,2]] },
    // 7
    { hint: "Only 3 fits here. Look at its region: with the numbers its row and column already hold, no other number works.",
      set: [[10,3]] },
    // 8
    { hint: "Row 1 has 2. Column C has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[2,4]] },
    // 9
    { hint: "Row 1 has 2, 4. Column D has 2, 3. Together that is 2, 3, 4, so only 1 is left.",
      set: [[3,1]] },
    // 10
    { hint: "Row 1 has 1, 2, 4. Column A has 2. Together that is 1, 2, 4, so only 3 is left.",
      set: [[0,3]] },
    // 11
    { hint: "Row 2 has 2, 3. Column D has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[7,4]] },
    // 12
    { hint: "Row 2 has 2, 3, 4. Column A has 2, 3. Together that is 2, 3, 4, so only 1 is left.",
      set: [[4,1]] },
    // 13
    { hint: "Row 3 has 1, 2, 3. Column A has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[8,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
