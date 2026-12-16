// Ichimaga, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjgsImMiOjgsImkiOiIzLjMsMzMuMiw1LjMsMzEuLTEsNjAuMywxLjEsNTQuLTEsNTcuMyw0MC4tMSw3LjEifX0',
  steps: [
    // 1
    { hint: "Suppose there is a line from the circle in row 1, column 6 to the one in row 7, column 7 with a turn in row 1, column 7. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 1, column 6 to the one in row 8, column 5 with a turn in row 8, column 6. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 1, column 4 to the one in row 1, column 6. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[3,1],[4,1]] },
    // 2
    { hint: "Suppose there is a line from the circle in row 1, column 4 to the one in row 7, column 7 with a turn in row 7, column 4. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 1, column 4 to the one in row 6, column 1 with a turn in row 6, column 4. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 1, column 4 to the one in row 1, column 2. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[1,1],[2,1]] },
    // 3
    { hint: "Suppose there is a line from the circle in row 1, column 6 to the one in row 7, column 7 with a turn in row 1, column 7. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 1, column 6 to the one in row 6, column 1 with a turn in row 6, column 6. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 1, column 6 to the one in row 1, column 8. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[5,1],[6,1]] },
    // 4
    { hint: "Suppose there is a line from the circle in row 1, column 6 to the one in row 6, column 1 with a turn in row 6, column 6. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 4, column 8 to the one in row 8, column 5 with a turn in row 4, column 5. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 1, column 4 to the one in row 5, column 2 with a turn in row 5, column 4. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[29,1],[30,1],[59,1],[67,1],[75,1],[83,1]] },
    // 5
    { hint: "Suppose there is a line from the circle in row 4, column 8 to the one in row 6, column 1 with a turn in row 6, column 8. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 8, column 5 to the one in row 7, column 7 with a turn in row 8, column 7. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 1, column 6 to the one in row 4, column 8 with a turn in row 4, column 6. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[26,1],[27,1],[61,1],[69,1],[77,1]] },
    // 6
    { hint: "Suppose there is a line from the circle in row 4, column 8 to the one in row 6, column 1 with a turn in row 6, column 8. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 8, column 5 to the one in row 7, column 7 with a turn in row 8, column 7. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 4, column 8 to the one in row 8, column 5 with a turn in row 8, column 8. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[53,1],[54,1],[55,1],[87,1],[95,1],[103,1],[111,1]] },
    // 7
    { hint: "Suppose there is a line from the circle in row 5, column 2 to the one in row 7, column 7 with a turn in row 7, column 2. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 5, column 2 to the one in row 6, column 1 with a turn in row 6, column 2. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 8, column 5 to the one in row 7, column 7 with a turn in row 7, column 5. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[46,1],[47,1],[108,1]] },
    // 8
    { hint: "This 3 needs every line it can still get.",
      set: [[50,1],[51,1],[52,1]] },
    // 9
    { hint: "Suppose there is no line from the circle in row 5, column 2 to the one in row 8, column 2. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[89,1],[97,1],[105,1]] },
    // 10
    { hint: "This 3 needs every line it can still get.",
      set: [[49,1],[96,1],[104,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
