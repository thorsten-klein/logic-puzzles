// Yajisan-Sokoban, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-sokoban', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1zb2tvYmFuIiwiZCI6eyJyIjo2LCJjIjo2LCJwIjpbWzksLTEsMF0sWzEzLC0xLDBdLFsxLC0xLDBdLFs2LC0xLDBdLFs3LC0xLDBdLFsyMSwtMSwwXV0sIngiOiIwLDAsMCwyMywwLDAsMTEsMCwxNCwwLDAsMCwwLDAsMCwxMywxLDAsMCwwLDAsMTEsMCwwLDE0LDAsMSwwLDAsMCwxMSwwLDAsMCwwLDEifX0',
  steps: [
    // 1
    { hint: "(62 steps before)\nThe square at D4 can not go to D3: it would cross the track of the square at B3.\nNow the clue 1← at D3 can not see 1 squares.\nSo it can not.\nThe square at D2 can not go to E2: the clue 0↑ at E3 already sees 0 squares.\nSuppose the square at D4 stays. Then:\nThe square at B3 can not go to B5: the clue 1← at D3 needs a square on every cell that is left, and only this square can reach B3.\nNow the clue 1→ at A5 can not see 1 squares.\nSo it can not.\nThe square at D4 can not go to D3: the clue 1↑ at D4 already sees 1 square.\nThe square at B3 can not go to B5: the clue 1← at D3 needs a square on every cell that is left, and only this square can reach B3.\nThe square at B1 can not go to D1: the clue 1↑ at D4 already sees 1 square.\nThe square at A2 can not stay: the clue 2← at D1 needs a square on every cell that is left, and only this square can reach A1.\nSo the square at A2 goes to A1.",
      set: [[3,0]] },
    // 2
    { hint: "(35 steps before)\nThe square at D4 can not go to D3: it would cross the track of the square at B3.\nNow the clue 1← at D3 can not see 1 squares.\nSo it can not.\nThe square at D2 can not go to E2: the clue 0↑ at E3 already sees 0 squares.\nSuppose the square at D4 stays. Then:\nThe square at B3 can not go to B5: the clue 1← at D3 needs a square on every cell that is left, and only this square can reach B3.\nNow the clue 1→ at A5 can not see 1 squares.\nSo it can not.\nThe square at D4 can not go to D3: the clue 1↑ at D4 already sees 1 square.\nThe square at B3 can not go to B5: the clue 1← at D3 needs a square on every cell that is left, and only this square can reach B3.\nThe square at B1 can not go to D1: the clue 1↑ at D4 already sees 1 square.\nThe square at D4 can not go to D6, B4 or E4: the clue 1→ at A5 needs a square on every cell that is left, and only this square can reach D5.\nSo the square at D4 goes to D5.",
      set: [[5,27]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
