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
    { hint: "(12 steps before)\nA1 is 25 to 55: 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43 or 53. The other cells of row 1 add up to at least 45 and at most 75.\nB1 is 32 to 55: 40 or 50. The other cells of row 1 add up to at least 45 and at most 68.\nB2 is 0 to 58: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43 or 53. The other cells of column B add up to at least 42 and at most 112.\nB3 is 0 to 57: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 42 or 52. The other cells of column B add up to at least 43 and at most 103.\nA1 is 35 to 45: 35, 36, 37, 38, 39 or 43. The other cells of row 1 add up to at least 55 and at most 65.\nB1 is 50. The other cells of row 1 add up to at least 50 and at most 58.",
      set: [[1,50]] },
    // 2
    { hint: "A1 is 35. The other cells of row 1 add up to exactly 65.",
      set: [[0,35]] },
    // 3
    { hint: "(19 steps before)\nC3 is 29 to 40: 29 or 39. The other cells of column C add up to at least 60 and at most 71.\nB3 is 6 to 26: 12, 20, 21, 22, 23, 24, 25 or 26. The other cells of row 3 add up to at least 74 and at most 94.\nA3 is 46 to 55: 50, 51, 52, 53, 54 or 55. The other cells of column A add up to at least 45 and at most 54.\nB3 is 12 to 20: 12 or 20. The other cells of column B add up to at least 80 and at most 88.\nC2 is 46 to 56: 50, 51, 52, 53, 54, 55 or 56. The other cells of column C add up to at least 44 and at most 54.\nC3 is 29. The other cells of column C add up to at least 65 and at most 71.",
      set: [[8,29]] },
    // 4
    { hint: "A2 is 0 to 60: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31, 41 or 51. The other cells of column A add up to at least 40 and at most 100.\nB2 is 0 to 38: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37 or 38. The other cells of column B add up to at least 62 and at most 112.\nC2 is 56. The other cells of column C add up to exactly 44.",
      set: [[5,56]] },
    // 5
    { hint: "(8 steps before)\nA2 is 6 to 30: 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 or 21. The other cells of column A add up to at least 70 and at most 94.\nB2 is 18 to 38: 23, 30, 31, 32, 33 or 34. The other cells of column B add up to at least 62 and at most 82.\nB3 is 16 to 27: 20, 21, 22, 23, 24, 25, 26 or 27. The other cells of column B add up to at least 73 and at most 84.\nB3 is 20 to 26: 20, 21, 22, 23, 24, 25 or 26. The other cells of row 3 add up to at least 74 and at most 80.\nA2 is 14 to 20: 14, 15, 16, 17, 18 or 19. The other cells of column A add up to at least 80 and at most 86.\nB2 is 30. The other cells of column B add up to at least 70 and at most 76.",
      set: [[4,30]] },
    // 6
    { hint: "A2 is 14. The other cells of row 2 add up to exactly 86.",
      set: [[3,14]] },
    // 7
    { hint: "A3 is 0 to 69: 5, 15, 25, 35, 45, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59 or 65. The other cells of row 3 add up to at least 31 and at most 121.\nB3 is 6 to 66: 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 42, 52 or 62. The other cells of row 3 add up to at least 34 and at most 94.\nA3 is 51. The other cells of column A add up to exactly 49.",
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
