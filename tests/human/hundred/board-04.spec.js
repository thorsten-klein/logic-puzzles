// Hundred, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NSwiYiI6IjQxMTMzMTY1NzU0MTIxNzMzNzMwMTMzMjEiLCJmIjoiMTQsMCwwLDAsMCwxNywyNiwxNSwwLDM1LDAsMTIsMjYsMCwwLDM5LDMxLDI3LDAsMCwwLDEzLDAsMCwxNSJ9fQ',
  steps: [
    // 1
    { hint: "B1 is 18. The other cells of column B add up to exactly 82.",
      set: [[1,18]] },
    // 2
    { hint: "A3 is 14. The other cells of column A add up to at least 80 and at most 91.",
      set: [[10,14]] },
    // 3
    { hint: "A5 is 16. The other cells of column A add up to exactly 84.",
      set: [[20,16]] },
    // 4
    { hint: "C5 is 31. The other cells of column C add up to exactly 69.",
      set: [[22,31]] },
    // 5
    { hint: "D5 is 25. The other cells of row 5 add up to exactly 75.",
      set: [[23,25]] },
    // 6
    { hint: "D3 is 31. The other cells of column D add up to at least 69 and at most 78.",
      set: [[13,31]] },
    // 7
    { hint: "E3 is 17. The other cells of row 3 add up to exactly 83.",
      set: [[14,17]] },
    // 8
    { hint: "D1 is 34. The other cells of column D add up to exactly 66.",
      set: [[3,34]] },
    // 9
    { hint: "E1 is 33. The other cells of column E add up to exactly 67.",
      set: [[4,33]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
