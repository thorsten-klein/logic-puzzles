// Hundred, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NSwiYiI6IjExMTY1MTE3MzMxMTEzMzc4ODYxNDE1MjUiLCJmIjoiMTIsMTgsMCwwLDE1LDIxLDAsMCwwLDAsMCwxOCwwLDMyLDAsMjcsMCwwLDAsMTEsMCwwLDM1LDAsMCIsInByZXNldCI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwyMywwIn19',
  steps: [
    // 1
    { hint: "A5 is 24. The other cells of column A add up to at least 76 and at most 81.",
      set: [[20,24]] },
    // 2
    { hint: "A3 is 16. The other cells of column A add up to exactly 84.",
      set: [[10,16]] },
    // 3
    { hint: "D1 is 36. The other cells of row 1 add up to at least 64 and at most 66.",
      set: [[3,36]] },
    // 4
    { hint: "C1 is 19. The other cells of row 1 add up to exactly 81.",
      set: [[2,19]] },
    // 5
    { hint: "B5 is 13. The other cells of row 5 add up to exactly 87.",
      set: [[21,13]] },
    // 6
    { hint: "B4 is 38. The other cells of column B add up to at least 62 and at most 70.",
      set: [[16,38]] },
    // 7
    { hint: "B2 is 13. The other cells of column B add up to exactly 87.",
      set: [[6,13]] },
    // 8
    { hint: "C4 is 18. The other cells of row 4 add up to exactly 82.",
      set: [[17,18]] },
    // 9
    { hint: "C2 is 27. The other cells of row 2 add up to at least 73 and at most 80.",
      set: [[7,27]] },
    // 10
    { hint: "E2 is 36. The other cells of column E add up to at least 34 and at most 64.",
      set: [[9,36]] },
    // 11
    { hint: "E3 is 33. The other cells of column E add up to exactly 67.",
      set: [[14,33]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
