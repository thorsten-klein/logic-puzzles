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
    { hint: "Suppose A4 is 18. Then:\nC4 is 0 to 25: 2, 12, 20, 21, 22, 23, 24 or 25. The other cells of row 4 add up to at least 75 and at most 105.\nD4 is 1 to 24: 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 or 21. The other cells of row 4 add up to at least 76 and at most 99.\nA1 is 1 to 21: 3 or 13. The other cells of column A add up to at least 79 and at most 99.\nA5 is 14. The other cells of column A add up to at least 78 and at most 88.\nC4 is 5 to 25: 12, 20, 21, 22, 23, 24 or 25. The other cells of row 4 add up to at least 75 and at most 95.\nD4 is 1 to 14: 1, 10, 11, 12, 13 or 14. The other cells of row 4 add up to at least 86 and at most 99.\nNow A1 can hold no number.\nSo A4 is not 18.\nSuppose A4 is 28. Then:\nC4 is 0 to 15: 2 or 12. The other cells of row 4 add up to at least 85 and at most 115.\nD4 is 4 to 14: 10, 11, 12, 13 or 14. The other cells of row 4 add up to at least 86 and at most 96.\nA1 is 3. The other cells of column A add up to at least 89 and at most 109.\nNow A5 can hold no number.\nSo A4 is not 28.\nA1 is 31. The other cells of column A add up to exactly 69.",
      set: [[0,31]] },
    // 2
    { hint: "Suppose E5 is 8. Then:\n(15 steps before)\nB3 is 22. The other cells of column B add up to exactly 78.\nD3 is 4. The other cells of column D add up to at least 92 and at most 98.\nD4 is 14. The other cells of column D add up to exactly 86.\nC3 is 16. The other cells of row 3 add up to at least 81 and at most 91.\nE3 is 25. The other cells of row 3 add up to exactly 75.\nC4 is 22. The other cells of row 4 add up to exactly 78.\nNow C1 can hold no number.\nSo E5 is not 8.\nSuppose E5 is 18. Then:\n(16 steps before)\nC3 is 9 to 39: 16, 26 or 36. The other cells of row 3 add up to at least 61 and at most 91.\nC4 is 22. The other cells of row 4 add up to exactly 78.\nB2 is 3. The other cells of column B add up to at least 77 and at most 97.\nB3 is 32. The other cells of column B add up to exactly 68.\nC2 is 41. The other cells of row 2 add up to exactly 59.\nC3 is 16. The other cells of row 3 add up to at least 81 and at most 91.\nNow E3 can hold no number.\nSo E5 is not 18.\nSuppose C1 is 7. Then:\n(19 steps before)\nD4 is 14. The other cells of column D add up to exactly 86.\nC3 is 19 to 41: 26 or 36. The other cells of row 3 add up to at least 59 and at most 81.\nC4 is 22. The other cells of row 4 add up to exactly 78.\nB2 is 3. The other cells of column B add up to at least 75 and at most 97.\nB3 is 42. The other cells of column B add up to exactly 58.\nC2 is 24 to 34: 24 or 34. The other cells of column C add up to at least 66 and at most 76.\nNow C2 can hold no number.\nSo C1 is not 7.\nE1 is 3. The other cells of row 1 add up to exactly 97.\nSo C1 is 17.",
      set: [[2,17]] },
    // 3
    { hint: "Suppose E5 is 8. Then:\n(10 steps before)\nD5 is 30 to 40: 34 or 40. The other cells of row 5 add up to at least 60 and at most 70.\nB3 is 12 to 22: 12, 20, 21 or 22. The other cells of column B add up to at least 78 and at most 88.\nC4 is 25. The other cells of column C add up to exactly 75.\nD3 is 14. The other cells of column D add up to at least 86 and at most 98.\nD4 is 10. The other cells of column D add up to at least 90 and at most 96.\nD5 is 34. The other cells of column D add up to exactly 66.\nNow B3 can hold no number.\nSo E5 is not 8.\nSuppose E5 is 18. Then:\n(10 steps before)\nD3 is 2 to 14: 4 or 14. The other cells of column D add up to at least 86 and at most 98.\nB5 is 27. The other cells of row 5 add up to at least 67 and at most 73.\nD5 is 40. The other cells of row 5 add up to exactly 60.\nB3 is 5 to 32: 12, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29 or 32. The other cells of column B add up to at least 68 and at most 95.\nD3 is 4. The other cells of column D add up to at least 92 and at most 98.\nD4 is 14. The other cells of column D add up to exactly 86.\nNow C3 can hold no number.\nSo E5 is not 18.\nSuppose E3 is 12. Then:\n(11 steps before)\nD3 is 2 to 14: 4 or 14. The other cells of column D add up to at least 86 and at most 98.\nB5 is 17. The other cells of row 5 add up to at least 77 and at most 83.\nD5 is 40. The other cells of row 5 add up to exactly 60.\nB3 is 15 to 42: 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32 or 42. The other cells of column B add up to at least 58 and at most 85.\nD3 is 4. The other cells of column D add up to at least 92 and at most 98.\nD4 is 14. The other cells of column D add up to exactly 86.\nNow C3 can hold no number.\nSo E3 is not 12.\nE5 is 38. The other cells of column E add up to exactly 62.",
      set: [[24,38]] },
    // 4
    { hint: "D5 is 40. The other cells of row 5 add up to exactly 60.",
      set: [[23,40]] },
    // 5
    { hint: "D4 is 14. The other cells of column D add up to exactly 86.",
      set: [[18,14]] },
    // 6
    { hint: "C4 is 22. The other cells of row 4 add up to exactly 78.",
      set: [[17,22]] },
    // 7
    { hint: "C2 is 14. The other cells of row 2 add up to at least 79 and at most 86.",
      set: [[7,14]] },
    // 8
    { hint: "C3 is 36. The other cells of column C add up to exactly 64.",
      set: [[12,36]] },
    // 9
    { hint: "B2 is 30. The other cells of column B add up to at least 47 and at most 70.",
      set: [[6,30]] },
    // 10
    { hint: "B3 is 25. The other cells of column B add up to exactly 75.",
      set: [[11,25]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
