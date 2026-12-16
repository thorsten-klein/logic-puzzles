// Ichimaga, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjYsImMiOjYsImkiOiIyMC4yLDIuMiwyMy4tMSw1LjEsNi4xIn19',
  steps: [
    // 1
    { hint: "Suppose there is a line from the circle in row 4, column 3 to the one in row 2, column 1 with a turn in row 4, column 1. Then the circles can not all get their lines and stay joined. So it is not there.\nSuppose there is no line from the circle in row 4, column 3 to the one in row 1, column 3. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[32,1],[38,1],[44,1]] },
    // 2
    { hint: "Suppose there is no line from the circle in row 4, column 3 to the one in row 4, column 6. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[17,1],[18,1],[19,1]] },
    // 3
    { hint: "This 1 needs every line it can still get.",
      set: [[0,1],[1,1],[30,1]] },
    // 4
    { hint: "This 1 needs every line it can still get.",
      set: [[35,1],[41,1],[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
