// Nine Letters, board 01 (size 1), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nine-letters', 1, {
  size: 1,
  id: 'eyJ2IjoxLCJnIjoibmluZS1sZXR0ZXJzIiwiZCI6eyJuIjozLCJsIjoiSU9OVElEQ09OIiwidyI6IkNPTkRJVElPTiJ9fQ',
  steps: [
    // 1
    { hint: "Look for CONDITION here.",
      set: [[6,1],[7,1],[8,1],[5,1],[4,1],[3,1],[0,1],[1,1],[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
