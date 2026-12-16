// Ichimaga, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjcsImMiOjcsImkiOiIxNS4tMSwxOC40LDIwLjEsMS4tMSwzNy4xLDEyLjEsNC4xIn19',
  steps: [
    // 1
    { hint: "This 1 needs every line it can still get.",
      set: [[16,1],[17,1]] },
    // 2
    { hint: "Suppose there is a line from the circle in row 3, column 2 to the one in row 6, column 3 with a turn in row 6, column 2. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is a line from the circle in row 3, column 2 to the one in row 2, column 6 with a turn in row 2, column 2. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 3, column 2 to the one in row 3, column 5. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[13,1],[14,1],[15,1]] },
    // 3
    { hint: "Suppose there is a line from the circle in row 3, column 2 to the one in row 6, column 3 with a turn in row 6, column 2. Then the circles can not all get their lines and stay joined. So it is not there.\nSo this line is sure now.",
      set: [[32,1],[33,1],[60,1],[67,1],[74,1]] },
    // 4
    { hint: "Suppose there is a line from the circle in row 3, column 2 to the one in row 2, column 6 with a turn in row 2, column 2. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 3, column 5 to the one in row 2, column 6 with a turn in row 2, column 5. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[10,1],[53,1]] },
    // 5
    { hint: "This 1 needs every line it can still get.",
      set: [[1,1],[2,1],[3,1]] },
    // 6
    { hint: "Suppose there is no line from the circle in row 3, column 2 to the one in row 1, column 2. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[43,1],[50,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
