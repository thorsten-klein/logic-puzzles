// Yajisan-Sokoban, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo1LCJjIjo1LCJwIjpbWzExLC0xLDBdLFs0LC0xLDBdLFsxMiwtMSwwXSxbMTQsLTEsMF1dLCJ4IjoiMCwwLDAsMjMsMCwwLDAsMCw0LDAsMCwwLDAsMCwwLDAsMCwwLDQsMiwwLDAsMCwwLDIxIn19',
  steps: [
    // 1
    { hint: "The square at E1 can not go to E2: the clue 0→ at D2 already sees 0 squares.\nThe square at E3 can not go to E2: the clue 0→ at D2 already sees 0 squares.\nThe square at E3 can not go to E4: the clue 0→ at D4 already sees 0 squares.\nThe square at E3 can not go to E5: the clue 0↓ at E4 already sees 0 squares.\nThe square at E3 can not go to D3: the clue 2↑ at E5 needs a square on every cell that is left, and only this square can reach E3.\nThe square at E1 can not go to D1, C1, B1 or A1: the clue 2↑ at E5 needs a square on every cell that is left, and only this square can reach E1.\nThe square at C3 can not stay or go to C2, C4, C5 or D3: the clue 2← at D1 needs a square on every cell that is left, and only this square can reach C1.\nSo the square at C3 goes to C1.",
      set: [[2,2]] },
    // 2
    { hint: "The square at E1 can not go to C1, B1 or A1: it would cross the track of the square at C3.\nThe square at E1 can not go to E2: the clue 0→ at D2 already sees 0 squares.\nThe square at E3 can not go to E2: the clue 0→ at D2 already sees 0 squares.\nThe square at E3 can not go to E4: the clue 0→ at D4 already sees 0 squares.\nThe square at E3 can not go to E5: the clue 0↓ at E4 already sees 0 squares.\nThe square at E3 can not go to D3: the clue 2↑ at E5 needs a square on every cell that is left, and only this square can reach E3.\nThe square at E1 can not go to D1: the clue 2↑ at E5 needs a square on every cell that is left, and only this square can reach E1.\nThe square at B3 can not stay or go to B2, B4, B5 or A3: the clue 2← at D1 needs a square on every cell that is left, and only this square can reach B1.\nSo the square at B3 goes to B1.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
