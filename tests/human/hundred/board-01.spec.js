// Hundred, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6MywiYiI6IjMwMTEzNTUyOSIsImYiOiIwLDAsMTUsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "B1 is 50. The other cells of row 1 add up to at least 50 and at most 58.",
      set: [[1,50]] },
    // 2
    { hint: "A1 is 35. The other cells of row 1 add up to exactly 65.",
      set: [[0,35]] },
    // 3
    { hint: "C3 is 29. The other cells of column C add up to at least 65 and at most 71.",
      set: [[8,29]] },
    // 4
    { hint: "C2 is 56. The other cells of column C add up to exactly 44.",
      set: [[5,56]] },
    // 5
    { hint: "B2 is 30. The other cells of column B add up to at least 70 and at most 76.",
      set: [[4,30]] },
    // 6
    { hint: "A2 is 14. The other cells of row 2 add up to exactly 86.",
      set: [[3,14]] },
    // 7
    { hint: "A3 is 51. The other cells of column A add up to exactly 49.",
      set: [[6,51]] },
    // 8
    { hint: "B3 is 20. The other cells of row 3 add up to exactly 80.",
      set: [[7,20]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
