// Hundred, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hundred', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaHVuZHJlZCIsImQiOnsibiI6NSwiYiI6IjMxNzMzMjM0NzUzMjY0MjgyMjEyNDcxNDgiLCJmIjoiMCwxNCwwLDM1LDAsMjQsMCwwLDAsMjUsMzMsMCwwLDAsMCwwLDI0LDAsMCwzMiwwLDAsMTEsMCwwIn19',
  steps: [
    // 1
    { hint: "(14 steps before)\nE1 is 0 to 31: 3, 13, 23, 30 or 31. The other cells of row 1 add up to at least 69 and at most 107.\nA1 is 21 to 31: 23, 30 or 31. The other cells of column A add up to at least 69 and at most 79.\nA5 is 4. The other cells of column A add up to at least 88 and at most 96.\nC1 is 0 to 25: 7 or 17. The other cells of row 1 add up to at least 75 and at most 111.\nE1 is 3 to 21: 3 or 13. The other cells of row 1 add up to at least 79 and at most 97.\nA1 is 31. The other cells of column A add up to exactly 69.",
      set: [[0,31]] },
    // 2
    { hint: "(5 steps before)\nC4 is 5 to 35: 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29 or 32. The other cells of row 4 add up to at least 65 and at most 95.\nC4 is 15 to 26: 20, 21, 22, 23, 24, 25 or 26. The other cells of row 4 add up to at least 74 and at most 85.\nC2 is 5 to 41: 14, 24, 34, 40 or 41. The other cells of row 2 add up to at least 59 and at most 95.\nC3 is 5 to 48: 6, 16, 26, 36 or 46. The other cells of column C add up to at least 52 and at most 95.\nSuppose C1 is 7. Then:\n(19 steps before)\nD4 is 14. The other cells of column D add up to exactly 86.\nC3 is 19 to 41: 26 or 36. The other cells of row 3 add up to at least 59 and at most 81.\nC4 is 22. The other cells of row 4 add up to exactly 78.\nB2 is 3. The other cells of column B add up to at least 75 and at most 97.\nB3 is 42. The other cells of column B add up to exactly 58.\nC2 is 24 to 34: 24 or 34. The other cells of column C add up to at least 66 and at most 76.\nNow C2 can hold no number.\nSo C1 is not 7.\nE1 is 3. The other cells of row 1 add up to exactly 97.\nSo C1 is 17.",
      set: [[2,17]] },
    // 3
    { hint: "(13 steps before)\nE3 is 2 to 22: 2, 12, 20, 21 or 22. The other cells of column E add up to at least 78 and at most 98.\nSuppose E5 is 18. Then:\n(10 steps before)\nD3 is 2 to 14: 4 or 14. The other cells of column D add up to at least 86 and at most 98.\nB5 is 27. The other cells of row 5 add up to at least 67 and at most 73.\nD5 is 40. The other cells of row 5 add up to exactly 60.\nB3 is 5 to 32: 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29 or 32. The other cells of column B add up to at least 68 and at most 95.\nD3 is 4. The other cells of column D add up to at least 92 and at most 98.\nD4 is 14. The other cells of column D add up to exactly 86.\nNow C3 can hold no number.\nSo E5 is not 18.\nB5 is 3 to 53: 7, 17, 27, 37 or 47. The other cells of row 5 add up to at least 47 and at most 97.\nE3 is 2 to 12: 2 or 12. The other cells of column E add up to at least 88 and at most 98.\nSuppose E3 is 12. Then:\n(11 steps before)\nD3 is 2 to 14: 4 or 14. The other cells of column D add up to at least 86 and at most 98.\nB5 is 17. The other cells of row 5 add up to at least 77 and at most 83.\nD5 is 40. The other cells of row 5 add up to exactly 60.\nB3 is 15 to 42: 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32 or 42. The other cells of column B add up to at least 58 and at most 85.\nD3 is 4. The other cells of column D add up to at least 92 and at most 98.\nD4 is 14. The other cells of column D add up to exactly 86.\nNow C3 can hold no number.\nSo E3 is not 12.\nE5 is 38. The other cells of column E add up to exactly 62.",
      set: [[24,38]] },
    // 4
    { hint: "(16 steps before)\nB5 is 7 to 23: 7 or 17. The other cells of row 5 add up to at least 77 and at most 93.\nD5 is 30 to 40: 34 or 40. The other cells of row 5 add up to at least 60 and at most 70.\nD2 is 0 to 17: 7 or 17. The other cells of column D add up to at least 83 and at most 115.\nD3 is 0 to 14: 4 or 14. The other cells of column D add up to at least 86 and at most 108.\nB5 is 7. The other cells of row 5 add up to at least 87 and at most 93.\nD5 is 40. The other cells of row 5 add up to exactly 60.",
      set: [[23,40]] },
    // 5
    { hint: "(8 steps before)\nD4 is 0 to 14: 1, 10, 11, 12, 13 or 14. The other cells of column D add up to at least 86 and at most 106.\nC4 is 22 to 35: 22, 23, 24, 25, 26, 27, 28, 29 or 32. The other cells of row 4 add up to at least 65 and at most 78.\nD4 is 4 to 14: 10, 11, 12, 13 or 14. The other cells of row 4 add up to at least 86 and at most 96.\nD2 is 7. The other cells of column D add up to at least 89 and at most 103.\nD3 is 4. The other cells of column D add up to at least 92 and at most 96.\nD4 is 14. The other cells of column D add up to exactly 86.",
      set: [[18,14]] },
    // 6
    { hint: "(3 steps before)\nC4 is 2 to 22: 2, 12, 20, 21 or 22. The other cells of row 4 add up to at least 78 and at most 98.\nA4 is 8. The other cells of column A add up to exactly 92.\nC3 is 9 to 66: 16, 26, 36, 46 or 56. The other cells of column C add up to at least 34 and at most 91.\nC2 is 5 to 41: 14, 24, 34, 40 or 41. The other cells of row 2 add up to at least 59 and at most 95.\nC3 is 19 to 41: 26 or 36. The other cells of row 3 add up to at least 59 and at most 81.\nC4 is 22. The other cells of row 4 add up to exactly 78.",
      set: [[17,22]] },
    // 7
    { hint: "(6 steps before)\nC2 is 5 to 41: 14, 24, 34, 40 or 41. The other cells of row 2 add up to at least 59 and at most 95.\nC3 is 19 to 41: 26 or 36. The other cells of row 3 add up to at least 59 and at most 81.\nB2 is 13 to 35: 13, 23, 30, 31, 32, 33, 34 or 35. The other cells of column B add up to at least 65 and at most 87.\nC2 is 14 to 24: 14 or 24. The other cells of column C add up to at least 76 and at most 86.\nB2 is 20 to 30: 23 or 30. The other cells of row 2 add up to at least 70 and at most 80.\nC2 is 14. The other cells of row 2 add up to at least 79 and at most 86.",
      set: [[7,14]] },
    // 8
    { hint: "B3 is 0 to 55: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 42 or 52. The other cells of row 3 add up to at least 45 and at most 315.\nC3 is 0 to 59: 6, 16, 26, 36, 46 or 56. The other cells of row 3 add up to at least 41 and at most 271.\nD3 is 0 to 57: 4, 14, 24, 34, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49 or 54. The other cells of row 3 add up to at least 43 and at most 233.\nE3 is 0 to 55: 2, 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 42 or 52. The other cells of row 3 add up to at least 45 and at most 195.\nB3 is 25 to 52: 25, 26, 27, 28, 29, 32, 42 or 52. The other cells of column B add up to at least 48 and at most 75.\nC3 is 36. The other cells of column C add up to exactly 64.",
      set: [[12,36]] },
    // 9
    { hint: "B2 is 0 to 30: 3, 13, 23 or 30. The other cells of row 2 add up to at least 70 and at most 160.\nD2 is 7 to 34: 7, 17 or 27. The other cells of row 2 add up to at least 66 and at most 93.\nB3 is 0 to 25: 2, 12, 20, 21, 22, 23, 24 or 25. The other cells of row 3 add up to at least 75 and at most 255.\nB5 is 7. The other cells of row 5 add up to exactly 93.\nB2 is 30. The other cells of column B add up to at least 47 and at most 70.",
      set: [[6,30]] },
    // 10
    { hint: "B3 is 0 to 25: 2, 12, 20, 21, 22, 23, 24 or 25. The other cells of row 3 add up to at least 75 and at most 255.\nD3 is 0 to 27: 4, 14 or 24. The other cells of row 3 add up to at least 73 and at most 186.\nE3 is 0 to 25: 2, 12, 20, 21, 22, 23, 24 or 25. The other cells of row 3 add up to at least 75 and at most 118.\nB5 is 7. The other cells of row 5 add up to exactly 93.\nB3 is 25. The other cells of column B add up to exactly 75.",
      set: [[11,25]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
