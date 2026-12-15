// Yajisan-Sokoban, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo2LCJjIjo2LCJwIjpbWzExLC0xLDBdLFsyLC0xLDBdLFs0LC0xLDBdLFs1LC0xLDBdLFsxMywtMSwwXSxbNiwtMSwwXV0sIngiOiIwLDAsMCwxMywwLDAsMCwwLDAsMCwwLDAsMCwwLDEzLDAsMCwwLDAsMCwwLDQsMzEsMCwwLDAsMCwwLDAsMCwwLDAsMTEsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "The square at E1 can not go to E4: the clue 0→ at D4 already sees 0 squares.\nThe square at F2 can not go to F4: the clue 0→ at D4 already sees 0 squares.\nThe square at E1 can not go to E2, E3, E5, E6 or D1: the clue 3↑ at E4 needs a square on every cell that is left, and only this square can reach E1.\nThe square at B3 can not stay or go to B2, B1, B4, B5, B6, A3, C3, D3 or F3: the clue 3↑ at E4 needs a square on every cell that is left, and only this square can reach E3.\nSo the square at B3 goes to E3.",
      set: [[4,16]] },
    // 2
    { hint: "The square at C1 can not go to C3, C4, C5 or C6: it would cross the track of the square at B3.\nThe square at A2 can not stay or go to A1, A4, A5, A6, B2, C2, D2 or E2: the clue 1← at C3 needs a square on every cell that is left, and only this square can reach A3.\nSo the square at A2 goes to A3.",
      set: [[5,12]] },
    // 3
    { hint: "The square at C1 can not go to C3, C4, C5 or C6: it would cross the track of the square at B3.\nThe square at E1 can not go to E3, E4, E5 or E6: it would cross the track of the square at B3.\nThe square at F2 can not go to F4: the clue 0→ at D4 already sees 0 squares.\nThe square at E1 can not go to E2 or D1: the clue 3↑ at E4 needs a square on every cell that is left, and only this square can reach E1.\nThe square at F2 can not stay or go to F3, F5, F6, D2, C2 or B2: the clue 3↑ at E4 needs a square on every cell that is left, and only this square can reach E2.\nSo the square at F2 goes to E2.",
      set: [[0,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
