// Yajisan-Sokoban, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo2LCJjIjo2LCJwIjpbWzEzLC0xLDBdLFsyMCwtMSwwXSxbMTksLTEsMF0sWzIxLC0xLDBdLFsxMCwtMSwwXSxbMjIsLTEsMF1dLCJ4IjoiMCwwLDEyLDAsMjIsMCwyNCwwLDI0LDAsMCwwLDAsMCwzLDIsMCwwLDM0LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is shown here. This piece goes to the marked place.",
      set: [[3,9]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
