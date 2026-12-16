// Hundred, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NCwiYiI6IjMyMzMzMzExMjI0NDQ5MzUiLCJmIjoiMzgsMCwwLDAsMCwwLDIxLDExLDIzLDAsMCwwLDAsMCwwLDU1In19',
  steps: [
    // 1
    { hint: "A2 is 35. The other cells of column A add up to exactly 65.",
      set: [[4,35]] },
    // 2
    { hint: "B2 is 33. The other cells of row 2 add up to exactly 67.",
      set: [[5,33]] },
    // 3
    { hint: "C4 is 32. The other cells of row 4 add up to exactly 68.",
      set: [[14,32]] },
    // 4
    { hint: "C3 is 44. The other cells of column C add up to exactly 56.",
      set: [[10,44]] },
    // 5
    { hint: "D1 is 30. The other cells of column D add up to exactly 70.",
      set: [[3,30]] },
    // 6
    { hint: "B1 is 29. The other cells of column B add up to at least 44 and at most 71.",
      set: [[1,29]] },
    // 7
    { hint: "B3 is 29. The other cells of column B add up to exactly 71.",
      set: [[9,29]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
