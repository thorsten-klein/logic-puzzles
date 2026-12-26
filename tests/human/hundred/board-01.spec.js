// Hundred, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6MywiYiI6IjI0MjkyOTUwNSIsImYiOiIwLDAsMCwwLDAsMTksNDUsMCwwIn19',
  steps: [
    // 1
    { hint: "A2 is 29. The other cells of column A add up to at least 65 and at most 71.",
      set: [[3,29]] },
    // 2
    { hint: "B2 is 52. The other cells of row 2 add up to exactly 48.",
      set: [[4,52]] },
    // 3
    { hint: "A1 is 26. The other cells of column A add up to exactly 74.",
      set: [[0,26]] },
    // 4
    { hint: "C3 is 55. The other cells of row 3 add up to exactly 45.",
      set: [[8,55]] },
    // 5
    { hint: "B1 is 48. The other cells of column B add up to exactly 52.",
      set: [[1,48]] },
    // 6
    { hint: "C1 is 26. The other cells of row 1 add up to exactly 74.",
      set: [[2,26]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
