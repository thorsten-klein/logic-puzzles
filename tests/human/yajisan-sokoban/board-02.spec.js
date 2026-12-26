// Yajisan-Sokoban, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo1LCJjIjo1LCJwIjpbWzEyLC0xLDBdLFsxOSwtMSwwXSxbMTcsLTEsMF0sWzYsLTEsMF1dLCJ4IjoiMCwwLDIyLDAsMCw0LDAsMCwwLDAsMCwwLDAsMjMsMCwwLDAsMCwwLDAsMCw0LDAsMCwxIiwicHJlc2V0IjoiMTIsMTksMTcsMTEifX0',
  steps: [
    // 1
    { hint: "The square at E4 can not stay or go to E3 or E1: the clue 0↑ at E5 already sees 0 squares.\nSo the square at E4 goes to D4.",
      set: [[1,18]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
