// Bricks, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bricks', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYnJpY2tzIiwiZCI6eyJuIjo0LCJnIjoiMCwwLDQsMCwyLDMsMCwwLDAsMCwwLDAsMywwLDAsMCIsIngiOiIxMDEwMTAxMDEwMTAwMDEwIn19',
  steps: [
    // 1
    { hint: "Row 1 has 4. Column A has 2, 3. Together that is 2, 3, 4, so only 1 is left.",
      set: [[0,1]] },
    // 2
    { hint: "Row 1 has 1, 4. Column B has 3. Together that is 1, 3, 4, so only 2 is left.",
      set: [[1,2]] },
    // 3
    { hint: "Row 1 has 1, 2, 4. Column D has nothing yet. Together that is 1, 2, 4, so only 3 is left.",
      set: [[3,3]] },
    // 4
    { hint: "Row 2 has 2, 3. Column C has 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[6,1]] },
    // 5
    { hint: "Row 2 has 1, 2, 3. Column D has 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[7,4]] },
    // 6
    { hint: "Row 3 has nothing yet. Column A has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[8,4]] },
    // 7
    { hint: "Row 3 has 4. Column B has 2, 3. Together that is 2, 3, 4, so only 1 is left.",
      set: [[9,1]] },
    // 8
    { hint: "Row 3 has 1, 4. Column D has 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[11,2]] },
    // 9
    { hint: "Row 3 has 1, 2, 4. Column C has 1, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[10,3]] },
    // 10
    { hint: "Row 4 has 3. Column B has 1, 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[13,4]] },
    // 11
    { hint: "Row 4 has 3, 4. Column C has 1, 3, 4. Together that is 1, 3, 4, so only 2 is left.",
      set: [[14,2]] },
    // 12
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
