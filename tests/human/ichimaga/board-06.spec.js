// Ichimaga, board 06 (size 6, Special rule: circles with the same number are never joined), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('ichimaga', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaWNoaW1hZ2EiLCJkIjp7InIiOjYsImMiOjYsImkiOiIxMy4tMSwzMS4yLDQuMiwxLjEsMjkuMSIsIm0iOjF9fQ',
  steps: [
    // 1
    { hint: "Suppose there is no line from the circle in row 3, column 2 to the one in row 6, column 2. Then the circles can not all get their lines and stay joined. So it is there.",
      set: [[43,1],[49,1],[55,1]] },
    // 2
    { hint: "This 2 needs every line it can still get.",
      set: [[26,1],[27,1],[28,1],[29,1],[59,1]] },
    // 3
    { hint: "This 2 needs every line it can still get.",
      set: [[11,1],[12,1],[13,1],[34,1],[40,1]] },
    // 4
    { hint: "This 2 needs every line it can still get.",
      set: [[1,1],[2,1],[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
