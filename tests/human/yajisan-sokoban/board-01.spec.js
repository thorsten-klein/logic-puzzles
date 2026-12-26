// Yajisan-Sokoban, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo0LCJjIjo0LCJwIjpbWzEsLTEsMF0sWzExLC0xLDBdLFswLC0xLDBdXSwieCI6IjAsMCwyMywwLDAsMCwwLDAsMCwwLDAsMCwwLDExLDE0LDAifX0',
  steps: [
    // 1
    { hint: "The square at D3 can not stay or go to D2, D1, C3, B3 or A3: the clue 1→ at C4 needs a square on every cell that is left, and only this square can reach D4.\nSo the square at D3 goes to D4.",
      set: [[1,15]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
