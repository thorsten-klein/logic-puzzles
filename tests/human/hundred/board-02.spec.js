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
    { hint: "(4 steps before)\nA4 is 4 to 16: 4 or 14. The other cells of column A add up to at least 84 and at most 96.\nB2 is 33 to 45: 33, 34, 35, 36, 37, 38, 39 or 43. The other cells of row 2 add up to at least 55 and at most 67.\nA2 is 25 to 35: 30, 31, 32, 33, 34 or 35. The other cells of column A add up to at least 65 and at most 75.\nA4 is 4. The other cells of column A add up to at least 91 and at most 96.\nB2 is 33 to 38: 33, 34, 35, 36, 37 or 38. The other cells of row 2 add up to at least 62 and at most 67.\nA2 is 35. The other cells of column A add up to exactly 65.",
      set: [[4,35]] },
    // 2
    { hint: "B1 is 0 to 56: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 42 or 52. The other cells of row 1 add up to at least 44 and at most 224.\nB2 is 33. The other cells of row 2 add up to exactly 67.",
      set: [[5,33]] },
    // 3
    { hint: "(12 steps before)\nC1 is 0 to 42: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38 or 39. The other cells of column C add up to at least 58 and at most 107.\nC3 is 8 to 53: 14, 24, 34, 40, 41, 42, 43, 44, 45, 46, 47, 48 or 49. The other cells of column C add up to at least 47 and at most 92.\nC1 is 0 to 37: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36 or 37. The other cells of row 1 add up to at least 63 and at most 100.\nC3 is 21 to 49: 24, 34, 40, 41, 42, 43, 44, 45, 46, 47, 48 or 49. The other cells of row 3 add up to at least 51 and at most 79.\nB4 is 9. The other cells of row 4 add up to at least 82 and at most 91.\nC4 is 32. The other cells of row 4 add up to exactly 68.",
      set: [[14,32]] },
    // 4
    { hint: "(14 steps before)\nD3 is 4. The other cells of column D add up to at least 89 and at most 96.\nC1 is 0 to 19: 3 or 13. The other cells of row 1 add up to at least 81 and at most 100.\nB3 is 29 to 49: 29 or 32. The other cells of row 3 add up to at least 51 and at most 71.\nC3 is 41 to 44: 41, 42, 43 or 44. The other cells of row 3 add up to at least 56 and at most 59.\nC1 is 3. The other cells of column C add up to at least 94 and at most 97.\nC3 is 44. The other cells of column C add up to exactly 56.",
      set: [[10,44]] },
    // 5
    { hint: "(7 steps before)\nD3 is 4 to 21: 4 or 14. The other cells of column D add up to at least 79 and at most 96.\nB1 is 29 to 46: 29, 32 or 42. The other cells of row 1 add up to at least 54 and at most 71.\nD1 is 17 to 30: 23 or 30. The other cells of row 1 add up to at least 70 and at most 83.\nD3 is 4. The other cells of row 3 add up to at least 87 and at most 96.\nB1 is 29 to 38: 29 or 32. The other cells of column B add up to at least 62 and at most 71.\nD1 is 30. The other cells of column D add up to exactly 70.",
      set: [[3,30]] },
    // 6
    { hint: "B1 is 0 to 29: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28 or 29. The other cells of row 1 add up to at least 71 and at most 161.\nC1 is 3 to 30: 3, 13, 23 or 30. The other cells of row 1 add up to at least 70 and at most 97.\nB3 is 0 to 29: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28 or 29. The other cells of row 3 add up to at least 71 and at most 161.\nB4 is 9. The other cells of row 4 add up to exactly 91.\nB1 is 29. The other cells of column B add up to at least 44 and at most 71.",
      set: [[1,29]] },
    // 7
    { hint: "B3 is 0 to 29: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28 or 29. The other cells of row 3 add up to at least 71 and at most 161.\nD3 is 4 to 31: 4, 14 or 24. The other cells of row 3 add up to at least 69 and at most 96.\nB4 is 9. The other cells of row 4 add up to exactly 91.\nB3 is 29. The other cells of column B add up to exactly 71.",
      set: [[9,29]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
