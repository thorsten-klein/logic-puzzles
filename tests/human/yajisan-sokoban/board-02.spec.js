// Yajisan-Sokoban, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo1LCJjIjo1LCJwIjpbWzMsLTEsMF0sWzYsLTEsMF0sWzEzLC0xLDBdLFsxOCwtMSwwXV0sIngiOiIwLDAsMCwxMywwLDAsMCw0LDEsMCwwLDIxLDAsMCwxMywxNCwwLDAsMCwwLDAsMCwwLDIxLDAifX0',
  steps: [
    // 1
    { hint: "(73 steps before)\nSo it can not.\nSuppose the square at B2 goes to C2. Then:\nThe square at D1 can not stay: the clue 0↑ at D2 already sees 0 squares.\nThe square at D4 can not go to C4, B4, A4 or E4: the clue 2↑ at D5 needs a square on every cell that is left, and only this square can reach D4.\nThe square at D3 can not go to B3: the clue 2↑ at D5 needs a square on every cell that is left, and only this square can reach D3.\nNow the clue 2↑ at B3 can not see 2 squares.\nSo it can not.\nThe square at B2 can not go to D2 or E2: the clue 0→ at C2 already sees 0 squares.\nThe square at D1 can not stay: the clue 0↑ at D2 already sees 0 squares.\nThe square at D4 can not go to C4, B4, A4 or E4: the clue 2↑ at D5 needs a square on every cell that is left, and only this square can reach D4.\nThe square at D3 can not go to B3: the clue 2↑ at D5 needs a square on every cell that is left, and only this square can reach D3.\nThe square at D1 can not go to C1 or A1: the clue 2↑ at B3 needs a square on every cell that is left, and only this square can reach B1.\nSo the square at D1 goes to B1.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
