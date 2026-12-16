// Toichika, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('toichika', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidG9pY2hpa2EiLCJkIjp7Im4iOjQsImciOiIwMDAyMDAwMDAwMDAwMDAwMDEwMTAwMDAwMzAxMDAwMCIsInYiOiI5dSwwZCJ9fQ',
  steps: [
    // 1
    { hint: "This region can only get its arrow from this pair.",
      set: [[12,"u"]] },
    // 2
    { hint: "This region can only get its arrow from this pair.",
      set: [[1,"d"]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
