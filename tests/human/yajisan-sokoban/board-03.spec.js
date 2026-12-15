// Yajisan-Sokoban, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo1LCJjIjo1LCJwIjpbWzEsLTEsMF0sWzE2LC0xLDBdLFs3LC0xLDBdLFs1LC0xLDBdXSwieCI6IjAsMCwwLDAsMCwwLDAsMCwxMywwLDAsMCwwLDAsMCwwLDAsMCw0LDMzLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[0,6]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[2,17]] },
    // 3
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[3,15]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
