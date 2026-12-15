// Eulero, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('eulero', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZXVsZXJvIiwiZCI6eyJuIjo0LCJnIjoiLi4uLi4uYS4uNy4uYi4uMSJ9fQ',
  steps: [
    // 1
    { hint: "Only D1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[0,12]] },
    // 2
    { hint: "Only C2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[1,9]] },
    // 3
    { hint: "Only A4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[2,3]] },
    // 4
    { hint: "Only B3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[3,6]] },
    // 5
    { hint: "Only B2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[4,5]] },
    // 6
    { hint: "Only A1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[5,0]] },
    // 7
    { hint: "Only D4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[7,15]] },
    // 8
    { hint: "Only A3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[8,2]] },
    // 9
    { hint: "Only D2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[10,13]] },
    // 10
    { hint: "Only C1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[11,8]] },
    // 11
    { hint: "Only D3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[13,14]] },
    // 12
    { hint: "Only B1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[14,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
