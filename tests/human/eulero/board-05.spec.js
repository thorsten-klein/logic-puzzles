// Eulero, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('eulero', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZXVsZXJvIiwiZCI6eyJuIjo1LCJnIjoiLi45Li4uLjNnNzQuLi4uYzguLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Only D4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[0,18]] },
    // 2
    { hint: "Only E2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[1,21]] },
    // 3
    { hint: "Only A3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[3,2]] },
    // 4
    { hint: "Only C1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[4,10]] },
    // 5
    { hint: "Only E1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[5,20]] },
    // 6
    { hint: "Only C5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[6,14]] },
    // 7
    { hint: "Only D3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[11,17]] },
    // 8
    { hint: "Only C2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[12,11]] },
    // 9
    { hint: "Only B1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[13,5]] },
    // 10
    { hint: "Only E4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[14,23]] },
    // 11
    { hint: "Only D1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[17,15]] },
    // 12
    { hint: "Only E5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[18,24]] },
    // 13
    { hint: "Only A2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[19,1]] },
    // 14
    { hint: "Only B2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[20,6]] },
    // 15
    { hint: "Only A1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[21,0]] },
    // 16
    { hint: "Only E3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[22,22]] },
    // 17
    { hint: "Only C4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[23,13]] },
    // 18
    { hint: "Only D5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[24,19]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
