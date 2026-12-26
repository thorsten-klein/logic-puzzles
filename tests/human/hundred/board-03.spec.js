// Hundred, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NCwiYiI6IjgzMjE1NjUzMzMxMDQyMjUiLCJmIjoiMCwwLDIyLDExLDI1LDAsMCwwLDAsMCwwLDUwLDAsMjIsMCwwIn19',
  steps: [
    // 1
    { hint: "A1 is 28. The other cells of row 1 add up to at least 63 and at most 72.",
      set: [[0,28]] },
    // 2
    { hint: "B1 is 39. The other cells of row 1 add up to exactly 61.",
      set: [[1,39]] },
    // 3
    { hint: "D2 is 34. The other cells of column D add up to exactly 66.",
      set: [[7,34]] },
    // 4
    { hint: "A4 is 44. The other cells of column A add up to exactly 56.",
      set: [[12,44]] },
    // 5
    { hint: "C4 is 29. The other cells of row 4 add up to exactly 71.",
      set: [[14,29]] },
    // 6
    { hint: "C2 is 35. The other cells of column C add up to at least 65 and at most 72.",
      set: [[6,35]] },
    // 7
    { hint: "B3 is 33. The other cells of column B add up to exactly 67.",
      set: [[9,33]] },
    // 8
    { hint: "C3 is 14. The other cells of column C add up to exactly 86.",
      set: [[10,14]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
