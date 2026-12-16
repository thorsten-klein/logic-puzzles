// Ichimaga, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjcsImMiOjcsImkiOiIxOS40LDMzLjMsNi4tMSw0Li0xLDE1LjEsNDcuLTEsMzguMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose there is a line from the circle in row 3, column 6 to the one in row 1, column 5 with a turn in row 3, column 5. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 3, column 6 to the one in row 1, column 7 with a turn in row 1, column 6. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 3, column 6 to the one in row 5, column 6. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[61,1],[68,1]] },
    // 2
    { hint: "Suppose there is a line from the circle in row 3, column 6 to the one in row 1, column 5 with a turn in row 3, column 5. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 3, column 6 to the one in row 1, column 7 with a turn in row 1, column 6. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 3, column 6 to the one in row 1, column 7 with a turn in row 3, column 7. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[17,1],[48,1],[55,1]] },
    // 3
    { hint: "Suppose there is a line from the circle in row 3, column 6 to the one in row 1, column 5 with a turn in row 3, column 5. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 3, column 6 to the one in row 1, column 5 with a turn in row 1, column 6. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[4,1],[47,1],[54,1]] },
    // 4
    { hint: "Suppose there is no line from the circle in row 3, column 6 to the one in row 3, column 2. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[13,1],[14,1],[15,1],[16,1]] },
    // 5
    { hint: "Suppose there is no line from the circle in row 5, column 6 to the one in row 7, column 6. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[75,1],[82,1]] },
    // 6
    { hint: "This 3 needs every line it can still get.",
      set: [[27,1],[28,1],[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
