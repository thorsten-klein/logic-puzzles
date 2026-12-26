// Yajisan-Sokoban, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo1LCJjIjo1LCJwIjpbWzIwLC0xLDBdLFszLC0xLDBdLFswLC0xLDBdLFs3LC0xLDBdXSwieCI6IjAsMTMsMTIsMCwwLDAsMTMsNCwxMSwwLDAsMCwwLDAsMCwwLDEsMCwxMywwLDAsMCwwLDAsMCIsInByZXNldCI6IjIwLDMsMCwxNyJ9fQ',
  steps: [
    // 1
    { hint: "The square at A5 can not stay or go to A4, A3, B5, D5 or E5: the clue 1← at B2 needs a square on every cell that is left, and only this square can reach A2.\nSo the square at A5 goes to A2.",
      set: [[0,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
