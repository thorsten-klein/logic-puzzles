// Yajisan-Sokoban, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo2LCJjIjo2LCJwIjpbWzE2LC0xLDBdLFsxLC0xLDBdLFsxNywtMSwwXSxbMjksLTEsMF0sWzcsLTEsMF0sWzExLC0xLDBdXSwieCI6IjAsMCwwLDAsMCwzMiwwLDEzLDAsMCwxNCwwLDAsMCw0LDAsMTIsMjIsMCwwLDE0LDAsMCwwLDAsMCwwLDExLDAsMCwxMSwwLDQsMCwwLDAiLCJwcmVzZXQiOiIyOCwzLDE3LDI5LDcsMTEifX0',
  steps: [
    // 1
    { hint: "The square at F3 can not stay: the clue 0→ at C3 already sees 0 squares.\nSo the square at F3 goes to F4.",
      set: [[2,23]] },
    // 2
    { hint: "The square at B2 can not stay or go to B3, B4, B5, B6, C2 or E2: the clue 1↑ at A6 needs a square on every cell that is left, and only this square can reach A2.\nSo the square at B2 goes to A2.",
      set: [[4,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
