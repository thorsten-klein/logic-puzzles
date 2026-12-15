// Hundred, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NCwiYiI6IjAxMzYxMTI0MTMzNDg1NjEiLCJmIjoiNDAsMCw0MywwLDAsMTEsMCwwLDExLDAsMjMsMCwwLDAsMCwxMSJ9fQ',
  steps: [
    // 1
    { hint: "C2 is 28. The other cells of column C add up to exactly 72.",
      set: [[6,28]] },
    // 2
    { hint: "A4 is 28. The other cells of column A add up to at least 63 and at most 72.",
      set: [[12,28]] },
    // 3
    { hint: "A2 is 21. The other cells of column A add up to exactly 79.",
      set: [[4,21]] },
    // 4
    { hint: "D2 is 40. The other cells of row 2 add up to exactly 60.",
      set: [[7,40]] },
    // 5
    { hint: "B4 is 55. The other cells of row 4 add up to exactly 45.",
      set: [[13,55]] },
    // 6
    { hint: "B3 is 23. The other cells of column B add up to at least 76 and at most 77.",
      set: [[9,23]] },
    // 7
    { hint: "D3 is 43. The other cells of row 3 add up to exactly 57.",
      set: [[11,43]] },
    // 8
    { hint: "B1 is 11. The other cells of column B add up to exactly 89.",
      set: [[1,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
