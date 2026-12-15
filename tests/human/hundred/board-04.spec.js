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
    { hint: "B1 is 0 to 79: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31, 41, 51, 61 or 71. The other cells of row 1 add up to at least 21 and at most 291.\nC1 is 0 to 79: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31, 41, 51, 61 or 71. The other cells of row 1 add up to at least 21 and at most 271.\nD1 is 0 to 81: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43, 53, 63 or 73. The other cells of row 1 add up to at least 19 and at most 249.\nE1 is 0 to 81: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43, 53, 63 or 73. The other cells of row 1 add up to at least 19 and at most 229.\nB1 is 18. The other cells of column B add up to exactly 82.",
      set: [[1,18]] },
    // 2
    { hint: "(2 steps before)\nE3 is 0 to 57: 7, 17, 27, 37, 47 or 57. The other cells of row 3 add up to at least 43 and at most 143.\nA5 is 0 to 67: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31, 41, 51 or 61. The other cells of row 5 add up to at least 33 and at most 213.\nA3 is 0 to 29: 4, 14 or 24. The other cells of column A add up to at least 71 and at most 131.\nA5 is 6 to 26: 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 or 21. The other cells of column A add up to at least 74 and at most 94.\nE3 is 7 to 47: 7, 17, 27, 37 or 47. The other cells of column E add up to at least 53 and at most 93.\nA3 is 14. The other cells of column A add up to at least 80 and at most 91.",
      set: [[10,14]] },
    // 3
    { hint: "A5 is 0 to 67: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31, 41, 51 or 61. The other cells of row 5 add up to at least 33 and at most 213.\nC5 is 0 to 69: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43, 53 or 63. The other cells of row 5 add up to at least 31 and at most 181.\nD5 is 0 to 68: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 42, 52 or 62. The other cells of row 5 add up to at least 32 and at most 152.\nA5 is 16. The other cells of column A add up to exactly 84.",
      set: [[20,16]] },
    // 4
    { hint: "(5 steps before)\nD5 is 25 to 43: 25, 26, 27, 28, 29, 32 or 42. The other cells of row 5 add up to at least 57 and at most 75.\nC1 is 1 to 19: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18 or 19. The other cells of column C add up to at least 81 and at most 99.\nC5 is 14 to 31: 23, 30 or 31. The other cells of row 5 add up to at least 69 and at most 86.\nD5 is 25 to 33: 25, 26, 27, 28, 29 or 32. The other cells of row 5 add up to at least 67 and at most 75.\nC1 is 1. The other cells of column C add up to at least 91 and at most 99.\nC5 is 31. The other cells of column C add up to exactly 69.",
      set: [[22,31]] },
    // 5
    { hint: "D1 is 0 to 64: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43, 53 or 63. The other cells of row 1 add up to at least 36 and at most 186.\nD2 is 7. The other cells of row 2 add up to exactly 93.\nD3 is 0 to 41: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 31 or 41. The other cells of row 3 add up to at least 59 and at most 149.\nD4 is 3. The other cells of row 4 add up to at least 97 and at most 187.\nD5 is 25. The other cells of row 5 add up to exactly 75.",
      set: [[23,25]] },
    // 6
    { hint: "(8 steps before)\nD1 is 34 to 55: 34, 35, 36, 37, 38, 39, 43 or 53. The other cells of column D add up to at least 45 and at most 66.\nD3 is 12 to 31: 12, 13, 14, 15, 16, 17, 18, 19, 21 or 31. The other cells of column D add up to at least 69 and at most 88.\nE3 is 17 to 36: 17 or 27. The other cells of row 3 add up to at least 64 and at most 83.\nD1 is 34 to 44: 34, 35, 36, 37, 38, 39 or 43. The other cells of row 1 add up to at least 56 and at most 66.\nD3 is 21 to 31: 21 or 31. The other cells of row 3 add up to at least 69 and at most 79.\nD3 is 31. The other cells of column D add up to at least 69 and at most 78.",
      set: [[13,31]] },
    // 7
    { hint: "E1 is 0 to 64: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43, 53 or 63. The other cells of row 1 add up to at least 36 and at most 156.\nE3 is 17. The other cells of row 3 add up to exactly 83.",
      set: [[14,17]] },
    // 8
    { hint: "(1 steps before)\nD1 is 0 to 64: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43, 53 or 63. The other cells of row 1 add up to at least 36 and at most 186.\nE1 is 0 to 64: 3, 13, 23, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 43, 53 or 63. The other cells of row 1 add up to at least 36 and at most 156.\nD2 is 7. The other cells of row 2 add up to exactly 93.\nD4 is 3. The other cells of row 4 add up to at least 97 and at most 187.\nC1 is 1. The other cells of column C add up to exactly 99.\nD1 is 34. The other cells of column D add up to exactly 66.",
      set: [[3,34]] },
    // 9
    { hint: "C1 is 0 to 31: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21 or 31. The other cells of row 1 add up to at least 69 and at most 159.\nE1 is 3 to 33: 3, 13, 23, 30, 31, 32 or 33. The other cells of row 1 add up to at least 67 and at most 97.\nE4 is 0. The other cells of row 4 add up to exactly 100.\nC1 is 1. The other cells of column C add up to exactly 99.\nE1 is 33. The other cells of column E add up to exactly 67.",
      set: [[4,33]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
