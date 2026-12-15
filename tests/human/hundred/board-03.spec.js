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
    { hint: "(11 steps before)\nA2 is 7 to 53: 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31 or 41. The other cells of row 2 add up to at least 47 and at most 93.\nC2 is 18 to 28: 20, 21, 22, 23, 24, 25, 26, 27 or 28. The other cells of column C add up to at least 72 and at most 82.\nC4 is 6. The other cells of column C add up to at least 86 and at most 94.\nD2 is 30 to 49: 34, 40, 41, 42, 43, 44, 45, 46, 47, 48 or 49. The other cells of column D add up to at least 51 and at most 70.\nA2 is 12 to 35: 12, 13, 14, 15, 16, 17, 18, 19, 21 or 31. The other cells of row 2 add up to at least 65 and at most 88.\nC2 is 28. The other cells of column C add up to exactly 72.",
      set: [[6,28]] },
    // 2
    { hint: "(9 steps before)\nB4 is 35 to 75: 35, 45, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 65 or 75. The other cells of row 4 add up to at least 25 and at most 65.\nA4 is 18 to 39: 18, 28 or 38. The other cells of column A add up to at least 61 and at most 82.\nB4 is 39 to 75: 45, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 65 or 75. The other cells of column B add up to at least 25 and at most 61.\nA2 is 12 to 27: 12, 13, 14, 15, 16, 17, 18, 19 or 21. The other cells of row 2 add up to at least 73 and at most 88.\nB4 is 45 to 65: 45, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59 or 65. The other cells of row 4 add up to at least 35 and at most 55.\nA4 is 28. The other cells of column A add up to at least 63 and at most 72.",
      set: [[12,28]] },
    // 3
    { hint: "A2 is 0 to 57: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31, 41 or 51. The other cells of row 2 add up to at least 43 and at most 133.\nD2 is 10 to 60: 14, 24, 34, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49 or 54. The other cells of row 2 add up to at least 40 and at most 90.\nA2 is 21. The other cells of column A add up to exactly 79.",
      set: [[4,21]] },
    // 4
    { hint: "D1 is 6 to 16: 6 or 16. The other cells of row 1 add up to at least 84 and at most 94.\nD2 is 40. The other cells of row 2 add up to exactly 60.",
      set: [[7,40]] },
    // 5
    { hint: "(3 steps before)\nC4 is 6 to 56: 6, 16, 26, 36, 46 or 56. The other cells of row 4 add up to at least 44 and at most 94.\nB3 is 23 to 83: 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43 or 53. The other cells of column B add up to at least 17 and at most 77.\nB4 is 25 to 65: 25, 35, 45, 50, 51, 52, 53, 54 or 55. The other cells of column B add up to at least 35 and at most 75.\nC4 is 6. The other cells of column C add up to exactly 94.\nB3 is 23 to 32: 23, 30, 31 or 32. The other cells of row 3 add up to at least 68 and at most 77.\nB4 is 55. The other cells of row 4 add up to exactly 45.",
      set: [[13,55]] },
    // 6
    { hint: "(2 steps before)\nD3 is 13 to 63: 14, 24, 34, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49 or 54. The other cells of row 3 add up to at least 37 and at most 87.\nB3 is 23 to 33: 23, 30, 31, 32 or 33. The other cells of column B add up to at least 67 and at most 77.\nD3 is 33 to 43: 34, 40, 41, 42 or 43. The other cells of column D add up to at least 57 and at most 67.\nB3 is 23 to 32: 23, 30, 31 or 32. The other cells of row 3 add up to at least 68 and at most 77.\nB1 is 2 to 11: 10 or 11. The other cells of column B add up to at least 89 and at most 98.\nB3 is 23. The other cells of column B add up to at least 76 and at most 77.",
      set: [[9,23]] },
    // 7
    { hint: "D1 is 6 to 16: 6 or 16. The other cells of row 1 add up to at least 84 and at most 94.\nD3 is 43. The other cells of row 3 add up to exactly 57.",
      set: [[11,43]] },
    // 8
    { hint: "B1 is 0 to 11: 1, 10 or 11. The other cells of row 1 add up to at least 89 and at most 179.\nD1 is 6 to 16: 6 or 16. The other cells of row 1 add up to at least 84 and at most 94.\nB1 is 11. The other cells of column B add up to exactly 89.",
      set: [[1,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
