// Hundred, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NCwiYiI6IjQyODE4NDUzMTYzMDQzNzYiLCJmIjoiMzQsMjksMCwwLDAsMCwwLDAsMCwwLDAsMCw0NCwxMywwLDAifX0',
  steps: [
    // 1
    { hint: "C1 is 18. The other cells of row 1 add up to at least 73 and at most 84.",
      set: [[2,18]] },
    // 2
    { hint: "D1 is 19. The other cells of row 1 add up to exactly 81.",
      set: [[3,19]] },
    // 3
    { hint: "A3 is 14. The other cells of column A add up to exactly 86.",
      set: [[8,14]] },
    // 4
    { hint: "B3 is 16. The other cells of column B add up to at least 76 and at most 84.",
      set: [[9,16]] },
    // 5
    { hint: "B2 is 42. The other cells of column B add up to exactly 58.",
      set: [[5,42]] },
    // 6
    { hint: "D3 is 40. The other cells of row 3 add up to at least 60 and at most 69.",
      set: [[11,40]] },
    // 7
    { hint: "C3 is 30. The other cells of row 3 add up to exactly 70.",
      set: [[10,30]] },
    // 8
    { hint: "C2 is 15. The other cells of row 2 add up to at least 80 and at most 85.",
      set: [[6,15]] },
    // 9
    { hint: "C4 is 37. The other cells of column C add up to exactly 63.",
      set: [[14,37]] },
    // 10
    { hint: "D2 is 35. The other cells of column D add up to exactly 65.",
      set: [[7,35]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
