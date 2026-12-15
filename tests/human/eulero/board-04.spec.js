// Eulero, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('eulero', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZXVsZXJvIiwiZCI6eyJuIjo1LCJnIjoiLi4uLjcuOS4uYmguLi4ubC4uYS4uZy4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Only C5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[0,14]] },
    // 2
    { hint: "Only E1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[1,20]] },
    // 3
    { hint: "Only A2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[2,1]] },
    // 4
    { hint: "Only D4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[3,18]] },
    // 5
    { hint: "Only A4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[5,3]] },
    // 6
    { hint: "Only D1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[7,15]] },
    // 7
    { hint: "Only E3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[8,22]] },
    // 8
    { hint: "Only C4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[11,13]] },
    // 9
    { hint: "Only E5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[12,24]] },
    // 10
    { hint: "Only B2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[13,6]] },
    // 11
    { hint: "Only A1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[14,0]] },
    // 12
    { hint: "Only A3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[16,2]] },
    // 13
    { hint: "Only B4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[17,8]] },
    // 14
    { hint: "Only D5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[19,19]] },
    // 15
    { hint: "Only B1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[20,5]] },
    // 16
    { hint: "Only C3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[22,12]] },
    // 17
    { hint: "Only A5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[23,4]] },
    // 18
    { hint: "Only E4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[24,23]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
