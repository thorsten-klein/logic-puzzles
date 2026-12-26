// Hundred, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NSwiYiI6IjY1NDExMjgyNDAyNDM3MTIwMjk4MDMzMTMiLCJmIjoiMzYsMCwxNCwxNCwwLDIyLDE4LDAsMzQsMCwwLDAsMCwyNywwLDAsMzAsMCwwLDE4LDAsMCwzNSwwLDAifX0',
  steps: [
    // 1
    { hint: "D5 is 16. The other cells of column D add up to exactly 84.",
      set: [[23,16]] },
    // 2
    { hint: "C2 is 26. The other cells of row 2 add up to exactly 74.",
      set: [[7,26]] },
    // 3
    { hint: "C4 is 22. The other cells of column C add up to exactly 78.",
      set: [[17,22]] },
    // 4
    { hint: "A4 is 21. The other cells of row 4 add up to exactly 79.",
      set: [[15,21]] },
    // 5
    { hint: "A3 is 21. The other cells of column A add up to exactly 79.",
      set: [[10,21]] },
    // 6
    { hint: "E1 is 31. The other cells of column E add up to at least 63 and at most 75.",
      set: [[4,31]] },
    // 7
    { hint: "B3 is 34. The other cells of row 3 add up to at least 66 and at most 72.",
      set: [[11,34]] },
    // 8
    { hint: "B5 is 13. The other cells of column B add up to exactly 87.",
      set: [[21,13]] },
    // 9
    { hint: "E3 is 15. The other cells of column E add up to at least 62 and at most 85.",
      set: [[14,15]] },
    // 10
    { hint: "E5 is 36. The other cells of column E add up to exactly 64.",
      set: [[24,36]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
