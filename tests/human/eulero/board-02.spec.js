// Eulero, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('eulero', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZXVsZXJvIiwiZCI6eyJuIjo0LCJnIjoiNS4uLmYuLi4uLi4uLi4zNCJ9fQ',
  steps: [
    // 1
    { hint: "Only A3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[1,2]] },
    // 2
    { hint: "Only D1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[2,12]] },
    // 3
    { hint: "Only C4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[3,11]] },
    // 4
    { hint: "Only C1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[5,8]] },
    // 5
    { hint: "Only B3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[6,6]] },
    // 6
    { hint: "Only A2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[7,1]] },
    // 7
    { hint: "Only A1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[8,0]] },
    // 8
    { hint: "Only B4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[9,7]] },
    // 9
    { hint: "Only C2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[10,9]] },
    // 10
    { hint: "Only D3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[11,14]] },
    // 11
    { hint: "Only C3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[12,10]] },
    // 12
    { hint: "Only D2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[13,13]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
