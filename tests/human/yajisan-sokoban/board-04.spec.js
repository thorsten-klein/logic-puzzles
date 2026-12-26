// Yajisan-Sokoban, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo2LCJjIjo2LCJwIjpbWzI3LC0xLDBdLFsxMywtMSwwXSxbOSwtMSwwXSxbMjUsLTEsMF0sWzcsLTEsMF0sWzgsLTEsMF1dLCJ4IjoiMCwwLDAsMzIsMCwzLDAsMCwwLDAsMCwwLDAsMTEsMCwwLDAsMCwwLDEyLDAsMCwwLDAsMCwwLDAsMCwyMywwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "The square at B3 can not stay or go to B4, A3, C3, E3 or F3: the clue 3↓ at D1 needs every square that can reach its line.\nSo the square at B3 goes to D3.",
      set: [[1,15]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
