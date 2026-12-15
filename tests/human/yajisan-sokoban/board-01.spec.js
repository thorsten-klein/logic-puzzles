// Yajisan-Sokoban, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo0LCJjIjo0LCJwIjpbWzE1LC0xLDBdLFsyLC0xLDBdLFsxMywtMSwwXV0sIngiOiIwLDAsMCwwLDAsMjQsMCwwLDAsMTIsMCwzLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "(16 steps before)\nThe square at C1 can not go to C3: the clue 0← at D3 already sees 0 squares.\nThe square at B4 can not go to B3: the clue 0← at D3 already sees 0 squares.\nThe square at B4 can not go to B2, B1 or A4: the clue 1↓ at B3 needs a square on every cell that is left, and only this square can reach B4.\nNow the clue 2→ at B2 can not see 2 squares.\nSo it can not.\nSuppose the square at B4 goes to B3. Then:\nThe square at C1 can not stay or go to C3, C4, B1, A1 or D1: the clue 2→ at B2 needs a square on every cell that is left, and only this square can reach C2.\nThe square at D4 can not go to D3: the clue 2→ at B2 needs a square on every cell that is left, and only this square can reach D2.\nNow the clue 0← at D3 sees too many squares.\nSo it can not.\nThe square at B4 can not go to B2, B1, A4 or C4: the clue 1↓ at B3 needs a square on every cell that is left, and only this square can reach B4.\nThe square at C1 can not stay or go to C3, C4, B1, A1 or D1: the clue 2→ at B2 needs a square on every cell that is left, and only this square can reach C2.\nSo the square at C1 goes to C2.",
      set: [[1,6]] },
    // 2
    { hint: "(10 steps before)\nSuppose the square at D4 goes to C4. Then:\nThe square at B4 can not go to C4: it would cross the track of the square at D4.\nThe square at B4 can not go to B3: the clue 0← at D3 already sees 0 squares.\nThe square at B4 can not go to B2, B1 or A4: the clue 1↓ at B3 needs a square on every cell that is left, and only this square can reach B4.\nNow the clue 2→ at B2 can not see 2 squares.\nSo it can not.\nSuppose the square at B4 goes to B3. Then:\nThe square at D4 can not go to D3: the clue 2→ at B2 needs a square on every cell that is left, and only this square can reach D2.\nNow the clue 0← at D3 sees too many squares.\nSo it can not.\nThe square at B4 can not go to B2, B1, A4 or C4: the clue 1↓ at B3 needs a square on every cell that is left, and only this square can reach B4.\nThe square at D4 can not go to D3: the clue 2→ at B2 needs a square on every cell that is left, and only this square can reach D2.\nSo the square at D4 goes to D2.",
      set: [[0,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
